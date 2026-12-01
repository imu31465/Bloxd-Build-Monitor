export const id = 40;
export const ids = [40];
export const modules = {
  7961: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      BaseExtension: () => rt,
      BaseInstrumentation: () => Lt,
      BaseTransport: () => LK,
      CSPInstrumentation: () => Hs,
      ConsoleInstrumentation: () => nt,
      ConsoleTransport: () => CK,
      EVENT_CLICK: () => wL,
      EVENT_NAVIGATION: () => xL,
      EVENT_ROUTE_CHANGE: () => uL,
      EVENT_SESSION_EXTEND: () => lL,
      EVENT_SESSION_RESUME: () => cL,
      EVENT_SESSION_START: () => gL,
      EVENT_VIEW_CHANGED: () => jL,
      ErrorsInstrumentation: () => Tt,
      FetchTransport: () => lK,
      InternalLoggerLevel: () => XL,
      LogLevel: () => xt,
      MAX_SESSION_PERSISTENCE_TIME: () => kr,
      NavigationInstrumentation: () => Xs,
      Observable: () => wt,
      PerformanceInstrumentation: () => Gp,
      PersistentSessionsManager: () => WL,
      SESSION_EXPIRATION_TIME: () => Kr,
      SESSION_INACTIVITY_TIME: () => Cr,
      STORAGE_KEY: () => sr,
      SessionInstrumentation: () => pt,
      TransportItemType: () => tK,
      UserActionInstrumentation: () => us,
      UserActionState: () => es,
      VERSION: () => tt,
      ViewInstrumentation: () => Wt,
      VolatileSessionsManager: () => PL,
      WebVitalsInstrumentation: () => Tp,
      allLogLevels: () => gt,
      browserMeta: () => Vs,
      buildStackFrame: () => st,
      captureMetas: () => OK,
      createInternalLogger: () => YK,
      createPromiseBuffer: () => eK,
      createSession: () => Us,
      deepEqual: () => vL,
      defaultEventDomain: () => pr,
      defaultExceptionType: () => ut,
      defaultGlobalObjectKey: () => FK,
      defaultInternalLoggerLevel: () => hL,
      defaultLogLevel: () => jt,
      faro: () => ar,
      genShortID: () => ZL,
      getCurrentTimestamp: () => BL,
      getDataFromSafariExtensions: () => yt,
      getIgnoreUrls: () => mr,
      getInternalFaroFromGlobalObject: () => yr,
      getStackFramesFromError: () => Bt,
      getTransportBody: () => KK,
      getUrlFromResource: () => Qr,
      getWebInstrumentations: () => Ms,
      globalObject: () => Rr,
      initializeFaro: () => LC,
      internalGlobalObjectKey: () => Nr,
      isArray: () => Yr,
      isBoolean: () => fr,
      isDomError: () => or,
      isDomException: () => Or,
      isElement: () => dr,
      isElementDefined: () => Ar,
      iN: () => hr,
      isError: () => Wr,
      isErrorDefined: () => Jr,
      isErrorEvent: () => Pr,
      isEvent: () => Tr,
      isEventDefined: () => Dr,
      isFunction: () => Er,
      isInstanceOf: () => wr,
      isInt: () => lr,
      isInternalFaroOnGlobalObject: () => Br,
      isMap: () => Xr,
      isMapDefined: () => Ir,
      isNull: () => jr,
      isNumber: () => cr,
      isObject: () => Hr,
      isPrimitive: () => nr,
      isRegExp: () => Fr,
      isString: () => gr,
      isSymbol: () => ur,
      isSyntheticEvent: () => Mr,
      isThenable: () => ir,
      isToString: () => vr,
      isTypeof: () => Zr,
      isUndefined: () => xr,
      makeCoreConfig: () => DK,
      noop: () => IL,
      osMeta: () => zs,
      parseStacktrace: () => et,
      sdkMeta: () => rK,
      setInternalFaroOnGlobalObject: () => qr,
      transportItemTypeToBodyKey: () => pK,
      unknownString: () => Jt,
      userActionDataAttribute: () => Qp,
      userActionTimeoutDataAttribute: () => Vp
    });
    const pr = "browser",
      sr = "com.grafana.faro.session",
      Kr = 144e5,
      Cr = 9e5,
      br = 1e3,
      kr = Cr,
      Sr = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: kr
      };
    const Rr = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof tr.g ? tr.g : "undefined" !== typeof self ? self : void 0;
    const Nr = "_faroInternal";

    function yr() {
      return Rr[Nr]
    }

    function qr(rr) {
      rr.config.isolate ? rr.internalLogger.debug("Skipping registering internal Faro instance on global object") : (rr.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Rr, Nr, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: rr
      }))
    }

    function Br() {
      return Nr in Rr
    }
    let ar = {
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

    function er(rr, Lr, tr, pr, sr, Kr, Cr) {
      return Lr.debug("Initializing Faro"), ar = {
          api: Kr,
          config: tr,
          instrumentations: Cr,
          internalLogger: Lr,
          metas: pr,
          pause: sr.pause,
          transports: sr,
          unpatchedConsole: rr,
          unpause: sr.unpause
        }, qr(ar),
        function(rr) {
          if (rr.config.preventGlobalExposure) rr.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (rr.internalLogger.debug(`Registering public faro reference in the global scope using "${rr.config.globalObjectKey}" key`), rr.config.globalObjectKey in Rr) return void rr.internalLogger.warn(`Skipping global registration due to key "${rr.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Rr, rr.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: rr
            })
          }
        }(ar), ar
    }

    function Zr(rr, Lr) {
      return typeof rr === Lr
    }

    function vr(rr, Lr) {
      return Object.prototype.toString.call(rr) === `[object ${Lr}]`
    }

    function wr(rr, Lr) {
      try {
        return rr instanceof Lr
      } catch (tr) {
        return !1
      }
    }
    const xr = rr => Zr(rr, "undefined"),
      jr = rr => Zr(rr, "null"),
      gr = rr => Zr(rr, "string"),
      cr = rr => Zr(rr, "number") && !isNaN(rr) || Zr(rr, "bigint"),
      lr = rr => cr(rr) && Number.isInteger(rr),
      fr = rr => Zr(rr, "boolean"),
      ur = rr => Zr(rr, "symbol"),
      Hr = rr => !jr(rr) && Zr(rr, "object"),
      Er = rr => Zr(rr, "function"),
      Yr = rr => vr(rr, "Array"),
      Fr = rr => vr(rr, "RegExp"),
      ir = rr => Er(null === rr || void 0 === rr ? void 0 : rr.then),
      nr = rr => !Hr(rr) && !Er(rr),
      Dr = "undefined" !== typeof Event,
      Tr = rr => Dr && wr(rr, Event),
      Jr = "undefined" !== typeof Error,
      Wr = rr => Jr && wr(rr, Error),
      Pr = rr => vr(rr, "ErrorEvent"),
      or = rr => vr(rr, "DOMError"),
      Or = rr => vr(rr, "DOMException"),
      Ar = "undefined" !== typeof Element,
      dr = rr => Ar && wr(rr, Element),
      Ir = "undefined" !== typeof Map,
      Xr = rr => Ir && wr(rr, Map),
      Mr = rr => Hr(rr) && "nativeEvent" in rr && "preventDefault" in rr && "stopPropagation" in rr;

    function hr(rr) {
      return null == rr || (Yr(rr) || gr(rr) ? 0 === rr.length : !!Hr(rr) && 0 === Object.keys(rr).length)
    }

    function mr() {
      return ar.transports.transports.flatMap((rr => rr.getIgnoreUrls()))
    }

    function Gr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return mr().some((Lr => rr && null != rr.match(Lr)))
    }

    function Qr(rr) {
      return gr(rr) ? rr : rr instanceof URL ? rr.href : !hr(rr) && Er(null === rr || void 0 === rr ? void 0 : rr.toString) ? rr.toString() : void 0
    }
    const Vr = "sessionStorage",
      zr = "localStorage";

    function Ur(rr) {
      try {
        let Lr;
        Lr = window[rr];
        const tr = "__faro_storage_test__";
        return Lr.setItem(tr, tr), Lr.removeItem(tr), !0
      } catch (tr) {
        var Lr;
        return null === (Lr = ar.internalLogger) || void 0 === Lr || Lr.info(`Web storage of type ${rr} is not available. Reason: ${tr}`), !1
      }
    }

    function rL(rr, Lr) {
      return KL(Lr) ? window[Lr].getItem(rr) : null
    }

    function LL(rr, Lr, tr) {
      if (KL(tr)) try {
        window[tr].setItem(rr, Lr)
      } catch (pr) {}
    }

    function tL(rr, Lr) {
      KL(Lr) && window[Lr].removeItem(rr)
    }
    const pL = Ur(zr),
      sL = Ur(Vr);

    function KL(rr) {
      return rr === zr ? pL : rr === Vr && sL
    }

    function CL(rr) {
      return CL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, CL(rr)
    }

    function bL(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != CL(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != CL(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == CL(Lr) ? Lr : Lr + ""
    }

    function kL(rr, Lr, tr) {
      return (Lr = bL(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function SL(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function RL(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? SL(Object(tr), !0).forEach((function(Lr) {
          kL(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : SL(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }

    function NL() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ar;
      var Lr, tr, pr;
      const sr = rr.config.sessionTracking,
        Kr = null !== (Lr = null !== (tr = null === sr || void 0 === sr || null === (pr = sr.sampler) || void 0 === pr ? void 0 : pr.call(sr, {
          metas: rr.metas.value
        })) && void 0 !== tr ? tr : null === sr || void 0 === sr ? void 0 : sr.samplingRate) && void 0 !== Lr ? Lr : 1,
        Cr = "number" === typeof Kr ? function(rr) {
          return Math.min(1, Math.max(0, rr))
        }(Kr) : 0;
      if (!(Cr > 0)) return !1;
      if (1 === Cr) return !0;
      try {
        const rr = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === rr || void 0 === rr ? void 0 : rr.getRandomValues)) {
          const Lr = new Uint32Array(1);
          return rr.getRandomValues(Lr), Lr[0] / Math.pow(2, 32) < Cr
        }
      } catch (br) {}
      return Math.random() < Cr
    }

    function yL() {
      return Date.now()
    }

    function qL() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function BL() {
      return (new Date).toISOString()
    }

    function aL(rr) {
      return new Date(rr).toISOString()
    }
    const eL = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function ZL() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Lr = new Uint32Array(rr),
        tr = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === tr || void 0 === tr ? void 0 : tr.getRandomValues) tr.getRandomValues(Lr);
      else
        for (let sr = 0; sr < rr; sr++) Lr[sr] = Math.floor(4294967296 * Math.random());
      let pr = "";
      for (let sr = 0; sr < rr; sr++) pr += eL[Lr[sr] % 59];
      return pr
    }

    function vL(rr, Lr) {
      if (rr === Lr) return !0;
      if (Zr(rr, "number") && isNaN(rr)) return Zr(Lr, "number") && isNaN(Lr);
      const tr = Yr(rr),
        pr = Yr(Lr);
      if (tr !== pr) return !1;
      if (tr && pr) {
        const tr = rr.length;
        if (tr !== Lr.length) return !1;
        for (let pr = tr; 0 !== pr--;)
          if (!vL(rr[pr], Lr[pr])) return !1;
        return !0
      }
      const sr = Hr(rr),
        Kr = Hr(Lr);
      if (sr !== Kr) return !1;
      if (rr && Lr && sr && Kr) {
        const tr = Object.keys(rr),
          pr = Object.keys(Lr);
        if (tr.length !== pr.length) return !1;
        for (let rr of tr)
          if (!pr.includes(rr)) return !1;
        for (let sr of tr)
          if (!vL(rr[sr], Lr[sr])) return !1;
        return !0
      }
      return !1
    }
    const wL = "click",
      xL = "navigation",
      jL = "view_changed",
      gL = "session_start",
      cL = "session_resume",
      lL = "session_extend",
      fL = "service_name_override",
      uL = "route_change";

    function HL() {
      let {
        sessionId: rr,
        started: Lr,
        lastActivity: tr,
        isSampled: pr = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, sr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ar;
      var Kr;
      const Cr = yL(),
        br = null === (Kr = sr.config) || void 0 === Kr || null === (Kr = Kr.sessionTracking) || void 0 === Kr ? void 0 : Kr.generateSessionId;
      return null == rr && (rr = "function" === typeof br ? br() : ZL()), {
        sessionId: rr,
        lastActivity: null !== tr && void 0 !== tr ? tr : Cr,
        started: null !== Lr && void 0 !== Lr ? Lr : Cr,
        isSampled: pr
      }
    }

    function EL(rr) {
      if (null == rr) return !1;
      const Lr = yL();
      return Lr - rr.started < 144e5 && Lr - rr.lastActivity < Cr
    }

    function YL(rr) {
      let {
        fetchUserSession: Lr,
        storeUserSession: tr,
        adoptSession: pr,
        updateInterval: sr = 0
      } = rr, br = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ar, kr = 0;
      return function() {
        let {
          forceSessionExtend: rr = !1,
          refreshActivity: Sr = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Rr, Nr;
        if (!Lr || !tr) return;
        const yr = yL();
        if (!rr && yr < kr && kr - yr <= sr) return;
        const qr = br.config.sessionTracking,
          Br = null === qr || void 0 === qr ? void 0 : qr.persistent;
        if (Br && !pL || !Br && !sL) return;
        const ar = Lr();
        if (kr = Math.min(yr + sr, (null !== (Rr = null === ar || void 0 === ar ? void 0 : ar.started) && void 0 !== Rr ? Rr : yr) + Kr, (null !== (Nr = null === ar || void 0 === ar ? void 0 : ar.lastActivity) && void 0 !== Nr ? Nr : yr) + Cr), !1 === rr && EL(ar)) {
          var er;
          Sr && tr(RL(RL({}, ar), {}, {
            lastActivity: yr
          }));
          const rr = null === (er = br.metas.value.session) || void 0 === er ? void 0 : er.id;
          null != pr && null != ar.sessionMeta && ar.sessionId !== rr && pr(ar.sessionMeta)
        } else {
          var Zr, vr, wr;
          let rr = iL(HL({
            isSampled: NL(br)
          }, br), ar, br);
          kr = yr + sr, tr(rr), null === (Zr = br.api) || void 0 === Zr || Zr.setSession(rr.sessionMeta), null === qr || void 0 === qr || null === (vr = qr.onSessionChange) || void 0 === vr || vr.call(qr, null !== (wr = null === ar || void 0 === ar ? void 0 : ar.sessionMeta) && void 0 !== wr ? wr : null, rr.sessionMeta)
        }
      }
    }

    function FL(rr) {
      let Lr, {
          fetchUserSession: tr,
          storeUserSession: pr,
          updateInterval: sr = 0
        } = rr,
        Kr = 0;
      return rr => {
        const Cr = yL();
        if (rr === Lr && Cr < Kr && Kr - Cr <= sr) return;
        Lr = rr, Kr = Cr + sr;
        const br = tr();
        (null === br || void 0 === br ? void 0 : br.sessionId) === rr && EL(br) && pr(RL(RL({}, br), {}, {
          lastActivity: Cr
        }))
      }
    }

    function iL(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ar;
      var pr, sr, Kr, Cr, br, kr;
      const Sr = RL(RL({}, rr), {}, {
          sessionMeta: {
            id: rr.sessionId,
            attributes: DL(RL(RL(RL({}, null === (pr = tr.config.sessionTracking) || void 0 === pr || null === (pr = pr.session) || void 0 === pr ? void 0 : pr.attributes), null !== (sr = null === (Kr = tr.metas.value.session) || void 0 === Kr ? void 0 : Kr.attributes) && void 0 !== sr ? sr : {}), {}, {
              isSampled: rr.isSampled.toString()
            }))
          }
        }),
        Rr = null !== (Cr = null === (br = tr.metas.value.session) || void 0 === br ? void 0 : br.overrides) && void 0 !== Cr ? Cr : null === Lr || void 0 === Lr || null === (kr = Lr.sessionMeta) || void 0 === kr ? void 0 : kr.overrides;
      hr(Rr) || (Sr.sessionMeta.overrides = Rr);
      const Nr = null === Lr || void 0 === Lr ? void 0 : Lr.sessionId;
      return null != Nr && (Sr.sessionMeta.attributes.previousSession = Nr), Sr
    }

    function nL(rr) {
      let {
        fetchUserSession: Lr,
        storeUserSession: tr
      } = rr, pr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ar, sr = !1;
      return function(rr) {
        if (sr) return;
        const Kr = rr.session,
          Cr = Lr();
        let br = null === Kr || void 0 === Kr ? void 0 : Kr.id;
        const kr = null === Kr || void 0 === Kr ? void 0 : Kr.attributes,
          Sr = null === Kr || void 0 === Kr ? void 0 : Kr.overrides,
          Rr = null === Cr || void 0 === Cr ? void 0 : Cr.sessionMeta,
          Nr = null === Rr || void 0 === Rr ? void 0 : Rr.overrides,
          yr = !!Sr && !vL(Sr, Nr),
          qr = !!kr && !vL(kr, null === Rr || void 0 === Rr ? void 0 : Rr.attributes);
        if (Kr && br !== (null === Cr || void 0 === Cr ? void 0 : Cr.sessionId) || qr || yr) {
          var Br, ar;
          const rr = null != Cr && br === Cr.sessionId,
            Lr = iL(rr ? Cr : HL({
              sessionId: br,
              isSampled: NL(pr)
            }, pr), Cr, pr),
            Kr = null === Cr || void 0 === Cr || null === (Br = Cr.sessionMeta) || void 0 === Br || null === (Br = Br.attributes) || void 0 === Br ? void 0 : Br.previousSession;
          rr && null != Kr && Kr !== Lr.sessionId && (Lr.sessionMeta.attributes.previousSession = Kr), (null === (ar = Lr.sessionMeta.attributes) || void 0 === ar ? void 0 : ar.previousSession) === Lr.sessionId && delete Lr.sessionMeta.attributes.previousSession, tr(Lr),
            function(rr, Lr) {
              let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var sr, Kr, Cr;
              if (!Lr) return;
              const br = tr.serviceName,
                kr = null !== (sr = null !== (Kr = pr.serviceName) && void 0 !== Kr ? Kr : null === (Cr = rr.metas.value.app) || void 0 === Cr ? void 0 : Cr.name) && void 0 !== sr ? sr : "";
              br && br !== kr && rr.api.pushEvent(fL, {
                serviceName: br,
                previousServiceName: kr
              })
            }(pr, yr, Sr, Nr), sr = !0;
          try {
            pr.api.setSession(Lr.sessionMeta)
          } finally {
            sr = !1
          }
        }
      }
    }

    function DL(rr) {
      const Lr = {};
      for (const tr of Object.keys(rr)) {
        const pr = rr[tr];
        void 0 !== pr && (Lr[tr] = pr)
      }
      return Lr
    }

    function TL() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== rr && void 0 !== rr ? rr : {}, function() {
        const rr = new WeakSet;
        return function(Lr, tr) {
          if (Hr(tr) && null !== tr) {
            if (rr.has(tr)) return null;
            rr.add(tr)
          }
          return tr
        }
      }())
    }

    function JL() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Lr = {};
      for (const [tr, pr] of Object.entries(rr)) Lr[tr] = Hr(pr) && null !== pr ? TL(pr) : String(pr);
      return Lr
    }
    var WL = class rr {
      constructor() {
        var Lr = this;
        let tr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ar;
        this.context = tr, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = rr => {
          this.adopting = !0;
          try {
            var Lr;
            null === (Lr = this.context.api) || void 0 === Lr || Lr.setSession(rr)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: rr = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Lr.updateUserSession({
            refreshActivity: rr
          })
        }, this.recordActivity = FL({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession,
          updateInterval: br
        }), this.updateUserSession = YL({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: br
        }, tr), this.init()
      }
      static removeUserSession() {
        tL(sr, rr.storageTypeLocal)
      }
      static storeUserSession(Lr) {
        LL(sr, TL(Lr), rr.storageTypeLocal)
      }
      static fetchUserSession() {
        const Lr = rL(sr, rr.storageTypeLocal);
        return Lr ? JSON.parse(Lr) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var rr;
            this.updateSession({
              refreshActivity: !1
            });
            const Lr = null === (rr = this.context.api) || void 0 === rr || null === (rr = rr.getSession()) || void 0 === rr ? void 0 : rr.id;
            Lr && this.recordActivity(Lr)
          }
        })), this.context.metas.addListener(nL({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession
        }, this.context))
      }
    };
    WL.storageTypeLocal = zr;
    var PL = class rr {
      constructor() {
        var Lr = this;
        let tr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ar;
        this.context = tr, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: rr = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Lr.updateUserSession({
            refreshActivity: rr
          })
        }, this.recordActivity = FL({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession,
          updateInterval: br
        }), this.updateUserSession = YL({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession,
          updateInterval: br
        }, tr), this.init()
      }
      static removeUserSession() {
        tL(sr, rr.storageTypeSession)
      }
      static storeUserSession(Lr) {
        LL(sr, TL(Lr), rr.storageTypeSession)
      }
      static fetchUserSession() {
        const Lr = rL(sr, rr.storageTypeSession);
        return Lr ? JSON.parse(Lr) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var rr;
            this.updateSession({
              refreshActivity: !1
            });
            const Lr = null === (rr = this.context.api) || void 0 === rr || null === (rr = rr.getSession()) || void 0 === rr ? void 0 : rr.id;
            Lr && this.recordActivity(Lr)
          }
        })), this.context.metas.addListener(nL({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession
        }, this.context))
      }
    };
    PL.storageTypeSession = Vr;
    const oL = new WeakMap;

    function OL(rr) {
      let Lr = oL.get(rr);
      if (!Lr) {
        let tr = [],
          pr = [];
        Lr = {
          addSessionUpdateListener: rr => {
            tr.push(rr)
          },
          removeSessionUpdateListener: rr => {
            tr = tr.filter((Lr => Lr !== rr))
          },
          notifySessionUpdate: rr => {
            tr.forEach((Lr => Lr(rr)))
          },
          shouldCapture: () => pr.every((rr => rr())),
          addCaptureFilter: rr => {
            pr.push(rr)
          },
          removeCaptureFilter: rr => {
            pr = pr.filter((Lr => Lr !== rr))
          }
        }, oL.set(rr, Lr)
      }
      return Lr
    }
    var AL = class {
      constructor(rr, Lr, tr) {
        this.metas = rr, this.transports = Lr, this.onActivate = tr, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = rr => {
          var Lr, tr, pr;
          const sr = this.pending;
          var Kr, Cr;
          if ("overrides" === rr.type) return void(this.pending = {
            reset: null !== (Kr = null === sr || void 0 === sr ? void 0 : sr.reset) && void 0 !== Kr && Kr,
            inheritOverrides: null === (Cr = null === sr || void 0 === sr ? void 0 : sr.inheritOverrides) || void 0 === Cr || Cr,
            session: RL(RL({}, null === sr || void 0 === sr ? void 0 : sr.session), {}, {
              overrides: RL(RL({}, null === sr || void 0 === sr ? void 0 : sr.session.overrides), rr.overrides)
            })
          });
          const br = rr.session,
            kr = hr(br) || null != br && "id" in br && !br.id,
            Sr = null !== (Lr = null === br || void 0 === br ? void 0 : br.overrides) && void 0 !== Lr ? Lr : null === sr || void 0 === sr ? void 0 : sr.session.overrides;
          this.pending = {
            reset: kr || !(null === br || void 0 === br ? void 0 : br.id) && null !== (tr = null === sr || void 0 === sr ? void 0 : sr.reset) && void 0 !== tr && tr,
            inheritOverrides: !(!rr.overrides && void 0 !== (null === br || void 0 === br ? void 0 : br.overrides)) && (null === (pr = null === sr || void 0 === sr ? void 0 : sr.inheritOverrides) || void 0 === pr || pr),
            session: {
              id: null === br || void 0 === br ? void 0 : br.id,
              attributes: (null === br || void 0 === br ? void 0 : br.attributes) && RL({}, br.attributes),
              overrides: rr.overrides ? RL(RL({}, null === sr || void 0 === sr ? void 0 : sr.session.overrides), rr.overrides) : Sr && RL({}, Sr)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var rr, Lr;
        this.waiting = !0, OL(this.metas).addSessionUpdateListener(this.recordUpdate), OL(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (rr = (Lr = this.metas).addCaptureListener) || void 0 === rr || rr.call(Lr, this.activate), this.activate()
      }
      destroy() {
        var rr, Lr;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), OL(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (rr = (Lr = this.metas).removeCaptureListener) || void 0 === rr || rr.call(Lr, this.activate), OL(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function dL(rr) {
      return (null === rr || void 0 === rr ? void 0 : rr.persistent) ? WL : PL
    }

    function IL() {}
    let XL = function(rr) {
      return rr[rr.OFF = 0] = "OFF", rr[rr.ERROR = 1] = "ERROR", rr[rr.WARN = 2] = "WARN", rr[rr.INFO = 3] = "INFO", rr[rr.VERBOSE = 4] = "VERBOSE", rr
    }({});
    const ML = {
        debug: IL,
        error: IL,
        info: IL,
        prefix: "Faro",
        warn: IL
      },
      hL = 1;

    function mL(rr) {
      return mL = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, mL(rr)
    }

    function GL(rr) {
      var Lr = function(rr, Lr) {
        if ("object" != mL(rr) || !rr) return rr;
        var tr = rr[Symbol.toPrimitive];
        if (void 0 !== tr) {
          var pr = tr.call(rr, Lr || "default");
          if ("object" != mL(pr)) return pr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Lr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == mL(Lr) ? Lr : Lr + ""
    }

    function QL(rr, Lr, tr) {
      return (Lr = GL(Lr)) in rr ? Object.defineProperty(rr, Lr, {
        value: tr,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Lr] = tr, rr
    }

    function VL(rr, Lr) {
      var tr = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var pr = Object.getOwnPropertySymbols(rr);
        Lr && (pr = pr.filter((function(Lr) {
          return Object.getOwnPropertyDescriptor(rr, Lr).enumerable
        }))), tr.push.apply(tr, pr)
      }
      return tr
    }

    function zL(rr) {
      for (var Lr = 1; Lr < arguments.length; Lr++) {
        var tr = null != arguments[Lr] ? arguments[Lr] : {};
        Lr % 2 ? VL(Object(tr), !0).forEach((function(Lr) {
          QL(rr, Lr, tr[Lr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(tr)) : VL(Object(tr)).forEach((function(Lr) {
          Object.defineProperty(rr, Lr, Object.getOwnPropertyDescriptor(tr, Lr))
        }))
      }
      return rr
    }
    const UL = zL({}, console);
    var rt = class {
        constructor() {
          this.unpatchedConsole = UL, this.internalLogger = ML, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          this.internalLogger.debug(`${this.name}\n`, ...Lr)
        }
        logInfo() {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          this.internalLogger.info(`${this.name}\n`, ...Lr)
        }
        logWarn() {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          this.internalLogger.warn(`${this.name}\n`, ...Lr)
        }
        logError() {
          for (var rr = arguments.length, Lr = new Array(rr), tr = 0; tr < rr; tr++) Lr[tr] = arguments[tr];
          this.internalLogger.error(`${this.name}\n`, ...Lr)
        }
      },
      Lt = class extends rt {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const tt = "2.12.1";
    var pt = class extends Lt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = tt, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(rr) {
        var Lr;
        const tr = rr.session;
        if (tr && tr.id !== (null === (Lr = this.notifiedSession) || void 0 === Lr ? void 0 : Lr.id)) {
          var pr;
          if (this.isAdoptingSession()) return void(this.notifiedSession = tr);
          if (this.notifiedSession && this.notifiedSession.id === (null === (pr = tr.attributes) || void 0 === pr ? void 0 : pr.previousSession)) return this.api.pushEvent(lL, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = tr);
          this.notifiedSession = tr, this.api.pushEvent(gL, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(rr, Lr, tr) {
        const pr = null === tr || void 0 === tr ? void 0 : tr.session;
        let sr, Kr, Cr = rr.fetchUserSession();
        if (Lr.persistent && Lr.maxSessionPersistenceTime && Cr) {
          const rr = yL();
          Cr.lastActivity < rr - Lr.maxSessionPersistenceTime && (WL.removeUserSession(), Cr = null)
        }
        const br = EL(Cr);
        if ((null === tr || void 0 === tr ? void 0 : tr.reset) || !br || (null === pr || void 0 === pr ? void 0 : pr.id) && pr.id !== (null === Cr || void 0 === Cr ? void 0 : Cr.sessionId)) {
          var kr, Sr, Rr, Nr, yr, qr;
          Kr = HL({
            sessionId: (null === tr || void 0 === tr ? void 0 : tr.reset) ? void 0 : null !== (kr = null === pr || void 0 === pr ? void 0 : pr.id) && void 0 !== kr ? kr : null === (Sr = Lr.session) || void 0 === Sr ? void 0 : Sr.id,
            isSampled: NL(this)
          }, this);
          const rr = Kr.sessionId,
            Br = tr && br ? null === Cr || void 0 === Cr || null === (Rr = Cr.sessionMeta) || void 0 === Rr ? void 0 : Rr.overrides : void 0,
            ar = Br ? RL(RL({}, null === (Nr = Lr.session) || void 0 === Nr ? void 0 : Nr.overrides), Br) : null === (yr = Lr.session) || void 0 === yr ? void 0 : yr.overrides;
          Kr.sessionMeta = RL({
            id: rr,
            attributes: RL({
              isSampled: Kr.isSampled.toString()
            }, null === (qr = Lr.session) || void 0 === qr ? void 0 : qr.attributes)
          }, ar ? {
            overrides: ar
          } : {}), sr = gL
        } else {
          var Br, ar;
          const rr = null === Cr || void 0 === Cr ? void 0 : Cr.sessionId;
          Kr = HL({
            sessionId: rr,
            isSampled: Cr.isSampled || !1,
            started: null === Cr || void 0 === Cr ? void 0 : Cr.started
          }, this);
          const tr = null === Cr || void 0 === Cr ? void 0 : Cr.sessionMeta,
            pr = RL(RL({}, null === (Br = Lr.session) || void 0 === Br ? void 0 : Br.overrides), null === tr || void 0 === tr ? void 0 : tr.overrides);
          Kr.sessionMeta = RL(RL({}, Lr.session), {}, {
            id: rr,
            attributes: RL(RL(RL({}, null === (ar = Lr.session) || void 0 === ar ? void 0 : ar.attributes), null === tr || void 0 === tr ? void 0 : tr.attributes), {}, {
              isSampled: Kr.isSampled.toString()
            }),
            overrides: pr
          }), sr = cL
        }
        var er;
        if (pr && (Kr.sessionMeta = RL(RL({}, Kr.sessionMeta), {}, {
            attributes: RL(RL(RL({}, null === (er = Kr.sessionMeta) || void 0 === er ? void 0 : er.attributes), pr.attributes), {}, {
              isSampled: Kr.isSampled.toString()
            })
          }), pr.overrides)) {
          const rr = (null === tr || void 0 === tr ? void 0 : tr.inheritOverrides) ? RL(RL({}, Kr.sessionMeta.overrides), pr.overrides) : pr.overrides;
          Object.keys(rr).length > 0 ? Kr.sessionMeta.overrides = rr : delete Kr.sessionMeta.overrides
        }
        return {
          initialSession: Kr,
          lifecycleType: sr
        }
      }
      registerBeforeSendHook(rr) {
        var Lr;
        this.beforeSendHook = Lr => {
          var tr, pr;
          const sr = null === (tr = Lr.meta.session) || void 0 === tr ? void 0 : tr.id;
          sr && !this.transports.isPaused() && rr(sr);
          const Kr = null === (pr = Lr.meta.session) || void 0 === pr ? void 0 : pr.attributes;
          if (Kr && "true" === (null === Kr || void 0 === Kr ? void 0 : Kr.isSampled)) {
            var Cr;
            let rr = JSON.parse(JSON.stringify(Lr));
            const tr = null === (Cr = rr.meta.session) || void 0 === Cr ? void 0 : Cr.attributes;
            var br;
            if (null === tr || void 0 === tr || delete tr.isSampled, 0 === Object.keys(null !== tr && void 0 !== tr ? tr : {}).length) null === (br = rr.meta.session) || void 0 === br || delete br.attributes;
            return rr
          }
          return null
        }, null === (Lr = this.transports) || void 0 === Lr || Lr.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var rr;
        this.logDebug("init session instrumentation");
        const Lr = document.prerendering;
        var tr;
        if ((null === (rr = this.config.sessionTracking) || void 0 === rr ? void 0 : rr.enabled) && (Lr || this.prerenderSession)) return null !== (tr = this.prerenderSession) && void 0 !== tr || (this.prerenderSession = new AL(this.metas, this.transports, (rr => {
          this.prerenderSession = void 0, this.initializeSession(rr)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(rr) {
        const Lr = this.config.sessionTracking;
        if (null === Lr || void 0 === Lr ? void 0 : Lr.enabled) {
          var tr, pr;
          const sr = dL(Lr),
            Kr = new sr(this);
          this.isAdoptingSession = Kr.isAdopting, this.registerBeforeSendHook(Kr.recordActivity);
          const {
            initialSession: Cr,
            lifecycleType: br
          } = this.createInitialSession(sr, Lr, rr);
          sr.storeUserSession(Cr);
          const kr = Cr.sessionMeta;
          this.notifiedSession = kr, this.api.setSession(kr), this.captureListener = () => {
            this.transports.isPaused() || Kr.updateSession({
              refreshActivity: !1
            })
          }, null === (tr = (pr = this.metas).addCaptureListener) || void 0 === tr || tr.call(pr, this.captureListener), br === gL && this.api.pushEvent(gL, {}, void 0, {
            skipDedupe: !0
          }), br === cL && this.api.pushEvent(cL, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var rr, Lr, tr;
        (null === (rr = this.prerenderSession) || void 0 === rr || rr.destroy(), this.captureListener) && (null === (Lr = (tr = this.metas).removeCaptureListener) || void 0 === Lr || Lr.call(tr, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function st(rr, Lr, tr, pr) {
      const sr = {
        filename: rr || document.location.href,
        function: Lr || "?"
      };
      return void 0 !== tr && (sr.lineno = tr), void 0 !== pr && (sr.colno = pr), sr
    }
    const Kt = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Ct = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      bt = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      kt = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      St = "safari-extension",
      Rt = "safari-web-extension",
      Nt = /Minified React error #\d+;/i;

    function yt(rr, Lr) {
      const tr = null === rr || void 0 === rr ? void 0 : rr.includes(St),
        pr = !tr && (null === rr || void 0 === rr ? void 0 : rr.includes("safari-web-extension"));
      return tr || pr ? [(null === rr || void 0 === rr ? void 0 : rr.includes("@")) ? rr.split("@")[0] : rr, tr ? `${St}:${Lr}` : `${Rt}:${Lr}`] : [rr, Lr]
    }
    const qt = 1024;

    function Bt(rr) {
      let Lr = [];
      rr.stacktrace ? Lr = rr.stacktrace.split("\n").filter(((rr, Lr) => Lr % 2 === 0)) : rr.stack && (Lr = rr.stack.split("\n"));
      const tr = Lr.reduce(((Lr, tr, pr) => {
        if (tr.length > qt) return Lr;
        let sr, Kr, Cr, br, kr;
        if (sr = Kt.exec(tr)) {
          if (Kr = sr[1], Cr = sr[2], br = sr[3], kr = sr[4], null === Cr || void 0 === Cr ? void 0 : Cr.startsWith("eval")) {
            const rr = Ct.exec(Cr);
            rr && (Cr = rr[1], br = rr[2], kr = rr[3])
          }
          Cr = (null === Cr || void 0 === Cr ? void 0 : Cr.startsWith("address at ")) ? Cr.substring(11) : Cr, [Kr, Cr] = yt(Kr, Cr)
        } else if (sr = bt.exec(tr)) {
          if (Kr = sr[1], Cr = sr[3], br = sr[4], kr = sr[5], Cr && Cr.includes(" > eval")) {
            const rr = kt.exec(Cr);
            rr && (Kr = Kr || "eval", Cr = rr[1], br = rr[2])
          } else 0 === pr && !kr && cr(rr.columnNumber) && (kr = String(rr.columnNumber + 1));
          [Kr, Cr] = yt(Kr, Cr)
        }
        return (Cr || Kr) && Lr.push(st(Cr, Kr, br ? Number(br) : void 0, kr ? Number(kr) : void 0)), Lr
      }), []);
      return Nt.test(rr.message) ? tr.slice(1) : tr
    }

    function et(rr) {
      return {
        frames: Bt(rr)
      }
    }
    const Zt = "http-request-start",
      vt = "http-request-end";
    var wt = class rr {
      constructor() {
        this.subscribers = []
      }
      subscribe(rr) {
        return this.subscribers.push(rr), {
          unsubscribe: () => this.unsubscribe(rr)
        }
      }
      unsubscribe(rr) {
        this.subscribers = this.subscribers.filter((Lr => Lr !== rr))
      }
      notify(rr) {
        this.subscribers.forEach((Lr => Lr(rr)))
      }
      first() {
        const Lr = new rr,
          tr = rr => {
            Lr.notify(rr), pr.unsubscribe()
          },
          pr = this.subscribe(tr),
          sr = Lr.unsubscribe.bind(Lr);
        return this.withUnsubscribeOverride(Lr, sr, tr)
      }
      takeWhile(Lr) {
        const tr = new rr,
          pr = rr => {
            Lr(rr) ? tr.notify(rr) : tr.unsubscribe(pr)
          };
        this.subscribe(pr);
        const sr = tr.unsubscribe.bind(tr);
        return this.withUnsubscribeOverride(tr, sr, pr)
      }
      filter(Lr) {
        const tr = new rr,
          pr = rr => {
            Lr(rr) && tr.notify(rr)
          };
        this.subscribe(pr);
        const sr = tr.unsubscribe.bind(tr);
        return this.withUnsubscribeOverride(tr, sr, pr)
      }
      merge() {
        const Lr = new rr,
          tr = [];
        for (var pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
        sr.forEach((rr => {
          const pr = rr.subscribe((rr => {
            Lr.notify(rr)
          }));
          tr.push(pr)
        }));
        const Cr = Lr.unsubscribeAll.bind(Lr);
        return Lr.unsubscribe = () => {
          tr.forEach((rr => rr.unsubscribe())), Cr()
        }, Lr
      }
      withUnsubscribeOverride(rr, Lr, tr) {
        return rr.unsubscribe = rr => {
          Lr(rr), this.unsubscribe(tr)
        }, rr
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let xt = function(rr) {
      return rr.TRACE = "trace", rr.DEBUG = "debug", rr.INFO = "info", rr.LOG = "log", rr.WARN = "warn", rr.ERROR = "error", rr
    }({});
    const jt = "log",
      gt = ["trace", "debug", "info", "log", "warn", "error"];
    let ct, lt = !1;
    const ft = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      ut = "Error",
      Ht = rr => rr.map((rr => Hr(rr) ? TL(rr) : String(rr))).join(" ");

    function Et(rr) {
      let Lr, tr, pr, sr, Kr = [];
      if (Pr(rr) && rr.error) Lr = rr.error.message, tr = rr.error.name, Kr = Bt(rr.error);
      else if ((pr = or(rr)) || Or(rr)) {
        const {
          name: sr,
          message: Kr
        } = rr;
        tr = null !== sr && void 0 !== sr ? sr : pr ? "DOMError" : "DOMException", Lr = Kr ? `${tr}: ${Kr}` : tr
      } else Wr(rr) ? (tr = rr.name, Lr = rr.message, Kr = Bt(rr)) : (Hr(rr) || (sr = Tr(rr))) && (tr = sr ? rr.constructor.name : void 0, Lr = `Non-Error exception captured with keys: ${Object.keys(rr)}`);
      return [Lr, tr, Kr]
    }

    function Yt(rr) {
      const [Lr, tr, pr, sr, Kr] = rr;
      let Cr, br, kr = [];
      const Sr = gr(Lr),
        Rr = st(tr, "?", pr, sr);
      return Kr || !Sr ? ([Cr, br, kr] = Et(null !== Kr && void 0 !== Kr ? Kr : Lr), 0 === kr.length && (kr = [Rr])) : Sr && ([Cr, br] = function(rr) {
        var Lr, tr;
        const pr = rr.match(ft),
          sr = null !== (Lr = null === pr || void 0 === pr ? void 0 : pr[1]) && void 0 !== Lr ? Lr : ut;
        return [null !== (tr = null === pr || void 0 === pr ? void 0 : pr[2]) && void 0 !== tr ? tr : rr, sr]
      }(Lr), kr = [Rr]), {
        value: Cr,
        type: br,
        stackFrames: kr
      }
    }

    function Ft(rr, Lr) {
      return Wr(rr[0]) ? Yt(rr) : {
        value: Lr(rr)
      }
    }
    const it = rr => rr.map((rr => {
      try {
        return String(rr)
      } catch (Lr) {
        return ""
      }
    })).join(" ");
    var nt = class rr extends Lt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = tt, this.errorSerializer = it
      }
      initialize() {
        var Lr, tr;
        const pr = this.config.consoleInstrumentation,
          sr = (null === pr || void 0 === pr ? void 0 : pr.serializeErrors) || !!(null === pr || void 0 === pr ? void 0 : pr.errorSerializer);
        this.errorSerializer = sr ? null !== (Lr = null === pr || void 0 === pr ? void 0 : pr.errorSerializer) && void 0 !== Lr ? Lr : Ht : it;
        const Kr = null !== (tr = null === pr || void 0 === pr ? void 0 : pr.disabledLevels) && void 0 !== tr ? tr : rr.defaultDisabledLevels,
          Cr = function(rr) {
            if (ct || (ct = new wt), !lt) {
              const Lr = null !== rr && void 0 !== rr ? rr : UL;
              gt.forEach((rr => {
                console[rr] = function() {
                  for (var tr, pr = arguments.length, sr = new Array(pr), Kr = 0; Kr < pr; Kr++) sr[Kr] = arguments[Kr];
                  ct.notify({
                    type: "console",
                    level: rr,
                    args: sr
                  }), null === (tr = Lr[rr]) || void 0 === tr || tr.apply(console, sr)
                }
              })), lt = !0
            }
            return ct
          }(this.unpatchedConsole);
        this.subscription = Cr.subscribe((Lr => {
          let {
            level: tr,
            args: sr
          } = Lr;
          if (!Kr.includes(tr)) try {
            if (tr !== xt.ERROR || (null === pr || void 0 === pr ? void 0 : pr.consoleErrorAsLog))
              if (tr === xt.ERROR && (null === pr || void 0 === pr ? void 0 : pr.consoleErrorAsLog)) {
                const {
                  value: Lr,
                  type: pr,
                  stackFrames: Kr
                } = Ft(sr, this.errorSerializer);
                this.api.pushLog(Lr ? [rr.consoleErrorPrefix + Lr] : sr, {
                  level: tr,
                  context: {
                    value: null !== Lr && void 0 !== Lr ? Lr : "",
                    type: null !== pr && void 0 !== pr ? pr : "",
                    stackFrames: (null === Kr || void 0 === Kr ? void 0 : Kr.length) ? Ht(Kr) : ""
                  }
                })
              } else this.api.pushLog(sr, {
                level: tr
              });
            else {
              const {
                value: Lr,
                type: tr,
                stackFrames: pr
              } = Ft(sr, this.errorSerializer);
              if (Lr && !tr && !pr) return void this.api.pushError(new Error(rr.consoleErrorPrefix + Lr));
              this.api.pushError(new Error(rr.consoleErrorPrefix + Lr), {
                type: tr,
                stackFrames: pr
              })
            }
          } catch (Cr) {
            this.logError(Cr)
          }
        }))
      }
      destroy() {
        var rr;
        null === (rr = this.subscription) || void 0 === rr || rr.unsubscribe(), this.subscription = void 0
      }
    };
    nt.defaultDisabledLevels = [xt.DEBUG, xt.TRACE, xt.LOG], nt.consoleErrorPrefix = "console.error: ";
    const Dt = [];
    var Tt = class extends Lt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = tt
      }
      initialize() {
        this.logDebug("Initializing"),
          function(rr) {
            const Lr = window.onerror;
            window.onerror = function() {
              for (var tr = arguments.length, pr = new Array(tr), sr = 0; sr < tr; sr++) pr[sr] = arguments[sr];
              try {
                const {
                  value: Lr,
                  type: tr,
                  stackFrames: sr
                } = Yt(pr), Kr = pr[4];
                if (Lr) {
                  const pr = {
                    type: tr,
                    stackFrames: sr
                  };
                  null != Kr && (pr.originalError = Kr), rr.pushError(new Error(Lr), pr)
                }
              } finally {
                null === Lr || void 0 === Lr || Lr.apply(window, pr)
              }
            }
          }(this.api),
          function(rr) {
            const Lr = Lr => {
              var tr;
              let pr, sr, Kr = Lr;
              if (Kr.reason) Kr = Lr.reason;
              else if (null === (tr = Lr.detail) || void 0 === tr ? void 0 : tr.reason) {
                var Cr;
                Kr = null === (Cr = Lr.detail) || void 0 === Cr ? void 0 : Cr.reason
              }
              let br = [];
              nr(Kr) ? (pr = `Non-Error promise rejection captured with value: ${String(Kr)}`, sr = "UnhandledRejection") : [pr, sr, br] = Et(Kr), pr && rr.pushError(new Error(pr), {
                type: sr,
                stackFrames: br
              })
            };
            window.addEventListener("unhandledrejection", Lr), Dt.push(Lr)
          }(this.api)
      }
    };
    const Jt = "unknown";
    var Wt = class extends Lt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = tt, this.waitingForActivation = !1, this.sendViewChangedEvent = rr => {
          var Lr;
          if (this.waitingForActivation || document.prerendering) return;
          const tr = rr.view;
          if (tr && tr.name !== (null === (Lr = this.notifiedView) || void 0 === Lr ? void 0 : Lr.name)) {
            var pr, sr, Kr;
            const rr = null !== (pr = null === (sr = this.notifiedView) || void 0 === sr ? void 0 : sr.name) && void 0 !== pr ? pr : Jt;
            this.notifiedView = tr, this.api.pushEvent(jL, {
              fromView: rr,
              toView: null !== (Kr = tr.name) && void 0 !== Kr ? Kr : Jt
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
    class Pt {
      t;
      o = 0;
      i = [];
      l(rr) {
        if (rr.hadRecentInput) return;
        const Lr = this.i[0],
          tr = this.i.at(-1);
        this.o && Lr && tr && rr.startTime - tr.startTime < 1e3 && rr.startTime - Lr.startTime < 5e3 ? (this.o += rr.value, this.i.push(rr)) : (this.o = rr.value, this.i = [rr]), this.t?.(rr)
      }
    }
    const ot = () => {
        const rr = performance.getEntriesByType("navigation")[0];
        if (rr && rr.responseStart > 0 && rr.responseStart < performance.now()) return rr
      },
      Ot = rr => {
        if ("loading" === document.readyState) return "loading";
        const Lr = ot();
        if (Lr) {
          if (rr < Lr.domInteractive) return "loading";
          if (0 === Lr.domContentLoadedEventStart || rr < Lr.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Lr.domComplete || rr < Lr.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      At = rr => {
        const Lr = rr.nodeName;
        return 1 === rr.nodeType ? Lr.toLowerCase() : Lr.toUpperCase().replace(/^#/, "")
      },
      dt = rr => {
        let Lr = "";
        try {
          for (; 9 !== rr?.nodeType;) {
            const tr = rr,
              pr = tr.id ? "#" + tr.id : [At(tr), ...Array.from(tr.classList ?? []).sort()].join(".");
            if (Lr.length + pr.length > 99) return Lr || pr;
            if (Lr = Lr ? pr + ">" + Lr : pr, tr.id) break;
            rr = tr.parentNode
          }
        } catch {}
        return Lr
      },
      It = new WeakMap;

    function Xt(rr, Lr) {
      let tr = It.get(Lr);
      return tr || (tr = new WeakMap, It.set(Lr, tr)), tr.get(rr) || tr.set(rr, new Lr), tr.get(rr)
    }
    let Mt = -1;
    const ht = () => Mt,
      mt = rr => {
        addEventListener("pageshow", (Lr => {
          Lr.persisted && (Mt = Lr.timeStamp, rr(Lr))
        }), !0)
      },
      Gt = (rr, Lr, tr, pr) => {
        let sr, Kr;
        return Cr => {
          Lr.value >= 0 && (Cr || pr) && (Kr = Lr.value - (sr ?? 0), (Kr || void 0 === sr) && (sr = Lr.value, Lr.delta = Kr, Lr.rating = ((rr, Lr) => rr > Lr[1] ? "poor" : rr > Lr[0] ? "needs-improvement" : "good")(Lr.value, tr), rr(Lr)))
        }
      },
      Qt = rr => {
        requestAnimationFrame((() => requestAnimationFrame((() => rr()))))
      },
      Vt = () => ot()?.activationStart ?? 0;
    let zt = -1;
    const Ut = new Set,
      rp = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      Lp = rr => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === rr.type)
            for (const rr of Ut) rr();
          isFinite(zt) || (zt = "visibilitychange" === rr.type ? rr.timeStamp : 0, removeEventListener("prerenderingchange", Lp, !0))
        }
      },
      tp = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (zt = 1 / 0), zt < 0) {
          const rr = Vt(),
            Lr = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Lr => "hidden" === Lr.name && Lr.startTime >= rr))?.startTime;
          zt = Lr ?? rp(), addEventListener("visibilitychange", Lp, !0), addEventListener("prerenderingchange", Lp, !0), mt((() => {
            setTimeout((() => {
              zt = rp()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return zt
          },
          onHidden(rr) {
            Ut.add(rr)
          }
        }
      },
      pp = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sr = arguments.length > 4 ? arguments[4] : void 0,
          Kr = arguments.length > 5 ? arguments[5] : void 0,
          Cr = arguments.length > 6 ? arguments[6] : void 0;
        const br = ot(),
          kr = br?.navigationId || 0;
        let Sr = "navigate";
        return tr ? Sr = tr : ht() >= 0 ? Sr = "back-forward-cache" : br && (document.prerendering || Vt() > 0 ? Sr = "prerender" : document.wasDiscarded ? Sr = "restore" : br.type && (Sr = br.type.replace(/_/g, "-"))), {
          name: rr,
          value: Lr,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Sr,
          navigationId: pr || kr,
          navigationInteractionId: sr,
          navigationURL: Kr || br?.name,
          navigationStartTime: Cr || 0
        }
      },
      sp = function(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const pr = rr.filter((rr => PerformanceObserver.supportedEntryTypes.includes(rr)));
          if (pr.length > 0) {
            const rr = new PerformanceObserver((rr => {
              queueMicrotask((() => {
                const tr = rr.getEntries();
                pr.length > 1 && tr.sort(((rr, Lr) => rr.startTime + rr.duration - (Lr.startTime + Lr.duration))), Lr(tr)
              }))
            }));
            for (const Lr of pr) rr.observe({
              type: Lr,
              buffered: !0,
              ...tr
            });
            return rr
          }
        } catch {}
      },
      Kp = rr => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && rr && rr.reportSoftNavs,
      Cp = (rr, Lr) => {
        if (rr.set(Lr.navigationId, Lr), rr.size > 2) {
          const Lr = rr.keys().next().value;
          void 0 !== Lr && rr.delete(Lr)
        }
      },
      bp = rr => {
        let Lr = !1;
        return () => {
          Lr || (rr(), Lr = !0)
        }
      };
    class kp {
      u
    }
    const Sp = rr => {
        document.prerendering ? addEventListener("prerenderingchange", rr, !0) : rr()
      },
      Rp = [1800, 3e3],
      Np = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tr = Kp(Lr);
        Sp((() => {
          const pr = Xt(Lr, kp),
            sr = tp();
          let Kr, Cr = pp("FCP");
          const br = sp(["paint"], (rr => {
            for (const Lr of rr) "first-contentful-paint" === Lr.name && (br.disconnect(), Lr.startTime < sr.firstHiddenTime && (Cr.value = Math.max(Lr.startTime - Vt(), 0), Cr.entries.push(Lr), Cr.navigationId = Lr.navigationId || Cr.navigationId, Kr(!0)))
          }));
          br && (Kr = Gt(rr, Cr, Rp, Lr.reportAllChanges), mt((tr => {
            Cr = pp("FCP", -1, "back-forward-cache", Cr.navigationId, Cr.navigationInteractionId, Cr.navigationURL, ht()), Kr = Gt(rr, Cr, Rp, Lr.reportAllChanges), Qt((() => {
              Cr.value = performance.now() - tr.timeStamp, Kr(!0)
            }))
          }))), tr && sp(["soft-navigation"], (tr => {
            tr.forEach((tr => {
              pr.u && tr.navigationId && Cp(pr.u, tr);
              const sr = Math.max((tr.presentationTime || tr.paintTime || 0) - tr.startTime, 0);
              Cr = pp("FCP", sr, "soft-navigation", tr.navigationId, tr.interactionId, tr.name, tr.startTime), Kr = Gt(rr, Cr, Rp, Lr.reportAllChanges), Kr(!0)
            }))
          }), Lr)
        }))
      },
      yp = [.1, .25],
      qp = rr => rr.find((rr => 1 === rr.node?.nodeType)) || rr[0];
    let Bp = 0,
      ap = 1 / 0,
      ep = 0;
    const Zp = rr => {
      for (const Lr of rr) Lr.interactionId && (ap = Math.min(ap, Lr.interactionId), ep = Math.max(ep, Lr.interactionId), Bp = ep ? (ep - ap) / 7 + 1 : 0)
    };
    let vp;
    const wp = () => vp ? Bp : performance.interactionCount ?? 0;
    class xp {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return wp() - this.h
      }
      D() {
        this.h = wp(), this.v.length = 0, this.p.clear()
      }
      S(rr) {
        const Lr = this.T(),
          tr = Math.min(this.v.length - 1, Math.floor(Lr / 50));
        return !Lr || -1 !== tr || "soft-navigation" !== rr && "back-forward-cache" !== rr ? this.v[tr] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(rr) {
        if (this.m?.(rr), !rr.interactionId) return;
        const Lr = this.v.at(-1);
        let tr = this.p.get(rr.interactionId);
        if (tr || this.v.length < 10 || rr.duration > Lr.k) {
          if (tr ? rr.duration > tr.k ? (tr.entries = [rr], tr.k = rr.duration) : rr.duration === tr.k && rr.startTime === tr.entries[0].startTime && tr.entries.push(rr) : (tr = {
              id: rr.interactionId,
              entries: [rr],
              k: rr.duration
            }, this.p.set(tr.id, tr), this.v.push(tr)), this.v.sort(((rr, Lr) => Lr.k - rr.k)), this.v.length > 10) {
            const rr = this.v.splice(10);
            for (const Lr of rr) this.p.delete(Lr.id)
          }
          this.M?.(tr)
        }
      }
    }
    const jp = rr => {
        const Lr = "requestIdleCallback" in globalThis ? 1e3 : 0,
          tr = globalThis.requestIdleCallback || setTimeout,
          pr = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) rr();
        else {
          const sr = bp(rr);
          let Kr = -1;
          const Cr = () => {
            pr(Kr), sr()
          };
          addEventListener("visibilitychange", Cr, {
            once: !0,
            capture: !0
          }), Kr = tr((() => {
            removeEventListener("visibilitychange", Cr, {
              capture: !0
            }), sr()
          }), {
            timeout: Lr
          })
        }
      },
      gp = [200, 500],
      cp = function(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const tr = Xt(Lr = Object.assign({}, Lr), xp);
        let pr = [],
          sr = [],
          Kr = 0;
        const Cr = new WeakMap,
          br = new WeakMap;
        let kr = !1;
        const Sr = () => {
            kr || (kr = !0, jp(Rr))
          },
          Rr = () => {
            const rr = new Set(tr.v.map((rr => Cr.get(rr.entries[0])))),
              Lr = sr.length - 10;
            sr = sr.filter(((tr, pr) => pr >= Lr || rr.has(tr)));
            const br = new Set;
            for (const tr of sr) {
              const rr = Nr(tr.startTime, tr.processingEnd);
              for (const Lr of rr) br.add(Lr)
            }
            const Sr = pr.length - 10;
            pr = pr.filter(((rr, Lr) => br.has(rr) || Lr >= Sr && rr.startTime > Kr)), kr = !1
          };
        tr.m = rr => {
          const tr = rr.startTime + rr.duration;
          let pr;
          Kr = Math.max(Kr, rr.processingEnd);
          for (let Kr = sr.length - 1; Kr >= 0; Kr--) {
            const Cr = sr[Kr];
            if (Math.abs(tr - Cr.renderTime) <= 8) {
              pr = Cr, pr.startTime = Math.min(rr.startTime, pr.startTime), pr.processingStart = Math.min(rr.processingStart, pr.processingStart), pr.processingEnd = Math.max(rr.processingEnd, pr.processingEnd), Lr.includeProcessedEventEntries && pr.entries.push(rr);
              break
            }
          }
          pr || (pr = {
            startTime: rr.startTime,
            processingStart: rr.processingStart,
            processingEnd: rr.processingEnd,
            renderTime: tr,
            entries: Lr.includeProcessedEventEntries ? [rr] : []
          }, sr.push(pr)), rr.interactionId && Cr.set(rr, pr), Sr()
        }, tr.M = rr => {
          if (!br.get(rr)) {
            const tr = rr.entries.find((rr => rr.target))?.target;
            if (tr) {
              const pr = Lr.generateTarget?.(tr) ?? dt(tr);
              br.set(rr, pr)
            } else {
              const Lr = rr.entries.find((rr => rr.targetSelector))?.targetSelector;
              Lr && br.set(rr, Lr)
            }
          }
        };
        const Nr = (rr, Lr) => {
          const tr = [];
          for (const sr of pr)
            if (!(sr.startTime + sr.duration < rr)) {
              if (sr.startTime > Lr) break;
              tr.push(sr)
            } return tr
        };
        sp(["long-animation-frame"], (rr => {
            pr = pr.concat(rr), Sr()
          }), Lr),
          function(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const tr = tp();
            Sp((() => {
              "interactionCount" in performance || vp || (vp = sp(["event"], Zp, {
                durationThreshold: 0
              }));
              let pr, sr = pp("INP");
              const Kr = Xt(Lr, xp),
                Cr = (tr, Cr, br, kr, Sr) => {
                  Kr.D(), sr = pp("INP", -1, tr, Cr, br, kr, Sr), pr = Gt(rr, sr, gp, Lr.reportAllChanges)
                },
                br = () => {
                  const rr = Kr.S(sr.navigationType);
                  rr && rr.k !== sr.value && (sr.value = rr.k, sr.entries = rr.entries, pr())
                },
                kr = rr => {
                  br(), pr(!0), Cr("soft-navigation", rr.navigationId, rr.interactionId, rr.name, rr.startTime)
                },
                Sr = function(rr) {
                  let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  jp((() => {
                    for (const Lr of rr) "soft-navigation" !== Lr.entryType ? Kr.l(Lr) : kr(Lr);
                    br(), Lr && pr(!0)
                  }))
                },
                Rr = ["event", "first-input"];
              Kp(Lr) && Rr.push("soft-navigation");
              const Nr = sp(Rr, Sr, {
                ...Lr,
                durationThreshold: Lr.durationThreshold ?? 40
              });
              pr = Gt(rr, sr, gp, Lr.reportAllChanges), Nr && (tr.onHidden((() => {
                Sr(Nr.takeRecords(), !0)
              })), mt((() => {
                Cr("back-forward-cache", sr.navigationId, sr.navigationInteractionId, sr.navigationURL, ht())
              })))
            }))
          }((Lr => {
            rr((rr => {
              if (0 === rr.entries.length) {
                const Lr = rr.navigationStartTime || 0,
                  tr = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: rr.value,
                    loadState: Ot(Lr)
                  };
                return Object.assign(rr, {
                  attribution: tr
                })
              }
              const Lr = rr.entries[0],
                pr = Cr.get(Lr),
                sr = Math.max(pr.processingStart, Lr.startTime),
                Kr = Math.max(Lr.startTime + Lr.duration, sr),
                kr = Math.min(pr.processingEnd, Kr),
                Sr = pr.entries.sort(((rr, Lr) => rr.processingStart - Lr.processingStart)),
                Rr = Nr(Lr.startTime, kr),
                yr = tr.p.get(Lr.interactionId),
                qr = {
                  interactionTarget: br.get(yr),
                  interactionType: Lr.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Lr.startTime,
                  nextPaintTime: Kr,
                  processedEventEntries: Sr,
                  longAnimationFrameEntries: Rr,
                  inputDelay: sr - Lr.startTime,
                  processingDuration: kr - sr,
                  presentationDelay: Kr - kr,
                  loadState: Ot(Lr.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (rr => {
                const Lr = rr.interactionTime,
                  tr = rr.nextPaintTime;
                if (!rr.longAnimationFrameEntries?.length || !Lr || !tr) return;
                const pr = rr.inputDelay,
                  sr = rr.processingDuration;
                let Kr, Cr, br = 0,
                  kr = 0,
                  Sr = 0,
                  Rr = 0;
                for (const qr of rr.longAnimationFrameEntries) {
                  kr = kr + qr.startTime + qr.duration - qr.styleAndLayoutStart;
                  for (const rr of qr.scripts) {
                    const tr = rr.startTime + rr.duration;
                    if (tr < Lr) continue;
                    const Sr = tr - Math.max(Lr, rr.startTime),
                      Nr = rr.duration ? Sr / rr.duration * rr.forcedStyleAndLayoutDuration : 0;
                    br += Sr - Nr, kr += Nr, Sr > Rr && (Cr = rr.startTime < Lr + pr ? "input-delay" : rr.startTime >= Lr + pr + sr ? "presentation-delay" : "processing-duration", Kr = rr, Rr = Sr)
                  }
                }
                const Nr = rr.longAnimationFrameEntries.at(-1),
                  yr = Nr ? Nr.startTime + Nr.duration : 0;
                yr >= Lr + pr + sr && (Sr = tr - yr), Kr && Cr && (rr.longestScript = {
                  entry: Kr,
                  subpart: Cr,
                  intersectingDuration: Rr
                }), rr.totalScriptDuration = br, rr.totalStyleAndLayoutDuration = kr, rr.totalPaintDuration = Sr, rr.totalUnattributedDuration = tr - Lr - br - kr - Sr
              })(qr), Object.assign(rr, {
                attribution: qr
              })
            })(Lr))
          }), Lr)
      };
    class lp {
      m;
      u;
      l(rr) {
        this.m?.(rr)
      }
    }
    const fp = [2500, 4e3];
    let Hp = 50;
    const Ep = [];
    sp(["resource"], (rr => {
      for (const Lr of rr) Ep.push(Lr), Ep.length > Hp && Ep.shift()
    }));
    const Yp = [800, 1800],
      Fp = rr => {
        document.prerendering ? Sp((() => Fp(rr))) : "complete" !== document.readyState ? addEventListener("load", (() => Fp(rr)), !0) : setTimeout(rr)
      },
      ip = "load_state",
      np = "time_to_first_byte";
    var Dp = class {
        constructor(rr, Lr) {
          this.corePushMeasurement = rr, this.webVitalConfig = Lr
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var rr;
          ! function(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const tr = Xt(Lr = Object.assign({}, Lr), Pt),
              pr = new WeakMap;
            tr.t = rr => {
                if (rr?.sources?.length) {
                  const tr = qp(rr.sources),
                    sr = tr?.node;
                  if (sr) {
                    const rr = Lr.generateTarget?.(sr) ?? dt(sr);
                    pr.set(tr, rr)
                  }
                }
              },
              function(rr) {
                let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const tr = tp();
                Np(bp((() => {
                  let pr, sr = pp("CLS", 0);
                  const Kr = Xt(Lr, Pt),
                    Cr = (tr, Cr, br, kr, Sr) => {
                      sr = pp("CLS", 0, tr, Cr, br, kr, Sr), Kr.o = 0, pr = Gt(rr, sr, yp, Lr.reportAllChanges)
                    },
                    br = function() {
                      let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Kr.o > sr.value && (sr.value = Kr.o, sr.entries = Kr.i), pr(rr)
                    },
                    kr = rr => {
                      br(!0), Cr("soft-navigation", rr.navigationId, rr.interactionId, rr.name, rr.startTime)
                    },
                    Sr = rr => {
                      for (const Lr of rr) "soft-navigation" !== Lr.entryType ? Kr.l(Lr) : kr(Lr);
                      br()
                    },
                    Rr = ["layout-shift"];
                  Kp(Lr) && Rr.push("soft-navigation");
                  const Nr = sp(Rr, Sr);
                  Nr && (pr = Gt(rr, sr, yp, Lr.reportAllChanges), tr.onHidden((() => {
                    Sr(Nr.takeRecords()), pr(!0)
                  })), mt((() => {
                    Cr("back-forward-cache", sr.navigationId, sr.navigationInteractionId, sr.navigationURL, ht()), Qt(pr)
                  })), setTimeout(pr))
                })))
              }((Lr => {
                rr((rr => {
                  let Lr = {};
                  if (rr.entries.length) {
                    const tr = rr.entries.reduce(((rr, Lr) => rr.value > Lr.value ? rr : Lr));
                    if (tr?.sources?.length) {
                      const rr = qp(tr.sources);
                      rr && (Lr = {
                        largestShiftTarget: pr.get(rr),
                        largestShiftTime: tr.startTime,
                        largestShiftValue: tr.value,
                        largestShiftSource: rr,
                        largestShiftEntry: tr,
                        loadState: Ot(tr.startTime)
                      })
                    }
                  }
                  return Object.assign(rr, {
                    attribution: Lr
                  })
                })(Lr))
              }), Lr)
          }((rr => {
            const {
              loadState: Lr,
              largestShiftValue: tr,
              largestShiftTime: pr,
              largestShiftTarget: sr
            } = rr.attribution, Kr = this.buildInitialValues(rr);
            this.addIfPresent(Kr, "largest_shift_value", tr), this.addIfPresent(Kr, "largest_shift_time", pr);
            const Cr = this.buildInitialContext(rr);
            this.addIfPresent(Cr, ip, Lr), this.addIfPresent(Cr, "largest_shift_target", sr), this.pushMeasurement(Kr, Cr)
          }), {
            reportAllChanges: null === (rr = this.webVitalConfig) || void 0 === rr ? void 0 : rr.reportAllChanges
          })
        }
        measureFCP() {
          var rr;
          ! function(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const tr = Xt(Lr = Object.assign({}, Lr), kp);
            Kp(Lr) && (tr.u = new Map), Np((Lr => {
              rr((rr => {
                let Lr = {
                  timeToFirstByte: 0,
                  firstByteToFCP: rr.value,
                  loadState: Ot(ht())
                };
                if ("soft-navigation" !== rr.navigationType) {
                  if (rr.entries.length) {
                    const tr = ot(),
                      pr = rr.entries.at(-1);
                    if (tr) {
                      const sr = tr.responseStart,
                        Kr = tr.activationStart || 0,
                        Cr = Math.max(0, sr - Kr);
                      Lr = {
                        timeToFirstByte: Cr,
                        firstByteToFCP: rr.value - Cr,
                        loadState: Ot(rr.entries[0].startTime),
                        navigationEntry: tr,
                        fcpEntry: pr
                      }
                    }
                  }
                } else {
                  const pr = tr.u?.get(rr.navigationId);
                  pr && (Lr = {
                    timeToFirstByte: 0,
                    firstByteToFCP: rr.value,
                    loadState: "complete",
                    navigationEntry: pr
                  })
                }
                return Object.assign(rr, {
                  attribution: Lr
                })
              })(Lr))
            }), Lr)
          }((rr => {
            const {
              firstByteToFCP: Lr,
              timeToFirstByte: tr,
              loadState: pr
            } = rr.attribution, sr = this.buildInitialValues(rr);
            this.addIfPresent(sr, "first_byte_to_fcp", Lr), this.addIfPresent(sr, np, tr);
            const Kr = this.buildInitialContext(rr);
            this.addIfPresent(Kr, ip, pr), this.pushMeasurement(sr, Kr)
          }), {
            reportAllChanges: null === (rr = this.webVitalConfig) || void 0 === rr ? void 0 : rr.reportAllChanges
          })
        }
        measureINP() {
          var rr;
          cp((rr => {
            var Lr;
            const {
              interactionTime: tr,
              presentationDelay: pr,
              inputDelay: sr,
              processingDuration: Kr,
              nextPaintTime: Cr,
              loadState: br,
              interactionTarget: kr,
              interactionType: Sr,
              totalScriptDuration: Rr,
              totalStyleAndLayoutDuration: Nr,
              totalPaintDuration: yr,
              totalUnattributedDuration: qr,
              longestScript: Br
            } = rr.attribution, ar = this.buildInitialValues(rr);
            this.addIfPresent(ar, "interaction_time", tr), this.addIfPresent(ar, "presentation_delay", pr), this.addIfPresent(ar, "input_delay", sr), this.addIfPresent(ar, "processing_duration", Kr), this.addIfPresent(ar, "next_paint_time", Cr), this.addNumberIfDefined(ar, "total_script_duration", Rr), this.addNumberIfDefined(ar, "total_style_and_layout_duration", Nr), this.addNumberIfDefined(ar, "total_paint_duration", yr), this.addNumberIfDefined(ar, "total_unattributed_duration", qr), this.addNumberIfDefined(ar, "longest_script_intersecting_duration", null === Br || void 0 === Br ? void 0 : Br.intersectingDuration);
            const er = this.buildInitialContext(rr);
            this.addIfPresent(er, ip, br), this.addIfPresent(er, "interaction_target", kr), this.addIfPresent(er, "interaction_type", Sr), this.addIfPresent(er, "longest_script_subpart", null === Br || void 0 === Br ? void 0 : Br.subpart), this.addIfPresent(er, "longest_script_invoker_type", null === Br || void 0 === Br ? void 0 : Br.entry.invokerType), (null === (Lr = this.webVitalConfig) || void 0 === Lr ? void 0 : Lr.trackAttributionSources) && (this.addIfPresent(er, "longest_script_invoker", null === Br || void 0 === Br ? void 0 : Br.entry.invoker), this.addIfPresent(er, "longest_script_source_url", null === Br || void 0 === Br ? void 0 : Br.entry.sourceURL), this.addIfPresent(er, "longest_script_source_function_name", null === Br || void 0 === Br ? void 0 : Br.entry.sourceFunctionName), this.addIfPresent(er, "longest_script_source_char_position", void 0 !== (null === Br || void 0 === Br ? void 0 : Br.entry.sourceCharPosition) ? String(Br.entry.sourceCharPosition) : void 0)), this.pushMeasurement(ar, er)
          }), {
            reportAllChanges: null === (rr = this.webVitalConfig) || void 0 === rr ? void 0 : rr.reportAllChanges
          })
        }
        measureLCP() {
          var rr;
          ! function(rr) {
            let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Lr = Object.assign({}, Lr)).resourceBufferSize && (Hp = Lr.resourceBufferSize);
            const tr = Xt(Lr, lp),
              pr = new WeakMap;
            Kp(Lr) && (tr.u = new Map), tr.m = rr => {
                const tr = rr.element;
                if (tr) {
                  const sr = Lr.generateTarget?.(tr) ?? dt(tr);
                  pr.set(rr, sr)
                } else rr.id && pr.set(rr, `#${rr.id}`)
              },
              function(rr) {
                let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  tr = !1;
                const pr = Kp(Lr);
                Sp((() => {
                  let sr, Kr = tp(),
                    Cr = pp("LCP");
                  const br = Xt(Lr, lp),
                    kr = (pr, br, kr, Sr, Rr) => {
                      Cr = pp("LCP", -1, pr, br, kr, Sr, Rr), sr = Gt(rr, Cr, fp, Lr.reportAllChanges), tr = !1, "soft-navigation" === pr && (Kr = tp(!0))
                    },
                    Sr = rr => {
                      br.u && rr.navigationId && Cp(br.u, rr), tr || sr(!0), kr("soft-navigation", rr.navigationId, rr.interactionId, rr.name, rr.startTime);
                      const Lr = rr.getLargestInteractionContentfulPaint?.();
                      Lr && Rr([Lr])
                    },
                    Rr = rr => {
                      Lr.reportAllChanges || pr || (rr = rr.slice(-1));
                      for (const Lr of rr) {
                        if (!Lr) continue;
                        if ("soft-navigation" === Lr.entryType) {
                          Sr(Lr);
                          continue
                        }
                        let rr = 0,
                          tr = [],
                          pr = Lr.startTime;
                        if ("largest-contentful-paint" === Lr.entryType) rr = Math.max(Lr.startTime - Vt(), 0), br.l(Lr), tr = [Lr];
                        else if ("interaction-contentful-paint" === Lr.entryType) {
                          const sr = Lr;
                          if (!Cr.navigationId) continue;
                          if ("interactionId" in sr && sr.interactionId != Cr.navigationInteractionId) continue;
                          pr = sr.largestContentfulPaint?.renderTime || 0, rr = Math.max(pr - Lr.startTime, 0), sr.largestContentfulPaint && (br.l(sr.largestContentfulPaint), tr = [sr.largestContentfulPaint])
                        }
                        pr < Kr.firstHiddenTime && (Cr.value = rr, Cr.entries = tr, sr())
                      }
                    },
                    Nr = ["largest-contentful-paint"];
                  pr && Nr.push("interaction-contentful-paint", "soft-navigation");
                  const yr = sp(Nr, Rr);
                  if (yr) {
                    sr = Gt(rr, Cr, fp, Lr.reportAllChanges);
                    const Kr = ["keydown", "click", "visibilitychange"],
                      br = rr => {
                        if (rr.isTrusted && !tr) {
                          const rr = Cr.id;
                          jp((() => {
                            if (!tr) {
                              if (!pr) {
                                yr.disconnect();
                                for (const rr of Kr) removeEventListener(rr, br, {
                                  capture: !0
                                })
                              }
                              rr === Cr.id && (tr = !0, sr(!0))
                            }
                          }))
                        }
                      };
                    for (const rr of Kr) addEventListener(rr, br, {
                      capture: !0
                    });
                    mt((pr => {
                      kr("back-forward-cache", Cr.navigationId, Cr.navigationInteractionId, Cr.navigationURL, ht()), sr = Gt(rr, Cr, fp, Lr.reportAllChanges), Qt((() => {
                        Cr.value = performance.now() - pr.timeStamp, tr = !0, sr(!0)
                      }))
                    }))
                  }
                }))
              }((Lr => {
                rr((rr => {
                  let Lr = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: rr.value
                  };
                  if (rr.entries.length) {
                    const sr = rr.entries.at(-1),
                      Kr = rr => rr.name === sr.url && (rr.requestStart || rr.startTime) <= sr.startTime,
                      Cr = sr.url && (Ep.findLast(Kr) || performance.getEntriesByType("resource").findLast(Kr));
                    let br;
                    Lr.target = pr.get(sr), Lr.lcpEntry = sr, sr.url && (Lr.url = sr.url), Cr && (Lr.lcpResourceEntry = Cr);
                    let kr = 0,
                      Sr = 0;
                    if ("soft-navigation" !== rr.navigationType ? (br = ot(), kr = br?.activationStart ?? 0, Sr = br?.responseStart ?? 0) : (kr = rr.navigationStartTime || 0, br = tr.u?.get(rr.navigationId)), br) {
                      const tr = Math.max(0, Sr - kr),
                        pr = Math.max(tr, Cr ? (Cr.requestStart || Cr.startTime) - kr : 0),
                        sr = Math.min(rr.value, Math.max(pr, Cr ? Cr.responseEnd - kr : 0));
                      Lr = {
                        ...Lr,
                        timeToFirstByte: tr,
                        resourceLoadDelay: pr - tr,
                        resourceLoadDuration: sr - pr,
                        elementRenderDelay: rr.value - sr,
                        navigationEntry: br
                      }
                    }
                  }
                  return Object.assign(rr, {
                    attribution: Lr
                  })
                })(Lr))
              }), Lr)
          }((rr => {
            var Lr;
            const {
              elementRenderDelay: tr,
              resourceLoadDelay: pr,
              resourceLoadDuration: sr,
              timeToFirstByte: Kr,
              target: Cr,
              url: br,
              lcpResourceEntry: kr
            } = rr.attribution, Sr = this.buildInitialValues(rr);
            this.addIfPresent(Sr, "element_render_delay", tr), this.addIfPresent(Sr, "resource_load_delay", pr), this.addIfPresent(Sr, "resource_load_duration", sr), this.addIfPresent(Sr, np, Kr);
            const Rr = this.buildInitialContext(rr);
            this.addIfPresent(Rr, "element", Cr), (null === (Lr = this.webVitalConfig) || void 0 === Lr ? void 0 : Lr.trackAttributionSources) && (this.addIfPresent(Rr, "resource_url", br), this.addIfPresent(Rr, "resource_delivery_type", null === kr || void 0 === kr ? void 0 : kr.deliveryType), this.addIfPresent(Rr, "resource_initiator_type", null === kr || void 0 === kr ? void 0 : kr.initiatorType)), this.pushMeasurement(Sr, Rr)
          }), {
            reportAllChanges: null === (rr = this.webVitalConfig) || void 0 === rr ? void 0 : rr.reportAllChanges
          })
        }
        measureTTFB() {
          var rr;
          ! function(rr) {
            ! function(rr) {
              let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const tr = Kp(Lr);
              let pr = pp("TTFB"),
                sr = Gt(rr, pr, Yp, Lr.reportAllChanges);
              Fp((() => {
                const Kr = ot();
                if (Kr) {
                  const Cr = Kr.responseStart;
                  pr.value = Math.max(Cr - Vt(), 0), pr.entries = [Kr], sr(!0), mt((() => {
                    pr = pp("TTFB", 0, "back-forward-cache", pr.navigationId, pr.navigationInteractionId, pr.navigationURL, ht()), sr = Gt(rr, pr, Yp, Lr.reportAllChanges), sr(!0)
                  })), tr && sp(["soft-navigation"], (tr => {
                    tr.forEach((tr => {
                      tr.navigationId && (pr = pp("TTFB", 0, "soft-navigation", tr.navigationId, tr.interactionId, tr.name, tr.startTime), pr.entries = [tr], sr = Gt(rr, pr, Yp, Lr.reportAllChanges), sr(!0))
                    }))
                  }), Lr)
                }
              }))
            }((Lr => {
              rr((rr => {
                const Lr = rr.entries[0];
                let tr = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Lr
                };
                if (rr.entries.length && Lr instanceof PerformanceNavigationTiming) {
                  const pr = Lr.activationStart || 0,
                    sr = Math.max((Lr.workerStart || Lr.fetchStart || 0) - pr, 0),
                    Kr = Math.max(Lr.domainLookupStart - pr, 0),
                    Cr = Math.max(Lr.connectStart - pr, 0),
                    br = Math.max(Lr.connectEnd - pr, 0);
                  tr = {
                    waitingDuration: sr,
                    cacheDuration: Kr - sr,
                    dnsDuration: Cr - Kr,
                    connectionDuration: br - Cr,
                    requestDuration: rr.value - br,
                    navigationEntry: Lr
                  }
                }
                return Object.assign(rr, {
                  attribution: tr
                })
              })(Lr))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((rr => {
            const {
              dnsDuration: Lr,
              connectionDuration: tr,
              requestDuration: pr,
              waitingDuration: sr,
              cacheDuration: Kr
            } = rr.attribution, Cr = this.buildInitialValues(rr);
            this.addIfPresent(Cr, "dns_duration", Lr), this.addIfPresent(Cr, "connection_duration", tr), this.addIfPresent(Cr, "request_duration", pr), this.addIfPresent(Cr, "waiting_duration", sr), this.addIfPresent(Cr, "cache_duration", Kr);
            const br = this.buildInitialContext(rr);
            this.pushMeasurement(Cr, br)
          }), {
            reportAllChanges: null === (rr = this.webVitalConfig) || void 0 === rr ? void 0 : rr.reportAllChanges
          })
        }
        buildInitialValues(rr) {
          return {
            [rr.name.toLowerCase()]: rr.value,
            delta: rr.delta
          }
        }
        buildInitialContext(rr) {
          var Lr;
          const tr = null !== (Lr = rL("com.grafana.faro.lastNavigationId", Vr)) && void 0 !== Lr ? Lr : Jt;
          return {
            id: rr.id,
            rating: rr.rating,
            navigation_type: rr.navigationType,
            navigation_entry_id: tr
          }
        }
        pushMeasurement(rr, Lr) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: rr
          }, {
            context: Lr
          })
        }
        addIfPresent(rr, Lr, tr) {
          tr && (rr[Lr] = tr)
        }
        addNumberIfDefined(rr, Lr, tr) {
          void 0 !== tr && (rr[Lr] = tr)
        }
      },
      Tp = class extends Lt {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = tt
        }
        initialize() {
          this.logDebug("Initializing"), new Dp(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Jp = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function Wp() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Lr of rr)
        if ("traceparent" === Lr.name) {
          if (!Jp.test(Lr.description)) continue;
          const [, rr, tr] = Lr.description.split("-");
          if (null != rr && null != tr) return {
            traceId: rr,
            spanId: tr
          };
          break
        }
    }

    function Pp(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: tr,
        monoNow: pr
      } = Lr;
      return Math.min(tr, tr - (pr - rr))
    }

    function op(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [tr, pr] of Object.entries(Lr)) {
        const Lr = rr[tr];
        return null != Lr && (Yr(pr) ? pr.includes(Lr) : Lr === pr)
      }
      return !0
    }

    function Op(rr) {
      const {
        connectEnd: Lr,
        connectStart: tr,
        decodedBodySize: pr,
        domainLookupEnd: sr,
        domainLookupStart: Kr,
        duration: Cr,
        encodedBodySize: br,
        fetchStart: kr,
        initiatorType: Sr,
        name: Rr,
        nextHopProtocol: Nr,
        redirectEnd: yr,
        redirectStart: qr,
        renderBlockingStatus: Br,
        requestStart: ar,
        responseEnd: er,
        responseStart: Zr,
        responseStatus: vr,
        secureConnectionStart: wr,
        transferSize: xr,
        workerStart: jr
      } = rr;
      return {
        name: Rr,
        httpHost: dp(Rr),
        duration: Ip(Cr),
        tcpHandshakeTime: Ip(Lr - tr),
        dnsLookupTime: Ip(sr - Kr),
        tlsNegotiationTime: Ip(Lr - wr),
        responseStatus: Ip(vr),
        redirectTime: Ip(yr - qr),
        requestTime: Ip(Zr - ar),
        responseTime: Ip(er - Zr),
        fetchTime: Ip(er - kr),
        serviceWorkerTime: Ip(jr > 0 ? kr - jr : 0),
        decodedBodySize: Ip(pr),
        encodedBodySize: Ip(br),
        cacheHitStatus: function() {
          let rr = "fullLoad";
          0 === xr ? pr > 0 && (rr = "cache") : null != vr ? 304 === vr && (rr = "conditionalFetch") : br > 0 && xr < br && (rr = "conditionalFetch");
          return rr
        }(),
        renderBlockingStatus: Ip(Br),
        protocol: Nr,
        initiatorType: Sr,
        visibilityState: document.visibilityState,
        ttfb: Ip(Zr - ar),
        transferSize: Ip(xr)
      }
    }

    function Ap(rr) {
      const {
        activationStart: Lr,
        domComplete: tr,
        domContentLoadedEventEnd: pr,
        domContentLoadedEventStart: sr,
        domInteractive: Kr,
        fetchStart: Cr,
        loadEventEnd: br,
        loadEventStart: kr,
        responseStart: Sr,
        type: Rr
      } = rr, Nr = function() {
        var rr;
        return null != (null === (rr = performance.timing) || void 0 === rr ? void 0 : rr.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return RL(RL({}, Op(rr)), {}, {
        pageLoadTime: Ip(tr - Cr),
        documentParsingTime: Ip(Nr ? Kr - Nr : null),
        domProcessingTime: Ip(tr - Kr),
        domContentLoadHandlerTime: Ip(pr - sr),
        onLoadTime: Ip(br - kr),
        ttfb: Ip(Math.max(Sr - (null !== Lr && void 0 !== Lr ? Lr : 0), 0)),
        type: Rr
      })
    }

    function dp(rr) {
      try {
        return new URL(rr).host || Jt
      } catch (Lr) {
        return Jt
      }
    }

    function Ip(rr) {
      return null == rr ? Jt : "number" === typeof rr ? Math.round(rr > 0 ? rr : 0).toString() : rr.toString()
    }
    const Xp = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Mp(rr, Lr, tr, pr, sr, Kr, Cr) {
      try {
        var br = rr[Kr](Cr),
          kr = br.value
      } catch (rr) {
        return void tr(rr)
      }
      br.done ? Lr(kr) : Promise.resolve(kr).then(pr, sr)
    }

    function hp(rr) {
      return function() {
        var Lr = this,
          tr = arguments;
        return new Promise((function(pr, sr) {
          var Kr = rr.apply(Lr, tr);

          function Cr(rr) {
            Mp(Kr, pr, sr, Cr, br, "next", rr)
          }

          function br(rr) {
            Mp(Kr, pr, sr, Cr, br, "throw", rr)
          }
          Cr(void 0)
        }))
      }
    }
    const mp = new wt;
    var Gp = class extends Lt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = tt
      }
      initialize() {
        var rr = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Lr = !1;
        const tr = () => {
          ! function(rr) {
            if ("complete" === document.readyState) rr();
            else {
              const Lr = () => {
                "complete" === document.readyState && (rr(), document.removeEventListener("readystatechange", Lr))
              };
              document.addEventListener("readystatechange", Lr)
            }
          }(hp((function*() {
            if (Lr) return;
            const tr = rr.api.pushEvent,
              {
                faroNavigationId: pr
              } = yield function(rr) {
                let Lr;
                const tr = new Promise((rr => {
                  Lr = rr
                }));
                return new PerformanceObserver((tr => {
                  var pr;
                  const [sr] = tr.getEntries();
                  if (null == sr || Gr(sr.name)) return;
                  const Kr = sr.toJSON();
                  let Cr = Wp(null === Kr || void 0 === Kr ? void 0 : Kr.serverTiming);
                  const br = null !== (pr = rL("com.grafana.faro.lastNavigationId", Vr)) && void 0 !== pr ? pr : Jt,
                    kr = RL(RL({}, Ap(Kr)), {}, {
                      faroNavigationId: ZL(),
                      faroPreviousNavigationId: br
                    });
                  LL("com.grafana.faro.lastNavigationId", kr.faroNavigationId, Vr), rr("faro.performance.navigation", kr, void 0, {
                    spanContext: Cr,
                    timestampOverwriteMs: Pp(Kr.startTime)
                  }), Lr(kr)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), tr
              }(tr);
            Lr || null == pr || function(rr, Lr, tr, pr) {
              const sr = pr.trackResources;
              new PerformanceObserver((pr => {
                const Kr = pr.getEntries(),
                  Cr = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const br of Kr) {
                  if (Gr(br.name)) continue;
                  null === tr || void 0 === tr || tr.notify({
                    type: "resource"
                  });
                  const pr = br.toJSON();
                  let Kr = Wp(null === pr || void 0 === pr ? void 0 : pr.serverTiming);
                  (null == sr && op(pr, Xp) || sr) && Lr("faro.performance.resource", RL(RL({}, Op(pr)), {}, {
                    faroNavigationId: rr,
                    faroResourceId: ZL()
                  }), void 0, {
                    spanContext: Kr,
                    timestampOverwriteMs: Pp(pr.startTime, Cr)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(pr, tr, mp, rr.config)
          })))
        };
        this.cancelInitialization = () => {
          Lr = !0, document.removeEventListener("prerenderingchange", tr)
        }, document.prerendering ? document.addEventListener("prerenderingchange", tr, {
          once: !0
        }) : tr()
      }
      destroy() {
        var rr;
        null === (rr = this.cancelInitialization) || void 0 === rr || rr.call(this), this.cancelInitialization = void 0
      }
    };
    const Qp = "data-faro-user-action-name",
      Vp = Qp.replace(/-name$/, "-timeout"),
      zp = 1e3;

    function Up(rr) {
      return `data-${(rr.startsWith("data-")?rr.slice(5):rr).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function rs(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IL;
      if (void 0 === rr) return Lr;
      let pr = NaN;
      try {
        pr = "string" === typeof rr && "" === rr.trim() ? NaN : Number(rr)
      } catch (sr) {}
      return !Number.isFinite(pr) || pr <= 0 ? (tr(`initialActivityTimeout must be a finite number greater than zero; using ${Lr} ms`), Lr) : pr > 1e3 ? (tr(`initialActivityTimeout cannot exceed ${zp} ms; clamping to the maximum`), zp) : pr
    }

    function Ls(rr, Lr, tr) {
      return void 0 !== rr && window.clearTimeout(rr), window.setTimeout((() => {
        Lr()
      }), tr)
    }

    function ts(rr) {
      return rr.type === vt
    }
    let ps, ss;

    function Ks() {
      return ps || (ps = new wt), ss || (ss = new MutationObserver(((rr, Lr) => {
        ps.notify({
          type: "dom-mutation"
        })
      })), ss.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), ps
    }
    const Cs = "fetch",
      bs = "xhr";
    let ks, Ss, Rs, Ns, ys = !1;

    function qs() {
      if (ks) return ks;

      function rr(rr) {
        ks.notify({
          type: Zt,
          request: rr
        })
      }

      function Lr(rr) {
        ks.notify({
          type: vt,
          request: rr
        })
      }
      return ks = new wt, ys || (! function(rr) {
        let {
          onRequestEnd: Lr,
          onRequestStart: tr
        } = rr;
        Rs || (Rs = window.fetch);
        window.fetch = function() {
          var rr, pr;
          const sr = null !== (rr = Qr(arguments[0])) && void 0 !== rr ? rr : "",
            Kr = Gr(sr),
            Cr = (null !== (pr = arguments[1]) && void 0 !== pr ? pr : {}).method,
            br = ZL();
          return Kr || tr({
            url: sr,
            method: Cr,
            requestId: br,
            apiType: Cs
          }), Rs.apply(this, arguments).then((rr => (Kr || Lr({
            url: sr,
            method: Cr,
            requestId: br,
            apiType: Cs
          }), rr))).catch((rr => {
            throw Kr || Lr({
              url: sr,
              method: Cr,
              requestId: br,
              apiType: Cs
            }), rr
          }))
        }
      }({
        onRequestStart: rr,
        onRequestEnd: Lr
      }), function(rr) {
        let {
          onRequestStart: Lr,
          onRequestEnd: tr
        } = rr;
        Ss || (Ss = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const rr = arguments[1],
            pr = Gr(rr),
            sr = arguments[0],
            Kr = ZL();
          this.addEventListener("loadstart", (function() {
            pr || Lr({
              url: rr,
              method: sr,
              requestId: Kr,
              apiType: bs
            })
          })), this.addEventListener("load", (function() {
            pr || tr({
              url: rr,
              method: sr,
              requestId: Kr,
              apiType: bs
            })
          })), this.addEventListener("error", (function() {
            pr || tr({
              url: rr,
              method: sr,
              requestId: Kr,
              apiType: bs
            })
          })), this.addEventListener("abort", (function() {
            pr || tr({
              url: rr,
              method: sr,
              requestId: Kr,
              apiType: bs
            })
          })), Ss.apply(this, arguments)
        }
      }({
        onRequestStart: rr,
        onRequestEnd: Lr
      }), ys = !0), ks
    }
    let Bs, as = !1;
    let es = function(rr) {
      return rr[rr.Started = 0] = "Started", rr[rr.Halted = 1] = "Halted", rr[rr.Cancelled = 2] = "Cancelled", rr[rr.Ended = 3] = "Ended", rr
    }({});
    var Zs = class {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = rr, this.logDebug = Lr, this.initialActivityTimeout = tr, this.http = qs(), this.dom = Ks(), this.perf = (Ns || (Ns = new wt), as || (Bs = mp.subscribe((rr => {
          "resource" === rr.type && Ns.notify({
            type: "resource-entry"
          })
        })), as = !0), Ns), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new wt).merge(this.http, this.dom, this.perf).takeWhile((() => [es.Started, es.Halted].includes(this.userAction.getState()))).filter((rr => !!(this.userAction.getState() !== es.Halted || ts(rr) && this.runningRequests.has(rr.request.requestId)))).subscribe((rr => {
          (function(rr) {
            return rr.type === Zt
          })(rr) && this.runningRequests.set(rr.request.requestId, rr.request), ts(rr) && this.runningRequests.delete(rr.request.requestId), ts(rr) ? this.userAction.getState() === es.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((rr => [es.Ended, es.Cancelled].includes(rr))).first().subscribe((() => this.cleanup())), this.startupTid = Ls(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === es.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === es.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = Ls(this.haltTid, (() => {
          this.userAction.getState() === es.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var rr, Lr;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (rr = this.allMonitorsSub) || void 0 === rr || rr.unsubscribe(), null === (Lr = this.stateSub) || void 0 === Lr || Lr.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(rr) {
        void 0 !== rr && window.clearTimeout(rr)
      }
    };

    function vs(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IL;
      var tr;
      const {
        api: pr,
        config: sr,
        internalLogger: Kr
      } = rr, Cr = rs(null === (tr = sr.userActionsInstrumentation) || void 0 === tr ? void 0 : tr.initialActivityTimeout, 100, Lr);
      return {
        processUserEvent: function(rr) {
          var Lr, tr;
          const Kr = null !== (Lr = null === (tr = sr.userActionsInstrumentation) || void 0 === tr ? void 0 : tr.dataAttributeName) && void 0 !== Lr ? Lr : Qp,
            Cr = rr.target;
          if (!(Cr instanceof Element)) return;
          const br = function(rr, Lr) {
              let tr = rr;
              for (; tr;) {
                if (tr.hasAttribute(Lr)) return tr;
                tr = tr.parentElement
              }
              return null
            }(Cr, Up(Kr)),
            kr = function(rr, Lr) {
              if (!rr) return;
              const tr = function(rr) {
                  return Up(rr).slice(5).replace(/-(.)/g, ((rr, Lr) => Lr.toUpperCase()))
                }(Lr),
                pr = rr.dataset;
              for (const sr in pr)
                if (sr === tr) return pr[sr]
            }(br, Kr);
          if (!br || !kr) return;
          const Sr = function(rr, Lr) {
            const tr = rr.getAttribute(function(rr) {
              const Lr = Up(rr);
              return Lr.endsWith("-name") ? `${Lr.slice(0,-5)}-timeout` : `${Lr}-timeout`
            }(Lr));
            return null === tr ? void 0 : Number(tr)
          }(br, Kr);
          pr.startUserAction(kr, {}, {
            triggerName: rr.type,
            initialActivityTimeout: Sr
          })
        },
        processUserActionStarted: function(rr, tr) {
          const pr = rr,
            sr = rs(tr, Cr, Lr);
          new Zs(pr, Kr.debug, sr).attach()
        }
      }
    }
    const ws = "user_action_start",
      xs = {
        Normal: "normal",
        Critical: "critical"
      };
    var gs = class {
        constructor() {
          this.buffer = []
        }
        addItem(rr) {
          this.buffer.push(rr)
        }
        flushBuffer(rr) {
          if (Er(rr))
            for (const Lr of this.buffer) rr(Lr);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      cs = class extends wt {
        constructor(rr) {
          let {
            name: Lr,
            parentId: tr,
            trigger: pr,
            transports: sr,
            attributes: Kr,
            trackUserActionsExcludeItem: Cr,
            importance: br = xs.Normal,
            pushEvent: kr
          } = rr;
          super(), this.name = Lr, this.attributes = Kr, this.id = ZL(), this.trigger = pr, this.parentId = null !== tr && void 0 !== tr ? tr : this.id, this.trackUserActionsExcludeItem = Cr, this.importance = br, this._pushEvent = kr, this._itemBuffer = new gs, this._transports = sr, this._state = 0, this._start()
        }
        addItem(rr) {
          return 0 === this._state && (this._itemBuffer.addItem(rr), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = yL(), this._startTimeMono = qL())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((rr => {
            this._transports.execute(rr)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const rr = yL(),
            Lr = qL() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((rr => {
            if (function(rr, Lr) {
                return (null === Lr || void 0 === Lr ? void 0 : Lr(rr)) || "measurement" === rr.type && "web-vitals" === rr.payload.type
              }(rr, this.trackUserActionsExcludeItem)) return void this._transports.execute(rr);
            const Lr = zL(zL({}, rr), {}, {
              payload: zL(zL({}, rr.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Lr)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", zL({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: rr.toString(),
            userActionDuration: Lr.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, JL(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: rr => (rr.action = {
              id: this.id,
              name: this.name
            }, rr)
          })
        }
        getState() {
          return this._state
        }
      };
    const ls = new wt;

    function fs(rr, Lr) {
      return !!rr && (0 === (null === rr || void 0 === rr ? void 0 : rr.getState()) && (rr.addItem(Lr), !0))
    }
    var us = class extends Lt {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = tt
        }
        initialize() {
          const {
            processUserEvent: rr,
            processUserActionStarted: Lr
          } = vs(ar, (rr => this.logWarn(rr)));
          this._processUserEvent = rr, this._processKeydown = Lr => {
            [" ", "Enter"].includes(Lr.key) && rr(Lr)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = ls.subscribe((rr => {
            let {
              type: tr,
              userAction: pr,
              initialActivityTimeout: sr
            } = rr;
            "user_action_start" === tr && Lr(pr, sr)
          }))
        }
        destroy() {
          var rr;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (rr = this._userActionSub) || void 0 === rr || rr.unsubscribe()
        }
      },
      Hs = class extends Lt {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = tt, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(rr) {
          const Lr = {
            blockedURI: rr.blockedURI,
            columnNumber: rr.columnNumber,
            disposition: rr.disposition,
            documentURI: rr.documentURI,
            effectiveDirective: rr.effectiveDirective,
            lineNumber: rr.lineNumber,
            originalPolicy: rr.originalPolicy,
            referrer: rr.referrer,
            sample: rr.sample,
            sourceFile: rr.sourceFile,
            statusCode: rr.statusCode,
            violatedDirective: rr.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", JL(Lr))
        }
      };
    var Es = class extends wt {
      constructor(rr, Lr) {
        var tr, pr, sr, Kr;
        super(), this._tracking = !1, this.eventsObservable = rr, this._options = {
          inactivityMs: null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.inactivityMs) && void 0 !== tr ? tr : 100,
          drainTimeoutMs: null !== (pr = null === Lr || void 0 === Lr ? void 0 : Lr.drainTimeoutMs) && void 0 !== pr ? pr : 1e4,
          isOperationStart: null !== (sr = null === Lr || void 0 === Lr ? void 0 : Lr.isOperationStart) && void 0 !== sr ? sr : () => {},
          isOperationEnd: null !== (Kr = null === Lr || void 0 === Lr ? void 0 : Lr.isOperationEnd) && void 0 !== Kr ? Kr : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((rr => {
          var Lr;
          this._lastEventTime = qL(), null === (Lr = this._currentEvents) || void 0 === Lr || Lr.push(rr);
          const tr = this._options.isOperationStart(rr);
          var pr;
          tr && (null === (pr = this._activeOperations) || void 0 === pr || pr.set(tr, !0));
          const sr = this._options.isOperationEnd(rr);
          var Kr;
          sr && (null === (Kr = this._activeOperations) || void 0 === Kr || Kr.delete(sr));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = qL(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let rr;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), rr = this.hasActiveOperations() ? qL() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: rr
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Ys(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Ys(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(rr) {
        rr && clearTimeout(rr)
      }
    };

    function Ys(rr, Lr, tr) {
      return rr && clearTimeout(rr), rr = setTimeout((() => {
        Lr()
      }), tr)
    }
    let Fs;
    const is = new Set,
      ns = new Map;
    let Ds, Ts, Ws, Ps, os, Os, As, ds, Is = !1;
    var Xs = class extends Lt {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = tt
      }
      initialize() {
        const rr = qs(),
          Lr = Ks(),
          tr = function() {
            function rr(rr, Lr) {
              const tr = null !== Lr && void 0 !== Lr ? Lr : location.href;
              tr !== Ts && (Ds.notify({
                type: "url-change",
                from: Ts,
                to: tr,
                trigger: rr
              }), Ts = tr)
            }
            if (Ds || (Ds = new wt, Ts = location.href), !Is)
              if ("navigation" in window && "NavigateEvent" in window) {
                As = Lr => {
                  try {
                    const tr = null === Lr || void 0 === Lr ? void 0 : Lr.destination;
                    (null === tr || void 0 === tr ? void 0 : tr.sameDocument) && "string" === typeof tr.url && rr("navigate", tr.url)
                  } catch (tr) {}
                }, window.navigation.addEventListener("navigate", As);
                const Lr = window.NavigateEvent;
                Lr && Lr.prototype && "function" === typeof Lr.prototype.intercept && (ds || (ds = Lr.prototype.intercept), Lr.prototype.intercept = function(Lr) {
                  try {
                    const Lr = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      tr = null === this || void 0 === this ? void 0 : this.destination;
                    Lr && tr && !1 === tr.sameDocument && "string" === typeof tr.url && rr("navigate-intercept", tr.url)
                  } catch (tr) {}
                  return ds.call(this, Lr)
                }), Is = !0
              } else Ws || (Ws = window.history.pushState), window.history.pushState = function() {
                for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
                const sr = Ws.apply(window.history, tr);
                return rr("pushState"), sr
              }, Ps || (Ps = window.history.replaceState), window.history.replaceState = function() {
                for (var Lr = arguments.length, tr = new Array(Lr), pr = 0; pr < Lr; pr++) tr[pr] = arguments[pr];
                const sr = Ps.apply(window.history, tr);
                return rr("replaceState"), sr
              }, os = () => rr("popstate"), Os = () => rr("hashchange"), window.addEventListener("popstate", os), window.addEventListener("hashchange", Os), Is = !0;
            return Ds
          }(),
          pr = (sr = ["pointerdown", "keydown"], Fs || (Fs = new wt), sr.forEach((rr => {
            if (!is.has(rr)) {
              const Lr = () => {
                Fs.notify({
                  type: "interaction",
                  name: rr
                })
              };
              window.addEventListener(rr, Lr), is.add(rr), ns.set(rr, Lr)
            }
          })), Fs);
        var sr;
        const Kr = new Es((new wt).merge(rr, Lr, tr), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: rr => function(rr) {
            return rr.type === Zt
          }(rr) ? rr.request.requestId : void 0,
          isOperationEnd: rr => function(rr) {
            return rr.type === vt
          }(rr) ? rr.request.requestId : void 0
        });
        Kr.filter((rr => "tracking-ended" === rr.message)).subscribe((rr => {
          var Lr, tr;
          if ((null === (Lr = rr.events) || void 0 === Lr ? void 0 : Lr.some((rr => "url-change" === rr.type))) && (null === (tr = rr.events) || void 0 === tr ? void 0 : tr.some((rr => "dom-mutation" === rr.type)))) {
            var pr;
            const Lr = null === (pr = rr.events) || void 0 === pr ? void 0 : pr.find((rr => "url-change" === rr.type));
            ar.api.pushEvent("faro.navigation", {
              fromUrl: null === Lr || void 0 === Lr ? void 0 : Lr.from,
              toUrl: null === Lr || void 0 === Lr ? void 0 : Lr.to,
              sameDocument: String(!0),
              duration: rr.duration
            })
          }
        })), pr.subscribe((() => {
          Kr.startTracking()
        }))
      }
    };

    function Ms() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Lr = [new us, new Tt, new Tp, new pt, new Wt, new Xs];
      return !1 !== rr.enablePerformanceInstrumentation && Lr.unshift(new Gp), !1 !== rr.enableContentSecurityPolicyInstrumentation && Lr.push(new Hs), !1 !== rr.captureConsole && Lr.push(new nt), Lr
    }
    var hs = tr(7966);
    let ms, Gs;

    function Qs() {
      const rr = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return ms === rr && Gs || (Gs = new hs.UAParser(rr).getResult(), ms = rr), Gs
    }
    const Vs = () => {
        const {
          browser: rr,
          os: Lr,
          ua: tr
        } = Qs(), {
          name: pr,
          version: sr
        } = rr, {
          name: Kr,
          version: Cr
        } = Lr, br = navigator.language, kr = tr.includes("Mobi"), Sr = function() {
          if (!pr || !sr) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== pr && void 0 !== pr ? pr : Jt,
            version: null !== sr && void 0 !== sr ? sr : Jt,
            os: `${null!==Kr&&void 0!==Kr?Kr:Jt} ${null!==Cr&&void 0!==Cr?Cr:Jt}`,
            userAgent: null !== tr && void 0 !== tr ? tr : Jt,
            language: null !== br && void 0 !== br ? br : Jt,
            mobile: kr,
            brands: null !== Sr && void 0 !== Sr ? Sr : Jt,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      zs = () => {
        const {
          name: rr,
          version: Lr
        } = Qs().os;
        if (!rr && !Lr) return {};
        const tr = {};
        return rr && (tr.name = rr), Lr && (tr.version = Lr), {
          os: tr
        }
      };

    function Us(rr) {
      var Lr, tr, pr;
      return {
        id: null !== (Lr = null === (tr = ar.config) || void 0 === tr || null === (tr = tr.sessionTracking) || void 0 === tr || null === (pr = tr.generateSessionId) || void 0 === pr ? void 0 : pr.call(tr)) && void 0 !== Lr ? Lr : ZL(),
        attributes: rr
      }
    }
    const rK = () => ({
      sdk: {
        name: "faro-web",
        version: tt
      }
    });
    var LK = class extends rt {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let tK = function(rr) {
      return rr.EXCEPTION = "exception", rr.LOG = "log", rr.MEASUREMENT = "measurement", rr.TRACE = "trace", rr.EVENT = "event", rr
    }({});
    const pK = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function sK(rr, Lr) {
      var tr, pr;
      if (void 0 === Lr) return rr;
      if (void 0 === rr) return {
        resourceSpans: Lr
      };
      const sr = null === (tr = rr.resourceSpans) || void 0 === tr ? void 0 : tr[0];
      if (void 0 === sr) return rr;
      const Kr = (null === sr || void 0 === sr ? void 0 : sr.scopeSpans) || [],
        Cr = (null === Lr || void 0 === Lr || null === (pr = Lr[0]) || void 0 === pr ? void 0 : pr.scopeSpans) || [];
      return zL(zL({}, rr), {}, {
        resourceSpans: [zL(zL({}, sr), {}, {
          scopeSpans: [...Kr, ...Cr]
        })]
      })
    }

    function KK(rr) {
      let Lr = {
        meta: {}
      };
      return void 0 !== rr[0] && (Lr.meta = rr[0].meta), rr.forEach((rr => {
        switch (rr.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const tr = pK[rr.type],
              pr = Lr[tr];
            Lr = zL(zL({}, Lr), {}, {
              [tr]: void 0 === pr ? [rr.payload] : [...pr, rr.payload]
            });
            break
          }
          case "trace":
            Lr = zL(zL({}, Lr), {}, {
              traces: sK(Lr.traces, rr.payload.resourceSpans)
            })
        }
      })), Lr
    }
    var CK = class extends LK {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = rr, this.name = "@grafana/faro-web-sdk:transport-console", this.version = tt
      }
      send(rr) {
        var Lr;
        return this.unpatchedConsole[null !== (Lr = this.options.level) && void 0 !== Lr ? Lr : xt.DEBUG]("New event", KK([rr]))
      }
    };
    const bK = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      kK = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      SK = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      RK = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      NK = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      yK = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function qK(rr) {
      let {
        weekday: Lr,
        day: tr,
        month: pr,
        year: sr,
        hour: Kr,
        minute: Cr,
        second: br
      } = rr;
      if (sr < 1900 || tr < 1 || Kr > 23 || Cr > 59 || br > 60) return;
      const kr = 60 === br,
        Sr = new Date(0);
      return Sr.setUTCFullYear(sr, pr, tr), Sr.setUTCHours(Kr, Cr, kr ? 59 : br, 0), Sr.getUTCDay() === Lr && Sr.getUTCDate() === tr && Sr.getUTCMonth() === pr && Sr.getUTCFullYear() === sr && Sr.getUTCHours() === Kr && Sr.getUTCMinutes() === Cr && Sr.getUTCSeconds() === (kr ? 59 : br) ? Sr.getTime() + (kr ? 1e3 : 0) : void 0
    }
    var BK = class {
      constructor(rr) {
        this.options = rr, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var rr = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Lr = this.sequence++;
        let tr = !1;
        return {
          deliver: function() {
            var tr = hp((function*(tr) {
              const pr = rr.options.getNow();
              let sr, Kr = 0;
              for (;;) {
                var Cr, br, kr;
                const Sr = rr.options.retry.maxAttempts - Kr,
                  Rr = yield rr.runAttempt((() => tr(Sr, rr.unloading)), Kr > 0);
                if (Kr += Rr.attemptsMade, "success" === Rr.kind) return {
                  kind: "success",
                  attempts: Kr,
                  elapsedTimeMs: rr.options.getNow() - pr
                };
                if (sr = Rr.failure, "terminal" === Rr.kind || rr.unloading) return {
                  kind: "terminal",
                  attempts: Kr,
                  elapsedTimeMs: rr.options.getNow() - pr,
                  failure: sr
                };
                if (Kr >= rr.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Kr,
                  elapsedTimeMs: rr.options.getNow() - pr,
                  failure: sr,
                  reason: "retries-exhausted"
                };
                if (null != Rr.retryAfterMs && Rr.retryAfterMs > rr.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Kr,
                  elapsedTimeMs: rr.options.getNow() - pr,
                  failure: sr,
                  reason: "retry-after-too-long"
                };
                const Nr = Math.min(null !== (Cr = Rr.retryAfterMs) && void 0 !== Cr ? Cr : rr.options.retry.initialBackoffMs * Math.pow(rr.options.retry.backoffMultiplier, Kr - 1), rr.options.retry.maxBackoffMs);
                if (null === (br = (kr = rr.options).onRetry) || void 0 === br || br.call(kr, Nr, Kr + 1), yield rr.waitForTurn(Lr, Nr)) {
                  const Lr = rr.options.retry.maxAttempts - Kr,
                    sr = yield rr.runAttempt((() => tr(Lr, !0)));
                  return Kr += sr.attemptsMade, {
                    kind: "success" === sr.kind ? "success" : "terminal",
                    attempts: Kr,
                    elapsedTimeMs: rr.options.getNow() - pr,
                    failure: "success" === sr.kind ? void 0 : sr.failure
                  }
                }
              }
            }));
            return function(rr) {
              return tr.apply(this, arguments)
            }
          }(),
          release: () => {
            tr || (tr = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const rr = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Lr of rr) Lr.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((tr, pr) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Lr = () => {
                this.inProgress--, this.runNextAttempt()
              };
              rr().then((rr => {
                Lr(), tr(rr)
              }), (rr => {
                Lr(), pr(rr)
              }))
            },
            isRedelivery: Lr
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const rr = this.options.getNow(),
            Lr = this.attemptQueue.findIndex((Lr => {
              let {
                isRedelivery: tr
              } = Lr;
              return this.unloading || !tr || rr >= this.nextSendAt
            }));
          if (Lr < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - rr)));
          const [tr] = this.attemptQueue.splice(Lr, 1);
          tr.isRedelivery && !this.unloading && (this.nextSendAt = rr + 1), tr.run()
        }
      }
      waitForTurn(rr, Lr) {
        const tr = Math.min(Lr * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Lr => {
          this.waiting.push({
            sequence: rr,
            readyAt: this.options.getNow() + tr,
            resolve: Lr
          }), this.waiting.sort(((rr, Lr) => rr.readyAt === Lr.readyAt ? rr.sequence - Lr.sequence : rr.readyAt - Lr.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const rr = this.waiting[0],
          Lr = rr.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Lr = this.waiting.indexOf(rr);
          Lr >= 0 && this.waiting.splice(Lr, 1), rr.resolve(!1), this.scheduleNext()
        }), Math.max(0, Lr - this.options.getNow()))
      }
    };

    function aK(rr, Lr) {
      if (null == rr) return {};
      var tr, pr, sr = function(rr, Lr) {
        if (null == rr) return {};
        var tr = {};
        for (var pr in rr)
          if ({}.hasOwnProperty.call(rr, pr)) {
            if (Lr.includes(pr)) continue;
            tr[pr] = rr[pr]
          } return tr
      }(rr, Lr);
      if (Object.getOwnPropertySymbols) {
        var Kr = Object.getOwnPropertySymbols(rr);
        for (pr = 0; pr < Kr.length; pr++) tr = Kr[pr], Lr.includes(tr) || {}.propertyIsEnumerable.call(rr, tr) && (sr[tr] = rr[tr])
      }
      return sr
    }

    function eK(rr) {
      const {
        size: Lr,
        concurrency: tr
      } = rr, pr = [];
      let sr = 0;
      const Kr = () => {
        if (sr < tr && pr.length) {
          const {
            producer: rr,
            resolve: Lr,
            reject: tr
          } = pr.shift();
          sr++, rr().then((rr => {
            sr--, Kr(), Lr(rr)
          }), (rr => {
            sr--, Kr(), tr(rr)
          }))
        }
      };
      return {
        add: rr => {
          if (pr.length + sr >= Lr) throw new Error("Task buffer full");
          return new Promise(((Lr, tr) => {
            pr.push({
              producer: rr,
              resolve: Lr,
              reject: tr
            }), Kr()
          }))
        }
      }
    }
    const ZK = ["headers"],
      vK = ["keepalive", "signal"],
      wK = new Set([408, 425, 429, 500, 502, 503, 504]),
      xK = new Set([429, 503]);
    let jK = 0,
      gK = 0;
    var cK = class extends Error {};
    var lK = class extends LK {
      constructor(rr) {
        var Lr, tr, pr, sr, Kr, Cr, br, kr, Sr, Rr, Nr, yr, qr, Br, ar, er, Zr;
        super(), this.options = rr, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = tt, this.pendingCustomSends = 0, this.getNow = null !== (Lr = rr.getNow) && void 0 !== Lr ? Lr : Date.now, this.requestTimeoutMs = null !== (tr = rr.requestTimeoutMs) && void 0 !== tr ? tr : 1e4, this.compressionEnabled = null !== (pr = rr.requestCompression) && void 0 !== pr && pr && "undefined" !== typeof CompressionStream, rr.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new BK({
          bufferSize: null !== (sr = rr.bufferSize) && void 0 !== sr ? sr : 30,
          concurrency: null !== (Kr = rr.concurrency) && void 0 !== Kr ? Kr : 5,
          retry: {
            maxAttempts: null !== (Cr = null === (br = rr.retry) || void 0 === br ? void 0 : br.maxAttempts) && void 0 !== Cr ? Cr : 3,
            initialBackoffMs: null !== (kr = null !== (Sr = null === (Rr = rr.retry) || void 0 === Rr ? void 0 : Rr.initialBackoffMs) && void 0 !== Sr ? Sr : rr.defaultRateLimitBackoffMs) && void 0 !== kr ? kr : 1e3,
            maxBackoffMs: null !== (Nr = null === (yr = rr.retry) || void 0 === yr ? void 0 : yr.maxBackoffMs) && void 0 !== Nr ? Nr : 3e4,
            backoffMultiplier: null !== (qr = null === (Br = rr.retry) || void 0 === Br ? void 0 : Br.backoffMultiplier) && void 0 !== qr ? qr : 2
          },
          getNow: this.getNow,
          getRandom: null !== (ar = rr.getRandom) && void 0 !== ar ? ar : Math.random,
          onRetry: (rr, Lr) => {
            this.logDebug(`Retrying failed request after ${rr}ms. Attempt ${Lr}.`)
          }
        }), this.customPromiseBuffer = eK({
          size: null !== (er = rr.bufferSize) && void 0 !== er ? er : 30,
          concurrency: null !== (Zr = rr.concurrency) && void 0 !== Zr ? Zr : 5
        }), this.defaultPromiseBuffer = {
          add: rr => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(rr);
            const Lr = this.deliveryQueue.reserve();
            if (!Lr) throw new Error("Task buffer full");
            return this.runBufferedTask(Lr, rr)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (rr => {
          rr.persisted && this.deliveryQueue.resume()
        })))
      }
      send(rr) {
        var Lr = this;
        return hp((function*() {
          const tr = Lr.promiseBuffer;
          if (tr !== Lr.defaultPromiseBuffer || tr.add !== Lr.defaultBufferAdd) {
            Lr.pendingCustomSends++;
            try {
              yield tr.add((() => Lr.deliver(rr)))
            } catch (pr) {
              Lr.logError("Permanent delivery failure", {
                error: pr,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Lr.pendingCustomSends--
            }
          } else yield Lr.deliver(rr)
        }))()
      }
      runBufferedTask(rr, Lr) {
        return hp((function*() {
          let tr;
          try {
            return yield rr.deliver(hp((function*() {
              return tr = yield Lr(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), tr
          } finally {
            rr.release()
          }
        }))()
      }
      deliver(rr) {
        var Lr = this;
        return hp((function*() {
          const tr = Lr.deliveryQueue.reserve();
          if (tr) try {
            const pr = yield Lr.prepareRequest(rr), sr = yield tr.deliver(((rr, tr) => Lr.performAttempt(pr, rr, tr)));
            "terminal" === sr.kind && Lr.logError("retries-exhausted" === sr.reason ? "Delivery retries exhausted" : "Permanent delivery failure", RL(RL({}, sr.failure), {}, {
              reason: sr.reason,
              attempts: sr.attempts,
              elapsedTimeMs: sr.elapsedTimeMs
            }))
          } catch (pr) {
            Lr.logError("Permanent delivery failure", {
              error: pr,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            tr.release()
          } else Lr.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var rr;
        return [this.options.url].concat(null !== (rr = this.config.ignoreUrls) && void 0 !== rr ? rr : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(rr) {
        var Lr = this;
        return hp((function*() {
          var tr, pr;
          const sr = KK(rr),
            Kr = null === (tr = sr.meta.session) || void 0 === tr ? void 0 : tr.id,
            Cr = JSON.stringify(sr),
            br = null !== (pr = Lr.options.requestOptions) && void 0 !== pr ? pr : {},
            {
              headers: kr = {}
            } = br,
            Sr = aK(br, ZK),
            {
              keepalive: Rr,
              signal: Nr
            } = Sr,
            yr = aK(Sr, vK),
            qr = {};
          for (const [rr, Lr] of Object.entries(kr)) qr[rr] = "function" === typeof Lr ? yield Lr(): Lr;
          let Br = Cr,
            ar = function(rr) {
              return "undefined" === typeof TextEncoder ? rr.length : (new TextEncoder).encode(rr).byteLength
            }(Cr);
          const er = {};
          return Lr.compressionEnabled && (Br = yield Lr.compress(Cr), ar = Br.size, er["Content-Encoding"] = "gzip"), {
            bodySize: ar,
            sessionId: Kr,
            requestInit: RL({
              method: "POST",
              headers: RL(RL(RL(RL(RL({
                "Content-Type": "application/json"
              }, er), qr), Lr.options.apiKey ? {
                "x-api-key": Lr.options.apiKey
              } : {}), Kr ? {
                "x-faro-session-id": Kr
              } : {}), {}, {
                "Idempotency-Key": ZL(20)
              }),
              body: Br
            }, yr)
          }
        }))()
      }
      performAttempt(rr, Lr, tr) {
        var pr = this;
        return hp((function*() {
          var sr;
          const Kr = null === (sr = pr.options.requestOptions) || void 0 === sr ? void 0 : sr.signal;
          if (null === Kr || void 0 === Kr ? void 0 : Kr.aborted) return {
            kind: "terminal",
            failure: {
              error: Kr.reason
            },
            attemptsMade: 0
          };
          let Cr = 0;
          try {
            var br;
            const sr = yield pr.fetchWithKeepaliveFallback(rr.requestInit, rr.bodySize, !!tr || (null === (br = pr.options.requestOptions) || void 0 === br ? void 0 : br.keepalive), Lr, (() => Cr++));
            if (pr.handleResponse(sr, rr.sessionId), sr.status >= 200 && sr.status < 300) return {
              kind: "success",
              attemptsMade: Cr
            };
            const Kr = {
              status: sr.status
            };
            return !wK.has(sr.status) || tr ? {
              kind: "terminal",
              failure: Kr,
              attemptsMade: Cr
            } : {
              kind: "retry",
              failure: Kr,
              attemptsMade: Cr,
              retryAfterMs: xK.has(sr.status) ? pr.getRetryAfterDelayMs(sr) : void 0
            }
          } catch (kr) {
            const rr = {
              error: kr
            };
            return (null === Kr || void 0 === Kr ? void 0 : Kr.aborted) || !pr.isFetchNetworkError(kr) || tr ? {
              kind: "terminal",
              failure: rr,
              attemptsMade: Cr
            } : {
              kind: "retry",
              failure: rr,
              attemptsMade: Cr
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(rr, Lr, tr, pr, sr) {
        var Kr = this;
        return hp((function*() {
          const Cr = Kr.getNow(),
            br = Kr.reserveKeepalive(Lr, tr);
          try {
            return yield Kr.fetchWithTimeout(RL(RL({}, rr), {}, {
              keepalive: br.keepalive
            }), Kr.requestTimeoutMs, sr)
          } catch (Sr) {
            var kr;
            if (br.keepalive && pr > 1 && Kr.isFetchNetworkError(Sr) && !(Sr instanceof cK) && !(null === (kr = Kr.options.requestOptions) || void 0 === kr || null === (kr = kr.signal) || void 0 === kr ? void 0 : kr.aborted)) {
              Kr.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Lr = Kr.requestTimeoutMs - (Kr.getNow() - Cr);
              return Kr.fetchWithTimeout(RL(RL({}, rr), {}, {
                keepalive: !1
              }), Lr, sr)
            }
            throw Sr
          } finally {
            br.release()
          }
        }))()
      }
      fetchWithTimeout(rr, Lr, tr) {
        var pr = this;
        return hp((function*() {
          var sr;
          const Kr = null === (sr = pr.options.requestOptions) || void 0 === sr ? void 0 : sr.signal;
          if (pr.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return tr(), fetch(pr.options.url, RL(RL({}, rr), {}, {
            signal: Kr
          }));
          if (Lr <= 0) throw new cK("Request timed out");
          const Cr = new AbortController,
            br = () => Cr.abort(null === Kr || void 0 === Kr ? void 0 : Kr.reason);
          null === Kr || void 0 === Kr || Kr.addEventListener("abort", br, {
            once: !0
          });
          let kr = !1;
          const Sr = setTimeout((() => {
            kr = !0, Cr.abort()
          }), Lr);
          try {
            return tr(), yield fetch(pr.options.url, RL(RL({}, rr), {}, {
              signal: Cr.signal
            }))
          } catch (Rr) {
            if (kr && !(null === Kr || void 0 === Kr ? void 0 : Kr.aborted)) throw new cK("Request timed out");
            throw Rr
          } finally {
            clearTimeout(Sr), null === Kr || void 0 === Kr || Kr.removeEventListener("abort", br)
          }
        }))()
      }
      getRetryAfterDelayMs(rr) {
        const Lr = rr.headers.get("Retry-After");
        if (!Lr) return;
        if (/^\d+$/.test(Lr)) {
          const rr = 1e3 * Number(Lr);
          return Number.isFinite(rr) ? rr : Number.POSITIVE_INFINITY
        }
        const tr = this.getNow(),
          pr = function(rr, Lr) {
            const tr = bK.exec(rr);
            if (tr) {
              const [, rr, Lr, pr, sr, Kr, Cr, br] = tr;
              return qK({
                weekday: RK.indexOf(rr),
                day: Number(Lr),
                month: yK.indexOf(pr),
                year: Number(sr),
                hour: Number(Kr),
                minute: Number(Cr),
                second: Number(br)
              })
            }
            const pr = kK.exec(rr);
            if (pr) {
              const [, rr, tr, Cr, br, kr, Sr, Rr] = pr, Nr = new Date(Lr);
              if (Number.isNaN(Nr.getTime())) return;
              const yr = Nr.getUTCFullYear();
              let qr = 100 * Math.floor(yr / 100) + Number(br);
              qr < yr && (qr += 100);
              const Br = yK.indexOf(Cr),
                ar = {
                  month: Br,
                  day: Number(tr),
                  hour: Number(kr),
                  minute: Number(Sr),
                  second: Number(Rr),
                  millisecond: 0
                },
                er = {
                  month: Nr.getUTCMonth(),
                  day: Nr.getUTCDate(),
                  hour: Nr.getUTCHours(),
                  minute: Nr.getUTCMinutes(),
                  second: Nr.getUTCSeconds(),
                  millisecond: Nr.getUTCMilliseconds()
                };
              return (qr > yr + 50 || qr === yr + 50 && (Kr = er, ((sr = ar).month - Kr.month || sr.day - Kr.day || sr.hour - Kr.hour || sr.minute - Kr.minute || sr.second - Kr.second || sr.millisecond - Kr.millisecond) > 0)) && (qr -= 100), qK({
                weekday: NK.indexOf(rr),
                day: Number(tr),
                month: Br,
                year: qr,
                hour: Number(kr),
                minute: Number(Sr),
                second: Number(Rr)
              })
            }
            var sr, Kr;
            const Cr = SK.exec(rr);
            if (!Cr) return;
            const [, br, kr, Sr, Rr, Nr, yr, qr, Br] = Cr;
            return qK({
              weekday: RK.indexOf(br),
              day: Number(null !== Sr && void 0 !== Sr ? Sr : Rr),
              month: yK.indexOf(kr),
              year: Number(Br),
              hour: Number(Nr),
              minute: Number(yr),
              second: Number(qr)
            })
          }(Lr, tr);
        return null == pr ? void 0 : Math.max(0, pr - tr)
      }
      reserveKeepalive(rr, Lr) {
        if (!1 === Lr || rr > 6e4 || jK + rr > 6e4 || gK >= 9) return {
          keepalive: !1,
          release: IL
        };
        jK += rr, gK++;
        let tr = !1;
        return {
          keepalive: !0,
          release: () => {
            tr || (tr = !0, jK -= rr, gK--)
          }
        }
      }
      handleResponse(rr, Lr) {
        202 === rr.status && "invalid" === rr.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Lr), rr.text().catch(IL)
      }
      isFetchNetworkError(rr) {
        return rr instanceof TypeError || rr instanceof cK || rr instanceof DOMException && "AbortError" === rr.name
      }
      compress(rr) {
        return hp((function*() {
          const Lr = [],
            tr = new ReadableStream({
              start(Lr) {
                Lr.enqueue((new TextEncoder).encode(rr)), Lr.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: rr,
              value: pr
            } = yield tr.read();
            if (rr) return new Blob(Lr);
            Lr.push(pr)
          }
        }))()
      }
      extendFaroSession(rr, Lr, tr) {
        var pr, sr;
        const Kr = rr.sessionTracking;
        if (!(null === Kr || void 0 === Kr ? void 0 : Kr.enabled)) return void Lr("Session expired.");
        const {
          fetchUserSession: Cr,
          storeUserSession: br
        } = dL(Kr), kr = null === (pr = this.metas.value.session) || void 0 === pr ? void 0 : pr.id, Sr = null === (sr = Cr()) || void 0 === sr ? void 0 : sr.sessionId;
        tr && tr === kr && tr === Sr ? (YL({
          fetchUserSession: Cr,
          storeUserSession: br
        })({
          forceSessionExtend: !0
        }), Lr("Session expired; created new session.")) : Lr("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const fK = () => {
      const rr = window.k6;
      return {
        k6: RL({
          isK6Browser: !0
        }, (null === rr || void 0 === rr ? void 0 : rr.testRunId) && {
          testRunId: null === rr || void 0 === rr ? void 0 : rr.testRunId
        })
      }
    };
    let uK, HK;

    function EK() {
      let {
        generatePageId: rr,
        initialPageMeta: Lr
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const tr = location.href;
        return Er(rr) && uK !== tr && (uK = tr, HK = rr(location)), {
          page: RL(RL({
            url: tr
          }, HK ? {
            id: HK
          } : {}), Lr)
        }
      }
    }

    function YK() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : UL,
        Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const tr = ML;
      return Lr > 0 && (tr.error = Lr >= 1 ? function() {
        for (var Lr = arguments.length, pr = new Array(Lr), sr = 0; sr < Lr; sr++) pr[sr] = arguments[sr];
        rr.error(`${tr.prefix}\n`, ...pr)
      } : IL, tr.warn = Lr >= 2 ? function() {
        for (var Lr = arguments.length, pr = new Array(Lr), sr = 0; sr < Lr; sr++) pr[sr] = arguments[sr];
        rr.warn(`${tr.prefix}\n`, ...pr)
      } : IL, tr.info = Lr >= 3 ? function() {
        for (var Lr = arguments.length, pr = new Array(Lr), sr = 0; sr < Lr; sr++) pr[sr] = arguments[sr];
        rr.info(`${tr.prefix}\n`, ...pr)
      } : IL, tr.debug = Lr >= 4 ? function() {
        for (var Lr = arguments.length, pr = new Array(Lr), sr = 0; sr < Lr; sr++) pr[sr] = arguments[sr];
        rr.debug(`${tr.prefix}\n`, ...pr)
      } : IL), tr
    }
    const FK = "faro",
      iK = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      nK = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function DK(rr) {
      var Lr, tr, sr, Kr, Cr, br;
      const kr = [],
        Rr = YK(rr.unpatchedConsole, rr.internalLoggerLevel);
      rr.transports ? ((rr.url || rr.apiKey) && Rr.error('if "transports" is defined, "url" and "apiKey" should not be defined'), kr.push(...rr.transports)) : rr.url ? kr.push(new lK({
        url: rr.url,
        apiKey: rr.apiKey,
        requestCompression: rr.requestCompression
      })) : Rr.error('either "url" or "transports" must be defined');
      const {
        dedupe: Nr = !0,
        eventDomain: yr = pr,
        globalObjectKey: qr = FK,
        instrumentations: Br = Ms(),
        internalLoggerLevel: ar = hL,
        isolate: er = !1,
        logArgsSerializer: Zr = it,
        metas: vr = JK(rr),
        paused: wr = !1,
        preventGlobalExposure: xr = !1,
        unpatchedConsole: jr = UL,
        url: gr,
        experimental: cr
      } = rr, lr = aK(rr, nK), fr = null !== (Lr = null === cr || void 0 === cr ? void 0 : cr.trackNavigation) && void 0 !== Lr && Lr, ur = {
        dataAttributeName: Up(null !== (tr = null === (sr = rr.userActionsInstrumentation) || void 0 === sr ? void 0 : sr.dataAttributeName) && void 0 !== tr ? tr : Qp),
        excludeItem: null === (Kr = rr.userActionsInstrumentation) || void 0 === Kr ? void 0 : Kr.excludeItem,
        initialActivityTimeout: rs(null === (Cr = rr.userActionsInstrumentation) || void 0 === Cr ? void 0 : Cr.initialActivityTimeout, 100, (rr => Rr.warn(rr)))
      };
      return RL(RL({}, lr), {}, {
        batching: RL(RL({}, iK), rr.batching),
        dedupe: Nr,
        globalObjectKey: qr,
        instrumentations: TK(Br, rr),
        internalLoggerLevel: ar,
        isolate: er,
        logArgsSerializer: Zr,
        metas: vr,
        parseStacktrace: et,
        paused: wr,
        preventGlobalExposure: xr,
        transports: kr,
        unpatchedConsole: jr,
        eventDomain: yr,
        ignoreUrls: [...null !== (br = rr.ignoreUrls) && void 0 !== br ? br : [], ...gr ? [gr] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: RL(RL(RL({}, Sr), rr.sessionTracking), WK({
          trackGeolocation: rr.trackGeolocation,
          sessionTracking: rr.sessionTracking
        })),
        userActionsInstrumentation: ur,
        experimental: {
          trackNavigation: fr
        }
      })
    }

    function TK(rr, Lr) {
      let {
        experimental: tr
      } = Lr;
      var pr;
      const sr = null !== (pr = null === tr || void 0 === tr ? void 0 : tr.trackNavigation) && void 0 !== pr && pr;
      return rr.filter((rr => !("@grafana/faro-web-sdk:instrumentation-navigation" === rr.name && !sr)))
    }

    function JK(rr) {
      var Lr, tr, pr;
      const {
        page: sr,
        generatePageId: Kr
      } = null !== (Lr = null === rr || void 0 === rr ? void 0 : rr.pageTracking) && void 0 !== Lr ? Lr : {}, Cr = [Vs, zs, EK({
        generatePageId: Kr,
        initialPageMeta: sr
      }), ...null !== (tr = rr.metas) && void 0 !== tr ? tr : [], rK];
      return Hr(null === (pr = window) || void 0 === pr ? void 0 : pr.k6) ? [...Cr, fK] : Cr
    }

    function WK(rr) {
      let {
        trackGeolocation: Lr,
        sessionTracking: tr
      } = rr;
      var pr;
      const sr = {};
      return fr(Lr) && (sr.geoLocationTrackingEnabled = Lr), hr(sr) ? {} : {
        session: RL(RL({}, null !== (pr = null === tr || void 0 === tr ? void 0 : tr.session) && void 0 !== pr ? pr : {}), {}, {
          overrides: sr
        })
      }
    }
    const PK = new WeakSet;

    function oK(rr) {
      return PK.add(rr), rr
    }

    function OK(rr, Lr) {
      if (rr.capture) return oK(rr.capture(Lr));
      const tr = oK(rr.value);
      return null === Lr || void 0 === Lr || Lr(), tr
    }

    function AK(rr) {
      const Lr = `__faroBundleId_${rr}`,
        tr = null === Rr || void 0 === Rr ? void 0 : Rr[Lr];
      if ("string" === typeof tr && "" !== tr) return tr;
      const pr = "undefined" !== typeof window ? window[Lr] : void 0;
      return "string" === typeof pr && "" !== pr ? pr : void 0
    }

    function dK(rr) {
      var Lr, tr;
      const pr = rr.config.app.name,
        sr = pr ? function(rr) {
          return null === Rr || void 0 === Rr ? void 0 : Rr[`__faroGitHash_${rr}`]
        }(pr) : void 0,
        Kr = {
          sdk: {
            version: tt,
            name: "faro"
          },
          app: zL({
            bundleId: pr && AK(pr)
          }, void 0 !== sr ? {
            gitHash: sr
          } : {})
        },
        Cr = null === (Lr = rr.config.sessionTracking) || void 0 === Lr ? void 0 : Lr.session;
      Cr && rr.api.setSession(Cr), rr.config.app && (Kr.app = zL(zL({}, rr.config.app), Kr.app)), rr.config.user && (Kr.user = rr.config.user), rr.config.view && (Kr.view = rr.config.view), rr.metas.add(Kr, ...null !== (tr = rr.config.metas) && void 0 !== tr ? tr : [])
    }
    var IK = class {
      constructor(rr, Lr) {
        var tr, pr;
        this.signalBuffer = [], this.itemLimit = null !== (tr = null === Lr || void 0 === Lr ? void 0 : Lr.itemLimit) && void 0 !== tr ? tr : 50, this.sendTimeout = null !== (pr = null === Lr || void 0 === Lr ? void 0 : Lr.sendTimeout) && void 0 !== pr ? pr : 250, this.paused = (null === Lr || void 0 === Lr ? void 0 : Lr.paused) || !1, this.sendFn = rr, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(rr) {
        this.paused || (this.signalBuffer.push(rr), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(rr) {
        const Lr = new Map;
        return rr.forEach((rr => {
          const tr = JSON.stringify(rr.meta);
          let pr = Lr.get(tr);
          pr = void 0 === pr ? [rr] : [...pr, rr], Lr.set(tr, pr)
        })), Array.from(Lr.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const rr = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(rr).forEach(this.sendFn)
        } catch (Lr) {
          throw this.signalBuffer = [...rr, ...this.signalBuffer], this.trimBufferToLimit(), Lr
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function XK(rr, Lr, tr, pr) {
      var sr;
      Lr.debug("Initializing transports");
      const Kr = [];
      let Cr = [];
      const br = rr => {
        let Lr = rr;
        for (const pr of Cr) {
          const rr = Lr.map(pr).filter(Boolean);
          if (0 === rr.length) return [];
          Lr = MK(rr, tr)
        }
        return Lr
      };
      let kr;
      (null === (sr = tr.batching) || void 0 === sr ? void 0 : sr.enabled) && (kr = new IK((rr => {
        const tr = br(rr);
        if (0 !== tr.length)
          for (const pr of Kr) Lr.debug(`Transporting item using ${pr.name}\n`, tr), pr.isBatched() && pr.send(tr)
      }), {
        sendTimeout: tr.batching.sendTimeout,
        itemLimit: tr.batching.itemLimit,
        paused: tr.paused
      }));
      return {
        add: function() {
          Lr.debug("Adding transports");
          for (var sr = arguments.length, Cr = new Array(sr), br = 0; br < sr; br++) Cr[br] = arguments[br];
          Cr.forEach((sr => {
            Lr.debug(`Adding "${sr.name}" transport`), Kr.some((rr => rr === sr)) ? Lr.warn(`Transport ${sr.name} is already added`) : (sr.unpatchedConsole = rr, sr.internalLogger = Lr, sr.config = tr, sr.metas = pr, Kr.push(sr))
          }))
        },
        addBeforeSendHooks: function() {
          Lr.debug("Adding beforeSendHooks\n", Cr);
          for (var rr = arguments.length, tr = new Array(rr), pr = 0; pr < rr; pr++) tr[pr] = arguments[pr];
          tr.forEach((rr => {
            rr && Cr.push(rr)
          }))
        },
        getBeforeSendHooks: () => [...Cr],
        execute: rr => {
          var sr;
          if (!tr.paused && OL(pr).shouldCapture()) {
            if (Nr = rr.meta, !PK.has(Nr)) {
              var Cr, Sr, Rr;
              const Lr = null === (Cr = pr.value.session) || void 0 === Cr ? void 0 : Cr.id,
                sr = OK(pr);
              if (tr.paused) return;
              const Kr = zL({}, rr.meta);
              (null === (Sr = Kr.session) || void 0 === Sr ? void 0 : Sr.id) === Lr && (null === (Rr = sr.session) || void 0 === Rr ? void 0 : Rr.id) !== Lr && (void 0 === sr.session ? delete Kr.session : Kr.session = sr.session), rr = zL(zL({}, rr), {}, {
                meta: oK(Kr)
              })
            }
            var Nr;
            (null === (sr = tr.batching) || void 0 === sr ? void 0 : sr.enabled) && (null === kr || void 0 === kr || kr.addItem(rr)), (rr => {
              var pr;
              if ((null === (pr = tr.batching) || void 0 === pr ? void 0 : pr.enabled) && Kr.every((rr => rr.isBatched()))) return;
              const [sr] = br([rr]);
              if (void 0 !== sr)
                for (const br of Kr) {
                  var Cr;
                  Lr.debug(`Transporting item using ${br.name}\n`, sr), br.isBatched() ? (null === (Cr = tr.batching) || void 0 === Cr ? void 0 : Cr.enabled) || br.send([sr]) : br.send(sr)
                }
            })(rr)
          }
        },
        isPaused: () => tr.paused,
        pause: () => {
          Lr.debug("Pausing transports"), null === kr || void 0 === kr || kr.pause(), tr.paused = !0
        },
        remove: function() {
          Lr.debug("Removing transports");
          for (var rr = arguments.length, tr = new Array(rr), pr = 0; pr < rr; pr++) tr[pr] = arguments[pr];
          tr.forEach((rr => {
            Lr.debug(`Removing "${rr.name}" transport`);
            const tr = Kr.indexOf(rr); - 1 !== tr ? Kr.splice(tr, 1) : Lr.warn(`Transport "${rr.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var rr = arguments.length, tr = new Array(rr), pr = 0; pr < rr; pr++) tr[pr] = arguments[pr];
          Lr.debug("Removing beforeSendHooks"), Cr = Cr.filter((rr => !tr.includes(rr)))
        },
        get transports() {
          return [...Kr]
        },
        unpause: () => {
          Lr.debug("Unpausing transports"), null === kr || void 0 === kr || kr.start(), tr.paused = !1
        }
      }
    }

    function MK(rr, Lr) {
      if (Lr.preserveOriginalError)
        for (const tr of rr) "exception" === tr.type && delete tr.payload.originalError;
      return rr
    }
    let hK = UL;

    function mK(rr) {
      var Lr;
      return hK = null !== (Lr = rr.unpatchedConsole) && void 0 !== Lr ? Lr : hK, hK
    }
    let GK, QK = ML;

    function VK(rr, Lr) {
      return QK = YK(rr, Lr.internalLoggerLevel), QK
    }

    function zK(rr) {
      let {
        internalLogger: Lr,
        config: tr,
        metas: pr,
        transports: sr,
        tracesApi: Kr,
        userActionsApi: Cr
      } = rr;
      var br;
      Lr.debug("Initializing exceptions API");
      let kr = null;
      GK = null !== (br = tr.parseStacktrace) && void 0 !== br ? br : GK;
      const Sr = rr => {
          Lr.debug("Changing stacktrace parser"), GK = null !== rr && void 0 !== rr ? rr : GK
        },
        {
          ignoreErrors: Rr = [],
          preserveOriginalError: Nr
        } = tr;
      return Sr(tr.parseStacktrace), {
        changeStacktraceParser: Sr,
        getStacktraceParser: () => GK,
        pushError: function(rr) {
          let {
            skipDedupe: br,
            stackFrames: Sr,
            type: yr,
            context: qr,
            spanContext: Br,
            timestampOverwriteMs: ar,
            originalError: er,
            fingerprint: Zr,
            fatal: vr
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(rr, Lr) {
              const {
                message: tr,
                name: pr,
                stack: sr
              } = Lr;
              return Kr = rr, Cr = tr + " " + pr + " " + sr, Kr.some((rr => gr(rr) ? Cr.includes(rr) : !!Cr.match(rr)));
              var Kr, Cr
            }(Rr, null !== er && void 0 !== er ? er : rr)) try {
            var wr, xr;
            if (!OL(pr).shouldCapture()) return;
            const Rr = JL(zL(zL({}, function(rr) {
                let Lr = rr.cause;
                Wr(Lr) ? Lr = rr.cause.toString() : null !== Lr && (Hr(rr.cause) || Yr(rr.cause)) ? Lr = TL(rr.cause) : null != Lr && (Lr = rr.cause.toString());
                return null == Lr ? {} : {
                  cause: Lr
                }
              }(null !== er && void 0 !== er ? er : rr)), null !== qr && void 0 !== qr ? qr : {})),
              gr = zL(zL(zL(zL({
                type: yr || rr.name || "Error",
                value: rr.message,
                timestamp: ar ? aL(ar) : BL(),
                trace: Br ? {
                  trace_id: Br.traceId,
                  span_id: Br.spanId
                } : Kr.getTraceContext()
              }, hr(Rr) ? {} : {
                context: Rr
              }), Nr ? {
                originalError: er
              } : {}), Zr ? {
                fingerprint: Zr
              } : {}), void 0 !== vr ? {
                fatal: vr
              } : {});
            Sr = null !== (wr = Sr) && void 0 !== wr ? wr : rr.stack ? null === GK || void 0 === GK ? void 0 : GK(rr).frames : void 0, (null === Sr || void 0 === Sr ? void 0 : Sr.length) && (gr.stacktrace = {
              frames: Sr
            });
            const cr = {
              type: gr.type,
              value: gr.value,
              stacktrace: gr.stacktrace,
              context: gr.context,
              fingerprint: gr.fingerprint,
              fatal: null !== (xr = gr.fatal) && void 0 !== xr && xr
            };
            if (!br && tr.dedupe && !jr(kr) && vL(cr, kr)) return void Lr.debug("Skipping error push because it is the same as the last one\n", gr);
            const lr = kr,
              fr = OK(pr);
            if (kr !== lr && !br && tr.dedupe && vL(cr, kr)) return;
            kr = cr;
            const ur = {
              meta: fr,
              payload: gr,
              type: "exception"
            };
            Lr.debug("Pushing exception\n", ur), fs(Cr.getActiveUserAction(), ur) || sr.execute(ur)
          } catch (cr) {
            Lr.error("Error pushing event", cr)
          }
        }
      }
    }

    function UK(rr, Lr, tr, pr, sr) {
      Lr.debug("Initializing API");
      let Kr = null;
      const Cr = function(rr) {
          let {
            transports: Lr,
            internalLogger: tr,
            config: pr,
            pushEvent: sr
          } = rr;
          var Kr;
          const Cr = null === (Kr = pr.userActionsInstrumentation) || void 0 === Kr ? void 0 : Kr.excludeItem;
          let br;
          const kr = () => br;
          return {
            startUserAction: (rr, pr, Kr) => {
              if (void 0 === kr()) {
                const tr = new cs({
                  name: rr,
                  transports: Lr,
                  attributes: pr,
                  trigger: (null === Kr || void 0 === Kr ? void 0 : Kr.triggerName) || "faroApiCall",
                  importance: (null === Kr || void 0 === Kr ? void 0 : Kr.importance) || xs.Normal,
                  trackUserActionsExcludeItem: Cr,
                  pushEvent: sr
                });
                return tr.filter((rr => [3, 2].includes(rr))).first().subscribe((() => {
                  br = void 0
                })), ls.notify({
                  type: ws,
                  userAction: tr,
                  initialActivityTimeout: null === Kr || void 0 === Kr ? void 0 : Kr.initialActivityTimeout
                }), br = tr, br
              }
              tr.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: kr
          }
        }({
          transports: sr,
          config: tr,
          internalLogger: Lr,
          pushEvent: (rr, tr, pr, sr) => {
            Kr ? Kr(rr, tr, pr, sr) : Lr.warn("pushEventImpl is not initialized. Event dropped:", {
              name: rr,
              attributes: tr,
              domain: pr,
              options: sr
            })
          }
        }),
        br = function(rr, Lr, tr, pr, sr) {
          let Kr;
          return Lr.debug("Initializing traces API"), {
            getOTEL: () => Kr,
            getTraceContext: () => {
              const rr = null === Kr || void 0 === Kr ? void 0 : Kr.trace.getSpanContext(Kr.context.active());
              return rr ? {
                trace_id: rr.traceId,
                span_id: rr.spanId
              } : void 0
            },
            initOTEL: (rr, tr) => {
              Lr.debug("Initializing OpenTelemetry"), Kr = {
                trace: rr,
                context: tr
              }
            },
            isOTELInitialized: () => !!Kr,
            pushTraces: rr => {
              try {
                if (!OL(pr).shouldCapture()) return;
                const tr = {
                  type: "trace",
                  payload: rr,
                  meta: OK(pr)
                };
                Lr.debug("Pushing trace\n", tr), sr.execute(tr)
              } catch (tr) {
                Lr.error("Error pushing trace\n", tr)
              }
            }
          }
        }(0, Lr, 0, pr, sr),
        kr = {
          unpatchedConsole: rr,
          internalLogger: Lr,
          userActionsApi: Cr,
          config: tr,
          metas: pr,
          transports: sr,
          tracesApi: br
        },
        Sr = function(rr) {
          let {
            internalLogger: Lr,
            config: tr,
            metas: pr,
            transports: sr,
            tracesApi: Kr,
            userActionsApi: Cr
          } = rr, br = null;
          return {
            pushEvent: function(rr, kr, Sr) {
              let {
                skipDedupe: Rr,
                spanContext: Nr,
                timestampOverwriteMs: yr,
                customPayloadTransformer: qr = rr => rr
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!OL(pr).shouldCapture()) return;
                const Br = JL(kr),
                  ar = qr({
                    name: rr,
                    domain: null !== Sr && void 0 !== Sr ? Sr : tr.eventDomain,
                    attributes: hr(Br) ? void 0 : Br,
                    timestamp: yr ? aL(yr) : BL(),
                    trace: Nr ? {
                      trace_id: Nr.traceId,
                      span_id: Nr.spanId
                    } : Kr.getTraceContext()
                  }),
                  er = {
                    name: ar.name,
                    attributes: ar.attributes,
                    domain: ar.domain
                  };
                if (!Rr && tr.dedupe && !jr(br) && vL(er, br)) return void Lr.debug("Skipping event push because it is the same as the last one\n", ar);
                const Zr = br,
                  vr = OK(pr);
                if (br !== Zr && !Rr && tr.dedupe && vL(er, br)) return;
                br = er;
                const wr = {
                  meta: vr,
                  payload: ar,
                  type: "event"
                };
                Lr.debug("Pushing event\n", wr), fs(Cr.getActiveUserAction(), wr) || sr.execute(wr)
              } catch (Br) {
                Lr.error("Error pushing event", Br)
              }
            }
          }
        }(kr);
      return Kr = Sr.pushEvent, zL(zL(zL(zL(zL(zL(zL({}, br), zK(kr)), function(rr) {
        let Lr, tr, pr, sr, {
          internalLogger: Kr,
          metas: Cr
        } = rr;
        Kr.debug("Initializing meta API");
        const br = rr => {
            tr && Cr.remove(tr), tr = {
              user: rr
            }, Cr.add(tr)
          },
          kr = (rr, tr) => {
            var pr;
            const sr = null === tr || void 0 === tr ? void 0 : tr.overrides,
              Kr = sr ? {
                overrides: zL(zL({}, null === Lr || void 0 === Lr || null === (pr = Lr.session) || void 0 === pr ? void 0 : pr.overrides), sr)
              } : {};
            Lr && Cr.remove(Lr), Lr = {
              session: zL(zL({}, hr(rr) ? void 0 : rr), Kr)
            }, Cr.add(Lr)
          },
          Sr = (rr, Lr) => {
            OL(Cr).notifySessionUpdate({
              type: "replace",
              session: rr,
              overrides: null === Lr || void 0 === Lr ? void 0 : Lr.overrides
            }), kr(rr, Lr)
          },
          Rr = () => Cr.value.session,
          Nr = () => Cr.value.page;
        return {
          setUser: br,
          resetUser: br,
          setSession: Sr,
          resetSession: Sr,
          getSession: Rr,
          setView: (rr, Lr) => {
            var tr;
            if ((null === Lr || void 0 === Lr ? void 0 : Lr.overrides) && (OL(Cr).notifySessionUpdate({
                type: "overrides",
                overrides: Lr.overrides
              }), kr(Rr(), {
                overrides: Lr.overrides
              })), (null === pr || void 0 === pr || null === (tr = pr.view) || void 0 === tr ? void 0 : tr.name) === (null === rr || void 0 === rr ? void 0 : rr.name)) return;
            const sr = pr;
            pr = {
              view: rr
            }, Cr.add(pr), sr && Cr.remove(sr)
          },
          getView: () => Cr.value.view,
          setPage: rr => {
            var Lr;
            const tr = gr(rr) ? zL(zL({}, null !== (Lr = null === sr || void 0 === sr ? void 0 : sr.page) && void 0 !== Lr ? Lr : Nr()), {}, {
              id: rr
            }) : rr;
            sr && Cr.remove(sr), sr = {
              page: tr
            }, Cr.add(sr)
          },
          getPage: Nr
        }
      }(kr)), function(rr) {
        let {
          internalLogger: Lr,
          config: tr,
          metas: pr,
          transports: sr,
          tracesApi: Kr,
          userActionsApi: Cr
        } = rr;
        var br;
        Lr.debug("Initializing logs API");
        let kr = null;
        const Sr = null !== (br = tr.logArgsSerializer) && void 0 !== br ? br : it;
        return {
          pushLog: function(rr) {
            let {
              context: br,
              level: Rr,
              skipDedupe: Nr,
              spanContext: yr,
              timestampOverwriteMs: qr
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!OL(pr).shouldCapture()) return;
              const Br = JL(br),
                ar = {
                  message: Sr(rr),
                  level: null !== Rr && void 0 !== Rr ? Rr : "log",
                  context: hr(Br) ? void 0 : Br,
                  timestamp: qr ? aL(qr) : BL(),
                  trace: yr ? {
                    trace_id: yr.traceId,
                    span_id: yr.spanId
                  } : Kr.getTraceContext()
                },
                er = {
                  message: ar.message,
                  level: ar.level,
                  context: ar.context
                };
              if (!Nr && tr.dedupe && !jr(kr) && vL(er, kr)) return void Lr.debug("Skipping log push because it is the same as the last one\n", ar);
              const Zr = kr,
                vr = OK(pr);
              if (kr !== Zr && !Nr && tr.dedupe && vL(er, kr)) return;
              kr = er;
              const wr = {
                type: "log",
                payload: ar,
                meta: vr
              };
              Lr.debug("Pushing log\n", wr), fs(Cr.getActiveUserAction(), wr) || sr.execute(wr)
            } catch (Br) {
              Lr.error("Error pushing log\n", Br)
            }
          }
        }
      }(kr)), function(rr) {
        let {
          internalLogger: Lr,
          config: tr,
          metas: pr,
          transports: sr,
          tracesApi: Kr,
          userActionsApi: Cr
        } = rr;
        Lr.debug("Initializing measurements API");
        let br = null;
        return {
          pushMeasurement: function(rr) {
            let {
              skipDedupe: kr,
              context: Sr,
              spanContext: Rr,
              timestampOverwriteMs: Nr
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!OL(pr).shouldCapture()) return;
              const yr = JL(Sr),
                qr = zL(zL({}, rr), {}, {
                  trace: Rr ? {
                    trace_id: Rr.traceId,
                    span_id: Rr.spanId
                  } : Kr.getTraceContext(),
                  timestamp: Nr ? aL(Nr) : BL(),
                  context: hr(yr) ? void 0 : yr
                }),
                Br = {
                  type: qr.type,
                  values: qr.values,
                  context: qr.context
                };
              if (!kr && tr.dedupe && !jr(br) && vL(Br, br)) return void Lr.debug("Skipping measurement push because it is the same as the last one\n", qr);
              const ar = br,
                er = OK(pr);
              if (br !== ar && !kr && tr.dedupe && vL(Br, br)) return;
              br = Br;
              const Zr = {
                type: "measurement",
                payload: qr,
                meta: er
              };
              Lr.debug("Pushing measurement\n", Zr), fs(Cr.getActiveUserAction(), Zr) || sr.execute(Zr)
            } catch (yr) {
              Lr.error("Error pushing measurement\n", yr)
            }
          }
        }
      }(kr)), Sr), Cr)
    }

    function rC(rr) {
      const Lr = mK(rr),
        tr = VK(Lr, rr);
      if (Br() && !rr.isolate) return void tr.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      tr.debug("Initializing");
      const pr = function(rr, Lr) {
          let tr, pr = [],
            sr = [],
            Kr = [],
            Cr = 0,
            br = 0;
          const kr = () => pr.reduce(((rr, Lr) => Object.assign(rr, Er(Lr) ? Lr() : Lr)), {}),
            Sr = () => {
              if (sr.length) {
                const rr = kr();
                sr.forEach((Lr => Lr(rr)))
              }
            };
          return {
            add: function() {
              for (var rr = arguments.length, tr = new Array(rr), sr = 0; sr < rr; sr++) tr[sr] = arguments[sr];
              Lr.debug("Adding metas\n", tr), pr.push(...tr), Sr()
            },
            remove: function() {
              for (var rr = arguments.length, tr = new Array(rr), sr = 0; sr < rr; sr++) tr[sr] = arguments[sr];
              Lr.debug("Removing metas\n", tr), pr = pr.filter((rr => !tr.includes(rr))), Sr()
            },
            addListener: rr => {
              Lr.debug("Adding metas listener\n", rr), sr.push(rr)
            },
            removeListener: rr => {
              Lr.debug("Removing metas listener\n", rr), sr = sr.filter((Lr => Lr !== rr))
            },
            capture: rr => {
              var Lr;
              const pr = void 0 !== tr,
                sr = null !== (Lr = tr) && void 0 !== Lr ? Lr : Kr;
              pr || (tr = sr, Cr = 0, br = sr.length);
              try {
                for (; Cr < br;) {
                  const rr = sr[Cr++];
                  null === rr || void 0 === rr || rr()
                }
                const Lr = oK(kr());
                return null === rr || void 0 === rr || rr(), Lr
              } finally {
                pr || (tr = void 0)
              }
            },
            addCaptureListener: rr => {
              Kr.push(rr)
            },
            removeCaptureListener: rr => {
              Kr = Kr.filter((Lr => Lr !== rr))
            },
            get value() {
              return kr()
            }
          }
        }(0, tr),
        sr = XK(Lr, tr, rr, pr),
        Kr = UK(Lr, tr, rr, pr, sr),
        Cr = function(rr, Lr, tr, pr, sr, Kr) {
          Lr.debug("Initializing instrumentations");
          const Cr = [];
          return {
            add: function() {
              Lr.debug("Adding instrumentations");
              for (var br = arguments.length, kr = new Array(br), Sr = 0; Sr < br; Sr++) kr[Sr] = arguments[Sr];
              kr.forEach((br => {
                Lr.debug(`Adding "${br.name}" instrumentation`), Cr.some((rr => rr.name === br.name)) ? Lr.warn(`Instrumentation ${br.name} is already added`) : (br.unpatchedConsole = rr, br.internalLogger = Lr, br.config = tr, br.metas = pr, br.transports = sr, br.api = Kr, Cr.push(br), br.initialize())
              }))
            },
            get instrumentations() {
              return [...Cr]
            },
            remove: function() {
              Lr.debug("Removing instrumentations");
              for (var rr = arguments.length, tr = new Array(rr), pr = 0; pr < rr; pr++) tr[pr] = arguments[pr];
              tr.forEach((rr => {
                var tr, pr;
                Lr.debug(`Removing "${rr.name}" instrumentation`);
                const sr = Cr.reduce(((Lr, tr, pr) => null === Lr && tr.name === rr.name ? pr : null), null);
                null !== sr ? (null === (tr = (pr = Cr[sr]).destroy) || void 0 === tr || tr.call(pr), Cr.splice(sr, 1)) : Lr.warn(`Instrumentation "${rr.name}" is not added`)
              }))
            }
          }
        }(Lr, tr, rr, pr, sr, Kr),
        br = er(Lr, tr, rr, pr, sr, Kr, Cr);
      return dK(br),
        function(rr) {
          rr.transports.add(...rr.config.transports), rr.transports.addBeforeSendHooks(rr.config.beforeSend)
        }(br),
        function(rr) {
          rr.instrumentations.add(...rr.config.instrumentations)
        }(br), br
    }

    function LC(rr) {
      const Lr = DK(rr);
      if (Lr) return rC(Lr)
    }
  },
  7966: function(rr, Lr, tr) {
    var pr;
    ! function(sr, Kr) {
      var Cr = "function",
        br = "undefined",
        kr = "object",
        Sr = "string",
        Rr = "major",
        Nr = "model",
        yr = "name",
        qr = "type",
        Br = "vendor",
        ar = "version",
        er = "architecture",
        Zr = "console",
        vr = "mobile",
        wr = "tablet",
        xr = "smarttv",
        jr = "wearable",
        gr = "embedded",
        cr = "Amazon",
        lr = "Apple",
        fr = "ASUS",
        ur = "BlackBerry",
        Hr = "Browser",
        Er = "Chrome",
        Yr = "Firefox",
        Fr = "Google",
        ir = "Honor",
        nr = "Huawei",
        Dr = "LG",
        Tr = "Microsoft",
        Jr = "Motorola",
        Wr = "Nvidia",
        Pr = "OnePlus",
        or = "Opera",
        Or = "OPPO",
        Ar = "Samsung",
        dr = "Sharp",
        Ir = "Sony",
        Xr = "Xiaomi",
        Mr = "Zebra",
        hr = "Facebook",
        mr = "Chromium OS",
        Gr = "Mac OS",
        Qr = " Browser",
        Vr = function(rr) {
          for (var Lr = {}, tr = 0; tr < rr.length; tr++) Lr[rr[tr].toUpperCase()] = rr[tr];
          return Lr
        },
        zr = function(rr, Lr) {
          return typeof rr === Sr && -1 !== Ur(Lr).indexOf(Ur(rr))
        },
        Ur = function(rr) {
          return rr.toLowerCase()
        },
        rL = function(rr, Lr) {
          if (typeof rr === Sr) return rr = rr.replace(/^\s\s*/, ""), typeof Lr === br ? rr : rr.substring(0, 500)
        },
        LL = function(rr, Lr) {
          for (var tr, pr, sr, br, Sr, Rr, Nr = 0; Nr < Lr.length && !Sr;) {
            var yr = Lr[Nr],
              qr = Lr[Nr + 1];
            for (tr = pr = 0; tr < yr.length && !Sr && yr[tr];)
              if (Sr = yr[tr++].exec(rr))
                for (sr = 0; sr < qr.length; sr++) Rr = Sr[++pr], typeof(br = qr[sr]) === kr && br.length > 0 ? 2 === br.length ? typeof br[1] == Cr ? this[br[0]] = br[1].call(this, Rr) : this[br[0]] = br[1] : 3 === br.length ? typeof br[1] !== Cr || br[1].exec && br[1].test ? this[br[0]] = Rr ? Rr.replace(br[1], br[2]) : Kr : this[br[0]] = Rr ? br[1].call(this, Rr, br[2]) : Kr : 4 === br.length && (this[br[0]] = Rr ? br[3].call(this, Rr.replace(br[1], br[2])) : Kr) : this[br] = Rr || Kr;
            Nr += 2
          }
        },
        tL = function(rr, Lr) {
          for (var tr in Lr)
            if (typeof Lr[tr] === kr && Lr[tr].length > 0) {
              for (var pr = 0; pr < Lr[tr].length; pr++)
                if (zr(Lr[tr][pr], rr)) return "?" === tr ? Kr : tr
            } else if (zr(Lr[tr], rr)) return "?" === tr ? Kr : tr;
          return Lr.hasOwnProperty("*") ? Lr["*"] : rr
        },
        pL = {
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
        sL = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [ar, [yr, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [ar, [yr, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [yr, ar],
            [/opios[\/ ]+([\w\.]+)/i],
            [ar, [yr, or + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [ar, [yr, or + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [ar, [yr, or]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [ar, [yr, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [ar, [yr, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [yr, ar],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [ar, [yr, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [ar, [yr, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [ar, [yr, "UC" + Hr]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [ar, [yr, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [ar, [yr, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [ar, [yr, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [ar, [yr, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [ar, [yr, "Smart Lenovo " + Hr]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [yr, /(.+)/, "$1 Secure " + Hr], ar
            ],
            [/\bfocus\/([\w\.]+)/i],
            [ar, [yr, Yr + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [ar, [yr, or + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [ar, [yr, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [ar, [yr, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [ar, [yr, or + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [ar, [yr, "MIUI" + Qr]],
            [/fxios\/([\w\.-]+)/i],
            [ar, [yr, Yr]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [ar, [yr, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [yr, /(.+)/, "$1Browser"], ar
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [yr, /(.+)/, "$1" + Qr], ar
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [ar, [yr, Ar + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [ar, [yr, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [yr, "Sogou Mobile"], ar
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [yr, ar],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [yr],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [ar, yr],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [yr, hr], ar
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [yr, ar],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [ar, [yr, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [ar, [yr, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [ar, [yr, Er + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [yr, Er + " WebView"], ar
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [ar, [yr, "Android " + Hr]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [yr, ar],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [ar, [yr, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [ar, yr],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [yr, [ar, tL, {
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
            [yr, ar],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [yr, "Netscape"], ar
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [yr, ar],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [ar, [yr, Yr + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [yr, [ar, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [yr, [ar, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [er, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [er, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [er, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [er, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [er, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [er, /ower/, "", Ur]
            ],
            [/ sun4\w[;\)]/i],
            [
              [er, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [er, Ur]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [Nr, [Br, Ar],
              [qr, wr]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [Nr, [Br, Ar],
              [qr, vr]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [Nr, [Br, lr],
              [qr, vr]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [Nr, [Br, lr],
              [qr, wr]
            ],
            [/(macintosh);/i],
            [Nr, [Br, lr]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [Nr, [Br, dr],
              [qr, vr]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [Nr, [Br, ir],
              [qr, wr]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [Nr, [Br, ir],
              [qr, vr]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [Nr, [Br, nr],
              [qr, wr]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [Nr, [Br, nr],
              [qr, vr]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [Nr, /_/g, " "],
              [Br, Xr],
              [qr, wr]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [Nr, /_/g, " "],
              [Br, Xr],
              [qr, vr]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [Nr, [Br, Or],
              [qr, vr]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [Nr, [Br, tL, {
                OnePlus: ["304", "403", "203"],
                "*": Or
              }],
              [qr, wr]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [Nr, [Br, "Vivo"],
              [qr, vr]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [Nr, [Br, "Realme"],
              [qr, vr]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [Nr, [Br, Jr],
              [qr, vr]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [Nr, [Br, Jr],
              [qr, wr]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [Nr, [Br, Dr],
              [qr, wr]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [Nr, [Br, Dr],
              [qr, vr]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [Nr, [Br, "Lenovo"],
              [qr, wr]
            ],
            [/(nokia) (t[12][01])/i],
            [Br, Nr, [qr, wr]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [Nr, /_/g, " "],
              [qr, vr],
              [Br, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [Nr, [Br, Fr],
              [qr, wr]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [Nr, [Br, Fr],
              [qr, vr]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [Nr, [Br, Ir],
              [qr, vr]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [Nr, "Xperia Tablet"],
              [Br, Ir],
              [qr, wr]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [Nr, [Br, Pr],
              [qr, vr]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [Nr, [Br, cr],
              [qr, wr]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [Nr, /(.+)/g, "Fire Phone $1"],
              [Br, cr],
              [qr, vr]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [Nr, Br, [qr, wr]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [Nr, [Br, ur],
              [qr, vr]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [Nr, [Br, fr],
              [qr, wr]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [Nr, [Br, fr],
              [qr, vr]
            ],
            [/(nexus 9)/i],
            [Nr, [Br, "HTC"],
              [qr, wr]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Br, [Nr, /_/g, " "],
              [qr, vr]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [Nr, [Br, "TCL"],
              [qr, wr]
            ],
            [/(itel) ((\w+))/i],
            [
              [Br, Ur], Nr, [qr, tL, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [Nr, [Br, "Acer"],
              [qr, wr]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [Nr, [Br, "Meizu"],
              [qr, vr]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [Nr, [Br, "Ulefone"],
              [qr, vr]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [Nr, [Br, "Energizer"],
              [qr, vr]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [Nr, [Br, "Cat"],
              [qr, vr]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [Nr, [Br, "Smartfren"],
              [qr, vr]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [Nr, [Br, "Nothing"],
              [qr, vr]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [Nr, [Br, "Archos"],
              [qr, wr]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [Nr, [Br, "Archos"],
              [qr, vr]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Br, Nr, [qr, wr]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Br, Nr, [qr, vr]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Br, Nr, [qr, wr]],
            [/(surface duo)/i],
            [Nr, [Br, Tr],
              [qr, wr]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [Nr, [Br, "Fairphone"],
              [qr, vr]
            ],
            [/(u304aa)/i],
            [Nr, [Br, "AT&T"],
              [qr, vr]
            ],
            [/\bsie-(\w*)/i],
            [Nr, [Br, "Siemens"],
              [qr, vr]
            ],
            [/\b(rct\w+) b/i],
            [Nr, [Br, "RCA"],
              [qr, wr]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [Nr, [Br, "Dell"],
              [qr, wr]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [Nr, [Br, "Verizon"],
              [qr, wr]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [Nr, [Br, "Barnes & Noble"],
              [qr, wr]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [Nr, [Br, "NuVision"],
              [qr, wr]
            ],
            [/\b(k88) b/i],
            [Nr, [Br, "ZTE"],
              [qr, wr]
            ],
            [/\b(nx\d{3}j) b/i],
            [Nr, [Br, "ZTE"],
              [qr, vr]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [Nr, [Br, "Swiss"],
              [qr, vr]
            ],
            [/\b(zur\d{3}) b/i],
            [Nr, [Br, "Swiss"],
              [qr, wr]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [Nr, [Br, "Zeki"],
              [qr, wr]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Br, "Dragon Touch"], Nr, [qr, wr]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [Nr, [Br, "Insignia"],
              [qr, wr]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [Nr, [Br, "NextBook"],
              [qr, wr]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Br, "Voice"], Nr, [qr, vr]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Br, "LvTel"], Nr, [qr, vr]
            ],
            [/\b(ph-1) /i],
            [Nr, [Br, "Essential"],
              [qr, vr]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [Nr, [Br, "Envizen"],
              [qr, wr]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [Nr, [Br, "MachSpeed"],
              [qr, wr]
            ],
            [/\btu_(1491) b/i],
            [Nr, [Br, "Rotor"],
              [qr, wr]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [Nr, [Br, Wr],
              [qr, wr]
            ],
            [/(sprint) (\w+)/i],
            [Br, Nr, [qr, vr]],
            [/(kin\.[onetw]{3})/i],
            [
              [Nr, /\./g, " "],
              [Br, Tr],
              [qr, vr]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [Nr, [Br, Mr],
              [qr, wr]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [Nr, [Br, Mr],
              [qr, vr]
            ],
            [/smart-tv.+(samsung)/i],
            [Br, [qr, xr]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [Nr, /^/, "SmartTV"],
              [Br, Ar],
              [qr, xr]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Br, Dr],
              [qr, xr]
            ],
            [/(apple) ?tv/i],
            [Br, [Nr, lr + " TV"],
              [qr, xr]
            ],
            [/crkey/i],
            [
              [Nr, Er + "cast"],
              [Br, Fr],
              [qr, xr]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [Nr, [Br, cr],
              [qr, xr]
            ],
            [/(shield \w+ tv)/i],
            [Nr, [Br, Wr],
              [qr, xr]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [Nr, [Br, dr],
              [qr, xr]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [Nr, [Br, Ir],
              [qr, xr]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [Nr, [Br, Xr],
              [qr, xr]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Br, Nr, [qr, xr]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Br, rL],
              [Nr, rL],
              [qr, xr]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [Nr, [qr, xr]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [qr, xr]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Br, Nr, [qr, Zr]],
            [/droid.+; (shield)( bui|\))/i],
            [Nr, [Br, Wr],
              [qr, Zr]
            ],
            [/(playstation \w+)/i],
            [Nr, [Br, Ir],
              [qr, Zr]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [Nr, [Br, Tr],
              [qr, Zr]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [Nr, [Br, Ar],
              [qr, jr]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Br, Nr, [qr, jr]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [Nr, [Br, Or],
              [qr, jr]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [Nr, [Br, lr],
              [qr, jr]
            ],
            [/(opwwe\d{3})/i],
            [Nr, [Br, Pr],
              [qr, jr]
            ],
            [/(moto 360)/i],
            [Nr, [Br, Jr],
              [qr, jr]
            ],
            [/(smartwatch 3)/i],
            [Nr, [Br, Ir],
              [qr, jr]
            ],
            [/(g watch r)/i],
            [Nr, [Br, Dr],
              [qr, jr]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [Nr, [Br, Mr],
              [qr, jr]
            ],
            [/droid.+; (glass) \d/i],
            [Nr, [Br, Fr],
              [qr, jr]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Br, Nr, [qr, jr]],
            [/; (quest( \d| pro)?)/i],
            [Nr, [Br, hr],
              [qr, jr]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Br, [qr, gr]],
            [/(aeobc)\b/i],
            [Nr, [Br, cr],
              [qr, gr]
            ],
            [/(homepod).+mac os/i],
            [Nr, [Br, lr],
              [qr, gr]
            ],
            [/windows iot/i],
            [
              [qr, gr]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [Nr, [qr, vr]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [Nr, [qr, wr]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [qr, wr]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [qr, vr]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [Nr, [Br, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [ar, [yr, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [yr, ar],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [ar, [yr, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [yr, ar],
            [/ladybird\//i],
            [
              [yr, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [ar, yr]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [yr, ar],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [yr, [ar, tL, pL]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [ar, tL, pL],
              [yr, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [ar, /_/g, "."],
              [yr, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [yr, Gr],
              [ar, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [ar, yr],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [yr, /(.+)/, "$1 Touch"], ar
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [yr, ar],
            [/\(bb(10);/i],
            [ar, [yr, ur]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [ar, [yr, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [ar, [yr, Yr + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [ar, [yr, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [ar, [yr, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [ar, [yr, Er + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [yr, mr], ar
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [yr, ar],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [yr, "Solaris"], ar
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [yr, ar]
          ]
        },
        KL = function(rr, Lr) {
          if (typeof rr === kr && (Lr = rr, rr = Kr), !(this instanceof KL)) return new KL(rr, Lr).getResult();
          var tr = typeof sr !== br && sr.navigator ? sr.navigator : Kr,
            pr = rr || (tr && tr.userAgent ? tr.userAgent : ""),
            Zr = tr && tr.userAgentData ? tr.userAgentData : Kr,
            xr = Lr ? function(rr, Lr) {
              var tr = {};
              for (var pr in rr) Lr[pr] && Lr[pr].length % 2 === 0 ? tr[pr] = Lr[pr].concat(rr[pr]) : tr[pr] = rr[pr];
              return tr
            }(sL, Lr) : sL,
            jr = tr && tr.userAgent == pr;
          return this.getBrowser = function() {
            var rr, Lr = {};
            return Lr[yr] = Kr, Lr[ar] = Kr, LL.call(Lr, pr, xr.browser), Lr[Rr] = typeof(rr = Lr[ar]) === Sr ? rr.replace(/[^\d\.]/g, "").split(".")[0] : Kr, jr && tr && tr.brave && typeof tr.brave.isBrave == Cr && (Lr[yr] = "Brave"), Lr
          }, this.getCPU = function() {
            var rr = {};
            return rr[er] = Kr, LL.call(rr, pr, xr.cpu), rr
          }, this.getDevice = function() {
            var rr = {};
            return rr[Br] = Kr, rr[Nr] = Kr, rr[qr] = Kr, LL.call(rr, pr, xr.device), jr && !rr[qr] && Zr && Zr.mobile && (rr[qr] = vr), jr && "Macintosh" == rr[Nr] && tr && typeof tr.standalone !== br && tr.maxTouchPoints && tr.maxTouchPoints > 2 && (rr[Nr] = "iPad", rr[qr] = wr), rr
          }, this.zB = function() {
            var rr = {};
            return rr[yr] = Kr, rr[ar] = Kr, LL.call(rr, pr, xr.engine), rr
          }, this.getOS = function() {
            var rr = {};
            return rr[yr] = Kr, rr[ar] = Kr, LL.call(rr, pr, xr.os), jr && !rr[yr] && Zr && Zr.platform && "Unknown" != Zr.platform && (rr[yr] = Zr.platform.replace(/chrome os/i, mr).replace(/macos/i, Gr)), rr
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.zB(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return pr
          }, this.setUA = function(rr) {
            return pr = typeof rr === Sr && rr.length > 500 ? rL(rr, 500) : rr, this
          }, this.setUA(pr), this
        };
      KL.VERSION = "1.0.41", KL.BROWSER = Vr([yr, ar, Rr]), KL.CPU = Vr([er]), KL.DEVICE = Vr([Nr, Br, qr, Zr, vr, xr, wr, jr, gr]), KL.ENGINE = KL.OS = Vr([yr, ar]), typeof Lr !== br ? (rr.exports && (Lr = rr.exports = KL), Lr.UAParser = KL) : tr.amdO ? (pr = function() {
        return KL
      }.call(Lr, tr, Lr, rr)) === Kr || (rr.exports = pr) : typeof sr !== br && (sr.UAParser = KL);
      var CL = typeof sr !== br && (sr.jQuery || sr.Zepto);
      if (CL && !CL.ua) {
        var bL = new KL;
        CL.ua = bL.getResult(), CL.ua.get = function() {
          return bL.getUA()
        }, CL.ua.set = function(rr) {
          bL.setUA(rr);
          var Lr = bL.getResult();
          for (var tr in Lr) CL.ua[tr] = Lr[tr]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);