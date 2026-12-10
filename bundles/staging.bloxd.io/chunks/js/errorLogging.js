export const id = 42;
export const ids = [42];
export const modules = {
  8935: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      BaseExtension: () => ro,
      BaseInstrumentation: () => Wo,
      BaseTransport: () => rV,
      CSPInstrumentation: () => Ax,
      ConsoleInstrumentation: () => co,
      ConsoleTransport: () => VV,
      EVENT_CLICK: () => pW,
      EVENT_NAVIGATION: () => KW,
      EVENT_ROUTE_CHANGE: () => CW,
      EVENT_SESSION_EXTEND: () => FW,
      EVENT_SESSION_RESUME: () => QW,
      EVENT_SESSION_START: () => lW,
      EVENT_VIEW_CHANGED: () => LW,
      ErrorsInstrumentation: () => Go,
      FetchTransport: () => QV,
      InternalLoggerLevel: () => HW,
      LogLevel: () => Ko,
      MAX_SESSION_PERSISTENCE_TIME: () => Rr,
      NavigationInstrumentation: () => qx,
      Observable: () => po,
      PerformanceInstrumentation: () => ym,
      PersistentSessionsManager: () => tW,
      SESSION_EXPIRATION_TIME: () => Vr,
      SESSION_INACTIVITY_TIME: () => Zr,
      STORAGE_KEY: () => xr,
      SessionInstrumentation: () => mo,
      TransportItemType: () => WV,
      UserActionInstrumentation: () => Cx,
      UserActionState: () => zx,
      VERSION: () => oo,
      ViewInstrumentation: () => eo,
      VolatileSessionsManager: () => eW,
      WebVitalsInstrumentation: () => bm,
      allLogLevels: () => Qo,
      browserMeta: () => yx,
      buildStackFrame: () => xo,
      captureMetas: () => IV,
      createInternalLogger: () => fV,
      createPromiseBuffer: () => NV,
      createSession: () => Px,
      deepEqual: () => DW,
      defaultEventDomain: () => mr,
      defaultExceptionType: () => Ao,
      defaultGlobalObjectKey: () => wV,
      defaultInternalLoggerLevel: () => TW,
      defaultLogLevel: () => Lo,
      faro: () => Nr,
      genShortID: () => zW,
      getCurrentTimestamp: () => BW,
      getDataFromSafariExtensions: () => Eo,
      getIgnoreUrls: () => Yr,
      getInternalFaroFromGlobalObject: () => Sr,
      getStackFramesFromError: () => No,
      getTransportBody: () => xV,
      getUrlFromResource: () => yr,
      getWebInstrumentations: () => Hx,
      globalObject: () => Xr,
      initializeFaro: () => rZ,
      internalGlobalObjectKey: () => nr,
      isArray: () => wr,
      isBoolean: () => ar,
      isDomError: () => Ir,
      isDomException: () => vr,
      isElement: () => Jr,
      isElementDefined: () => Mr,
      Mn: () => Tr,
      isError: () => tr,
      isErrorDefined: () => Gr,
      isErrorEvent: () => er,
      isEvent: () => br,
      isEventDefined: () => cr,
      isFunction: () => fr,
      isInstanceOf: () => pr,
      isInt: () => Fr,
      isInternalFaroOnGlobalObject: () => Br,
      isMap: () => Hr,
      isMapDefined: () => qr,
      isNull: () => Lr,
      isNumber: () => Qr,
      isObject: () => Ar,
      isPrimitive: () => hr,
      isRegExp: () => Or,
      isString: () => lr,
      isSymbol: () => Cr,
      isSyntheticEvent: () => ur,
      isThenable: () => kr,
      isToString: () => Dr,
      isTypeof: () => zr,
      isUndefined: () => Kr,
      makeCoreConfig: () => hV,
      noop: () => qW,
      osMeta: () => ix,
      parseStacktrace: () => Uo,
      sdkMeta: () => jx,
      setInternalFaroOnGlobalObject: () => Er,
      transportItemTypeToBodyKey: () => oV,
      unknownString: () => to,
      userActionDataAttribute: () => im,
      userActionTimeoutDataAttribute: () => Pm
    });
    const mr = "browser",
      xr = "com.grafana.faro.session",
      Vr = 144e5,
      Zr = 9e5,
      dr = 1e3,
      Rr = Zr,
      gr = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: Rr
      };
    const Xr = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof or.g ? or.g : "undefined" !== typeof self ? self : void 0;
    const nr = "_faroInternal";

    function Sr() {
      return Xr[nr]
    }

    function Er(rr) {
      rr.config.isolate ? rr.internalLogger.debug("Skipping registering internal Faro instance on global object") : (rr.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Xr, nr, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: rr
      }))
    }

    function Br() {
      return nr in Xr
    }
    let Nr = {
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

    function Ur(rr, Wr, or, mr, xr, Vr, Zr) {
      return Wr.debug("Initializing Faro"), Nr = {
          api: Vr,
          config: or,
          instrumentations: Zr,
          internalLogger: Wr,
          metas: mr,
          pause: xr.pause,
          transports: xr,
          unpatchedConsole: rr,
          unpause: xr.unpause
        }, Er(Nr),
        function(rr) {
          if (rr.config.preventGlobalExposure) rr.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (rr.internalLogger.debug(`Registering public faro reference in the global scope using "${rr.config.globalObjectKey}" key`), rr.config.globalObjectKey in Xr) return void rr.internalLogger.warn(`Skipping global registration due to key "${rr.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Xr, rr.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: rr
            })
          }
        }(Nr), Nr
    }

    function zr(rr, Wr) {
      return typeof rr === Wr
    }

    function Dr(rr, Wr) {
      return Object.prototype.toString.call(rr) === `[object ${Wr}]`
    }

    function pr(rr, Wr) {
      try {
        return rr instanceof Wr
      } catch (or) {
        return !1
      }
    }
    const Kr = rr => zr(rr, "undefined"),
      Lr = rr => zr(rr, "null"),
      lr = rr => zr(rr, "string"),
      Qr = rr => zr(rr, "number") && !isNaN(rr) || zr(rr, "bigint"),
      Fr = rr => Qr(rr) && Number.isInteger(rr),
      ar = rr => zr(rr, "boolean"),
      Cr = rr => zr(rr, "symbol"),
      Ar = rr => !Lr(rr) && zr(rr, "object"),
      fr = rr => zr(rr, "function"),
      wr = rr => Dr(rr, "Array"),
      Or = rr => Dr(rr, "RegExp"),
      kr = rr => fr(null === rr || void 0 === rr ? void 0 : rr.then),
      hr = rr => !Ar(rr) && !fr(rr),
      cr = "undefined" !== typeof Event,
      br = rr => cr && pr(rr, Event),
      Gr = "undefined" !== typeof Error,
      tr = rr => Gr && pr(rr, Error),
      er = rr => Dr(rr, "ErrorEvent"),
      Ir = rr => Dr(rr, "DOMError"),
      vr = rr => Dr(rr, "DOMException"),
      Mr = "undefined" !== typeof Element,
      Jr = rr => Mr && pr(rr, Element),
      qr = "undefined" !== typeof Map,
      Hr = rr => qr && pr(rr, Map),
      ur = rr => Ar(rr) && "nativeEvent" in rr && "preventDefault" in rr && "stopPropagation" in rr;

    function Tr(rr) {
      return null == rr || (wr(rr) || lr(rr) ? 0 === rr.length : !!Ar(rr) && 0 === Object.keys(rr).length)
    }

    function Yr() {
      return Nr.transports.transports.flatMap((rr => rr.getIgnoreUrls()))
    }

    function sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Yr().some((Wr => rr && null != rr.match(Wr)))
    }

    function yr(rr) {
      return lr(rr) ? rr : rr instanceof URL ? rr.href : !Tr(rr) && fr(null === rr || void 0 === rr ? void 0 : rr.toString) ? rr.toString() : void 0
    }
    const ir = "sessionStorage",
      Pr = "localStorage";

    function jr(rr) {
      try {
        let Wr;
        Wr = window[rr];
        const or = "__faro_storage_test__";
        return Wr.setItem(or, or), Wr.removeItem(or), !0
      } catch (or) {
        var Wr;
        return null === (Wr = Nr.internalLogger) || void 0 === Wr || Wr.info(`Web storage of type ${rr} is not available. Reason: ${or}`), !1
      }
    }

    function rW(rr, Wr) {
      return VW(Wr) ? window[Wr].getItem(rr) : null
    }

    function WW(rr, Wr, or) {
      if (VW(or)) try {
        window[or].setItem(rr, Wr)
      } catch (mr) {}
    }

    function oW(rr, Wr) {
      VW(Wr) && window[Wr].removeItem(rr)
    }
    const mW = jr(Pr),
      xW = jr(ir);

    function VW(rr) {
      return rr === Pr ? mW : rr === ir && xW
    }

    function ZW(rr) {
      return ZW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, ZW(rr)
    }

    function dW(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != ZW(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != ZW(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == ZW(Wr) ? Wr : Wr + ""
    }

    function RW(rr, Wr, or) {
      return (Wr = dW(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function gW(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function XW(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? gW(Object(or), !0).forEach((function(Wr) {
          RW(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : gW(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }

    function nW() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Nr;
      var Wr, or, mr;
      const xr = rr.config.sessionTracking,
        Vr = null !== (Wr = null !== (or = null === xr || void 0 === xr || null === (mr = xr.sampler) || void 0 === mr ? void 0 : mr.call(xr, {
          metas: rr.metas.value
        })) && void 0 !== or ? or : null === xr || void 0 === xr ? void 0 : xr.samplingRate) && void 0 !== Wr ? Wr : 1,
        Zr = "number" === typeof Vr ? function(rr) {
          return Math.min(1, Math.max(0, rr))
        }(Vr) : 0;
      if (!(Zr > 0)) return !1;
      if (1 === Zr) return !0;
      try {
        const rr = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === rr || void 0 === rr ? void 0 : rr.getRandomValues)) {
          const Wr = new Uint32Array(1);
          return rr.getRandomValues(Wr), Wr[0] / Math.pow(2, 32) < Zr
        }
      } catch (dr) {}
      return Math.random() < Zr
    }

    function SW() {
      return Date.now()
    }

    function EW() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function BW() {
      return (new Date).toISOString()
    }

    function NW(rr) {
      return new Date(rr).toISOString()
    }
    const UW = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function zW() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Wr = new Uint32Array(rr),
        or = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === or || void 0 === or ? void 0 : or.getRandomValues) or.getRandomValues(Wr);
      else
        for (let xr = 0; xr < rr; xr++) Wr[xr] = Math.floor(4294967296 * Math.random());
      let mr = "";
      for (let xr = 0; xr < rr; xr++) mr += UW[Wr[xr] % 59];
      return mr
    }

    function DW(rr, Wr) {
      if (rr === Wr) return !0;
      if (zr(rr, "number") && isNaN(rr)) return zr(Wr, "number") && isNaN(Wr);
      const or = wr(rr),
        mr = wr(Wr);
      if (or !== mr) return !1;
      if (or && mr) {
        const or = rr.length;
        if (or !== Wr.length) return !1;
        for (let mr = or; 0 !== mr--;)
          if (!DW(rr[mr], Wr[mr])) return !1;
        return !0
      }
      const xr = Ar(rr),
        Vr = Ar(Wr);
      if (xr !== Vr) return !1;
      if (rr && Wr && xr && Vr) {
        const or = Object.keys(rr),
          mr = Object.keys(Wr);
        if (or.length !== mr.length) return !1;
        for (let rr of or)
          if (!mr.includes(rr)) return !1;
        for (let xr of or)
          if (!DW(rr[xr], Wr[xr])) return !1;
        return !0
      }
      return !1
    }
    const pW = "click",
      KW = "navigation",
      LW = "view_changed",
      lW = "session_start",
      QW = "session_resume",
      FW = "session_extend",
      aW = "service_name_override",
      CW = "route_change";

    function AW() {
      let {
        sessionId: rr,
        started: Wr,
        lastActivity: or,
        isSampled: mr = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, xr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nr;
      var Vr;
      const Zr = SW(),
        dr = null === (Vr = xr.config) || void 0 === Vr || null === (Vr = Vr.sessionTracking) || void 0 === Vr ? void 0 : Vr.generateSessionId;
      return null == rr && (rr = "function" === typeof dr ? dr() : zW()), {
        sessionId: rr,
        lastActivity: null !== or && void 0 !== or ? or : Zr,
        started: null !== Wr && void 0 !== Wr ? Wr : Zr,
        isSampled: mr
      }
    }

    function fW(rr) {
      if (null == rr) return !1;
      const Wr = SW();
      return Wr - rr.started < 144e5 && Wr - rr.lastActivity < Zr
    }

    function wW(rr) {
      let {
        fetchUserSession: Wr,
        storeUserSession: or,
        adoptSession: mr,
        updateInterval: xr = 0
      } = rr, dr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nr, Rr = 0;
      return function() {
        let {
          forceSessionExtend: rr = !1,
          refreshActivity: gr = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Xr, nr;
        if (!Wr || !or) return;
        const Sr = SW();
        if (!rr && Sr < Rr && Rr - Sr <= xr) return;
        const Er = dr.config.sessionTracking,
          Br = null === Er || void 0 === Er ? void 0 : Er.persistent;
        if (Br && !mW || !Br && !xW) return;
        const Nr = Wr();
        if (Rr = Math.min(Sr + xr, (null !== (Xr = null === Nr || void 0 === Nr ? void 0 : Nr.started) && void 0 !== Xr ? Xr : Sr) + Vr, (null !== (nr = null === Nr || void 0 === Nr ? void 0 : Nr.lastActivity) && void 0 !== nr ? nr : Sr) + Zr), !1 === rr && fW(Nr)) {
          var Ur;
          gr && or(XW(XW({}, Nr), {}, {
            lastActivity: Sr
          }));
          const rr = null === (Ur = dr.metas.value.session) || void 0 === Ur ? void 0 : Ur.id;
          null != mr && null != Nr.sessionMeta && Nr.sessionId !== rr && mr(Nr.sessionMeta)
        } else {
          var zr, Dr, pr;
          let rr = kW(AW({
            isSampled: nW(dr)
          }, dr), Nr, dr);
          Rr = Sr + xr, or(rr), null === (zr = dr.api) || void 0 === zr || zr.setSession(rr.sessionMeta), null === Er || void 0 === Er || null === (Dr = Er.onSessionChange) || void 0 === Dr || Dr.call(Er, null !== (pr = null === Nr || void 0 === Nr ? void 0 : Nr.sessionMeta) && void 0 !== pr ? pr : null, rr.sessionMeta)
        }
      }
    }

    function OW(rr) {
      let Wr, {
          fetchUserSession: or,
          storeUserSession: mr,
          updateInterval: xr = 0
        } = rr,
        Vr = 0;
      return rr => {
        const Zr = SW();
        if (rr === Wr && Zr < Vr && Vr - Zr <= xr) return;
        Wr = rr, Vr = Zr + xr;
        const dr = or();
        (null === dr || void 0 === dr ? void 0 : dr.sessionId) === rr && fW(dr) && mr(XW(XW({}, dr), {}, {
          lastActivity: Zr
        }))
      }
    }

    function kW(rr, Wr) {
      let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nr;
      var mr, xr, Vr, Zr, dr, Rr;
      const gr = XW(XW({}, rr), {}, {
          sessionMeta: {
            id: rr.sessionId,
            attributes: cW(XW(XW(XW({}, null === (mr = or.config.sessionTracking) || void 0 === mr || null === (mr = mr.session) || void 0 === mr ? void 0 : mr.attributes), null !== (xr = null === (Vr = or.metas.value.session) || void 0 === Vr ? void 0 : Vr.attributes) && void 0 !== xr ? xr : {}), {}, {
              isSampled: rr.isSampled.toString()
            }))
          }
        }),
        Xr = null !== (Zr = null === (dr = or.metas.value.session) || void 0 === dr ? void 0 : dr.overrides) && void 0 !== Zr ? Zr : null === Wr || void 0 === Wr || null === (Rr = Wr.sessionMeta) || void 0 === Rr ? void 0 : Rr.overrides;
      Tr(Xr) || (gr.sessionMeta.overrides = Xr);
      const nr = null === Wr || void 0 === Wr ? void 0 : Wr.sessionId;
      return null != nr && (gr.sessionMeta.attributes.previousSession = nr), gr
    }

    function hW(rr) {
      let {
        fetchUserSession: Wr,
        storeUserSession: or
      } = rr, mr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nr, xr = !1;
      return function(rr) {
        if (xr) return;
        const Vr = rr.session,
          Zr = Wr();
        let dr = null === Vr || void 0 === Vr ? void 0 : Vr.id;
        const Rr = null === Vr || void 0 === Vr ? void 0 : Vr.attributes,
          gr = null === Vr || void 0 === Vr ? void 0 : Vr.overrides,
          Xr = null === Zr || void 0 === Zr ? void 0 : Zr.sessionMeta,
          nr = null === Xr || void 0 === Xr ? void 0 : Xr.overrides,
          Sr = !!gr && !DW(gr, nr),
          Er = !!Rr && !DW(Rr, null === Xr || void 0 === Xr ? void 0 : Xr.attributes);
        if (Vr && dr !== (null === Zr || void 0 === Zr ? void 0 : Zr.sessionId) || Er || Sr) {
          var Br, Nr;
          const rr = null != Zr && dr === Zr.sessionId,
            Wr = kW(rr ? Zr : AW({
              sessionId: dr,
              isSampled: nW(mr)
            }, mr), Zr, mr),
            Vr = null === Zr || void 0 === Zr || null === (Br = Zr.sessionMeta) || void 0 === Br || null === (Br = Br.attributes) || void 0 === Br ? void 0 : Br.previousSession;
          rr && null != Vr && Vr !== Wr.sessionId && (Wr.sessionMeta.attributes.previousSession = Vr), (null === (Nr = Wr.sessionMeta.attributes) || void 0 === Nr ? void 0 : Nr.previousSession) === Wr.sessionId && delete Wr.sessionMeta.attributes.previousSession, or(Wr),
            function(rr, Wr) {
              let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var xr, Vr, Zr;
              if (!Wr) return;
              const dr = or.serviceName,
                Rr = null !== (xr = null !== (Vr = mr.serviceName) && void 0 !== Vr ? Vr : null === (Zr = rr.metas.value.app) || void 0 === Zr ? void 0 : Zr.name) && void 0 !== xr ? xr : "";
              dr && dr !== Rr && rr.api.pushEvent(aW, {
                serviceName: dr,
                previousServiceName: Rr
              })
            }(mr, Sr, gr, nr), xr = !0;
          try {
            mr.api.setSession(Wr.sessionMeta)
          } finally {
            xr = !1
          }
        }
      }
    }

    function cW(rr) {
      const Wr = {};
      for (const or of Object.keys(rr)) {
        const mr = rr[or];
        void 0 !== mr && (Wr[or] = mr)
      }
      return Wr
    }

    function bW() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== rr && void 0 !== rr ? rr : {}, function() {
        const rr = new WeakSet;
        return function(Wr, or) {
          if (Ar(or) && null !== or) {
            if (rr.has(or)) return null;
            rr.add(or)
          }
          return or
        }
      }())
    }

    function GW() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Wr = {};
      for (const [or, mr] of Object.entries(rr)) Wr[or] = Ar(mr) && null !== mr ? bW(mr) : String(mr);
      return Wr
    }
    var tW = class rr {
      constructor() {
        var Wr = this;
        let or = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Nr;
        this.context = or, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = rr => {
          this.adopting = !0;
          try {
            var Wr;
            null === (Wr = this.context.api) || void 0 === Wr || Wr.setSession(rr)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: rr = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Wr.updateUserSession({
            refreshActivity: rr
          })
        }, this.recordActivity = OW({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession,
          updateInterval: dr
        }), this.updateUserSession = wW({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: dr
        }, or), this.init()
      }
      static removeUserSession() {
        oW(xr, rr.storageTypeLocal)
      }
      static storeUserSession(Wr) {
        WW(xr, bW(Wr), rr.storageTypeLocal)
      }
      static fetchUserSession() {
        const Wr = rW(xr, rr.storageTypeLocal);
        return Wr ? JSON.parse(Wr) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var rr;
            this.updateSession({
              refreshActivity: !1
            });
            const Wr = null === (rr = this.context.api) || void 0 === rr || null === (rr = rr.getSession()) || void 0 === rr ? void 0 : rr.id;
            Wr && this.recordActivity(Wr)
          }
        })), this.context.metas.addListener(hW({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession
        }, this.context))
      }
    };
    tW.storageTypeLocal = Pr;
    var eW = class rr {
      constructor() {
        var Wr = this;
        let or = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Nr;
        this.context = or, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: rr = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Wr.updateUserSession({
            refreshActivity: rr
          })
        }, this.recordActivity = OW({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession,
          updateInterval: dr
        }), this.updateUserSession = wW({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession,
          updateInterval: dr
        }, or), this.init()
      }
      static removeUserSession() {
        oW(xr, rr.storageTypeSession)
      }
      static storeUserSession(Wr) {
        WW(xr, bW(Wr), rr.storageTypeSession)
      }
      static fetchUserSession() {
        const Wr = rW(xr, rr.storageTypeSession);
        return Wr ? JSON.parse(Wr) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var rr;
            this.updateSession({
              refreshActivity: !1
            });
            const Wr = null === (rr = this.context.api) || void 0 === rr || null === (rr = rr.getSession()) || void 0 === rr ? void 0 : rr.id;
            Wr && this.recordActivity(Wr)
          }
        })), this.context.metas.addListener(hW({
          fetchUserSession: rr.fetchUserSession,
          storeUserSession: rr.storeUserSession
        }, this.context))
      }
    };
    eW.storageTypeSession = ir;
    const IW = new WeakMap;

    function vW(rr) {
      let Wr = IW.get(rr);
      if (!Wr) {
        let or = [],
          mr = [];
        Wr = {
          addSessionUpdateListener: rr => {
            or.push(rr)
          },
          removeSessionUpdateListener: rr => {
            or = or.filter((Wr => Wr !== rr))
          },
          notifySessionUpdate: rr => {
            or.forEach((Wr => Wr(rr)))
          },
          shouldCapture: () => mr.every((rr => rr())),
          addCaptureFilter: rr => {
            mr.push(rr)
          },
          removeCaptureFilter: rr => {
            mr = mr.filter((Wr => Wr !== rr))
          }
        }, IW.set(rr, Wr)
      }
      return Wr
    }
    var MW = class {
      constructor(rr, Wr, or) {
        this.metas = rr, this.transports = Wr, this.onActivate = or, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = rr => {
          var Wr, or, mr;
          const xr = this.pending;
          var Vr, Zr;
          if ("overrides" === rr.type) return void(this.pending = {
            reset: null !== (Vr = null === xr || void 0 === xr ? void 0 : xr.reset) && void 0 !== Vr && Vr,
            inheritOverrides: null === (Zr = null === xr || void 0 === xr ? void 0 : xr.inheritOverrides) || void 0 === Zr || Zr,
            session: XW(XW({}, null === xr || void 0 === xr ? void 0 : xr.session), {}, {
              overrides: XW(XW({}, null === xr || void 0 === xr ? void 0 : xr.session.overrides), rr.overrides)
            })
          });
          const dr = rr.session,
            Rr = Tr(dr) || null != dr && "id" in dr && !dr.id,
            gr = null !== (Wr = null === dr || void 0 === dr ? void 0 : dr.overrides) && void 0 !== Wr ? Wr : null === xr || void 0 === xr ? void 0 : xr.session.overrides;
          this.pending = {
            reset: Rr || !(null === dr || void 0 === dr ? void 0 : dr.id) && null !== (or = null === xr || void 0 === xr ? void 0 : xr.reset) && void 0 !== or && or,
            inheritOverrides: !(!rr.overrides && void 0 !== (null === dr || void 0 === dr ? void 0 : dr.overrides)) && (null === (mr = null === xr || void 0 === xr ? void 0 : xr.inheritOverrides) || void 0 === mr || mr),
            session: {
              id: null === dr || void 0 === dr ? void 0 : dr.id,
              attributes: (null === dr || void 0 === dr ? void 0 : dr.attributes) && XW({}, dr.attributes),
              overrides: rr.overrides ? XW(XW({}, null === xr || void 0 === xr ? void 0 : xr.session.overrides), rr.overrides) : gr && XW({}, gr)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var rr, Wr;
        this.waiting = !0, vW(this.metas).addSessionUpdateListener(this.recordUpdate), vW(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (rr = (Wr = this.metas).addCaptureListener) || void 0 === rr || rr.call(Wr, this.activate), this.activate()
      }
      destroy() {
        var rr, Wr;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), vW(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (rr = (Wr = this.metas).removeCaptureListener) || void 0 === rr || rr.call(Wr, this.activate), vW(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function JW(rr) {
      return (null === rr || void 0 === rr ? void 0 : rr.persistent) ? tW : eW
    }

    function qW() {}
    let HW = function(rr) {
      return rr[rr.OFF = 0] = "OFF", rr[rr.ERROR = 1] = "ERROR", rr[rr.WARN = 2] = "WARN", rr[rr.INFO = 3] = "INFO", rr[rr.VERBOSE = 4] = "VERBOSE", rr
    }({});
    const uW = {
        debug: qW,
        error: qW,
        info: qW,
        prefix: "Faro",
        warn: qW
      },
      TW = 1;

    function YW(rr) {
      return YW = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(rr) {
        return typeof rr
      } : function(rr) {
        return rr && "function" == typeof Symbol && rr.constructor === Symbol && rr !== Symbol.prototype ? "symbol" : typeof rr
      }, YW(rr)
    }

    function sW(rr) {
      var Wr = function(rr, Wr) {
        if ("object" != YW(rr) || !rr) return rr;
        var or = rr[Symbol.toPrimitive];
        if (void 0 !== or) {
          var mr = or.call(rr, Wr || "default");
          if ("object" != YW(mr)) return mr;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Wr ? String : Number)(rr)
      }(rr, "string");
      return "symbol" == YW(Wr) ? Wr : Wr + ""
    }

    function yW(rr, Wr, or) {
      return (Wr = sW(Wr)) in rr ? Object.defineProperty(rr, Wr, {
        value: or,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : rr[Wr] = or, rr
    }

    function iW(rr, Wr) {
      var or = Object.keys(rr);
      if (Object.getOwnPropertySymbols) {
        var mr = Object.getOwnPropertySymbols(rr);
        Wr && (mr = mr.filter((function(Wr) {
          return Object.getOwnPropertyDescriptor(rr, Wr).enumerable
        }))), or.push.apply(or, mr)
      }
      return or
    }

    function PW(rr) {
      for (var Wr = 1; Wr < arguments.length; Wr++) {
        var or = null != arguments[Wr] ? arguments[Wr] : {};
        Wr % 2 ? iW(Object(or), !0).forEach((function(Wr) {
          yW(rr, Wr, or[Wr])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(rr, Object.getOwnPropertyDescriptors(or)) : iW(Object(or)).forEach((function(Wr) {
          Object.defineProperty(rr, Wr, Object.getOwnPropertyDescriptor(or, Wr))
        }))
      }
      return rr
    }
    const jW = PW({}, console);
    var ro = class {
        constructor() {
          this.unpatchedConsole = jW, this.internalLogger = uW, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
          this.internalLogger.debug(`${this.name}\n`, ...Wr)
        }
        logInfo() {
          for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
          this.internalLogger.info(`${this.name}\n`, ...Wr)
        }
        logWarn() {
          for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
          this.internalLogger.warn(`${this.name}\n`, ...Wr)
        }
        logError() {
          for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
          this.internalLogger.error(`${this.name}\n`, ...Wr)
        }
      },
      Wo = class extends ro {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const oo = "2.12.1";
    var mo = class extends Wo {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = oo, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(rr) {
        var Wr;
        const or = rr.session;
        if (or && or.id !== (null === (Wr = this.notifiedSession) || void 0 === Wr ? void 0 : Wr.id)) {
          var mr;
          if (this.isAdoptingSession()) return void(this.notifiedSession = or);
          if (this.notifiedSession && this.notifiedSession.id === (null === (mr = or.attributes) || void 0 === mr ? void 0 : mr.previousSession)) return this.api.pushEvent(FW, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = or);
          this.notifiedSession = or, this.api.pushEvent(lW, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(rr, Wr, or) {
        const mr = null === or || void 0 === or ? void 0 : or.session;
        let xr, Vr, Zr = rr.fetchUserSession();
        if (Wr.persistent && Wr.maxSessionPersistenceTime && Zr) {
          const rr = SW();
          Zr.lastActivity < rr - Wr.maxSessionPersistenceTime && (tW.removeUserSession(), Zr = null)
        }
        const dr = fW(Zr);
        if ((null === or || void 0 === or ? void 0 : or.reset) || !dr || (null === mr || void 0 === mr ? void 0 : mr.id) && mr.id !== (null === Zr || void 0 === Zr ? void 0 : Zr.sessionId)) {
          var Rr, gr, Xr, nr, Sr, Er;
          Vr = AW({
            sessionId: (null === or || void 0 === or ? void 0 : or.reset) ? void 0 : null !== (Rr = null === mr || void 0 === mr ? void 0 : mr.id) && void 0 !== Rr ? Rr : null === (gr = Wr.session) || void 0 === gr ? void 0 : gr.id,
            isSampled: nW(this)
          }, this);
          const rr = Vr.sessionId,
            Br = or && dr ? null === Zr || void 0 === Zr || null === (Xr = Zr.sessionMeta) || void 0 === Xr ? void 0 : Xr.overrides : void 0,
            Nr = Br ? XW(XW({}, null === (nr = Wr.session) || void 0 === nr ? void 0 : nr.overrides), Br) : null === (Sr = Wr.session) || void 0 === Sr ? void 0 : Sr.overrides;
          Vr.sessionMeta = XW({
            id: rr,
            attributes: XW({
              isSampled: Vr.isSampled.toString()
            }, null === (Er = Wr.session) || void 0 === Er ? void 0 : Er.attributes)
          }, Nr ? {
            overrides: Nr
          } : {}), xr = lW
        } else {
          var Br, Nr;
          const rr = null === Zr || void 0 === Zr ? void 0 : Zr.sessionId;
          Vr = AW({
            sessionId: rr,
            isSampled: Zr.isSampled || !1,
            started: null === Zr || void 0 === Zr ? void 0 : Zr.started
          }, this);
          const or = null === Zr || void 0 === Zr ? void 0 : Zr.sessionMeta,
            mr = XW(XW({}, null === (Br = Wr.session) || void 0 === Br ? void 0 : Br.overrides), null === or || void 0 === or ? void 0 : or.overrides);
          Vr.sessionMeta = XW(XW({}, Wr.session), {}, {
            id: rr,
            attributes: XW(XW(XW({}, null === (Nr = Wr.session) || void 0 === Nr ? void 0 : Nr.attributes), null === or || void 0 === or ? void 0 : or.attributes), {}, {
              isSampled: Vr.isSampled.toString()
            }),
            overrides: mr
          }), xr = QW
        }
        var Ur;
        if (mr && (Vr.sessionMeta = XW(XW({}, Vr.sessionMeta), {}, {
            attributes: XW(XW(XW({}, null === (Ur = Vr.sessionMeta) || void 0 === Ur ? void 0 : Ur.attributes), mr.attributes), {}, {
              isSampled: Vr.isSampled.toString()
            })
          }), mr.overrides)) {
          const rr = (null === or || void 0 === or ? void 0 : or.inheritOverrides) ? XW(XW({}, Vr.sessionMeta.overrides), mr.overrides) : mr.overrides;
          Object.keys(rr).length > 0 ? Vr.sessionMeta.overrides = rr : delete Vr.sessionMeta.overrides
        }
        return {
          initialSession: Vr,
          lifecycleType: xr
        }
      }
      registerBeforeSendHook(rr) {
        var Wr;
        this.beforeSendHook = Wr => {
          var or, mr;
          const xr = null === (or = Wr.meta.session) || void 0 === or ? void 0 : or.id;
          xr && !this.transports.isPaused() && rr(xr);
          const Vr = null === (mr = Wr.meta.session) || void 0 === mr ? void 0 : mr.attributes;
          if (Vr && "true" === (null === Vr || void 0 === Vr ? void 0 : Vr.isSampled)) {
            var Zr;
            let rr = JSON.parse(JSON.stringify(Wr));
            const or = null === (Zr = rr.meta.session) || void 0 === Zr ? void 0 : Zr.attributes;
            var dr;
            if (null === or || void 0 === or || delete or.isSampled, 0 === Object.keys(null !== or && void 0 !== or ? or : {}).length) null === (dr = rr.meta.session) || void 0 === dr || delete dr.attributes;
            return rr
          }
          return null
        }, null === (Wr = this.transports) || void 0 === Wr || Wr.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var rr;
        this.logDebug("init session instrumentation");
        const Wr = document.prerendering;
        var or;
        if ((null === (rr = this.config.sessionTracking) || void 0 === rr ? void 0 : rr.enabled) && (Wr || this.prerenderSession)) return null !== (or = this.prerenderSession) && void 0 !== or || (this.prerenderSession = new MW(this.metas, this.transports, (rr => {
          this.prerenderSession = void 0, this.initializeSession(rr)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(rr) {
        const Wr = this.config.sessionTracking;
        if (null === Wr || void 0 === Wr ? void 0 : Wr.enabled) {
          var or, mr;
          const xr = JW(Wr),
            Vr = new xr(this);
          this.isAdoptingSession = Vr.isAdopting, this.registerBeforeSendHook(Vr.recordActivity);
          const {
            initialSession: Zr,
            lifecycleType: dr
          } = this.createInitialSession(xr, Wr, rr);
          xr.storeUserSession(Zr);
          const Rr = Zr.sessionMeta;
          this.notifiedSession = Rr, this.api.setSession(Rr), this.captureListener = () => {
            this.transports.isPaused() || Vr.updateSession({
              refreshActivity: !1
            })
          }, null === (or = (mr = this.metas).addCaptureListener) || void 0 === or || or.call(mr, this.captureListener), dr === lW && this.api.pushEvent(lW, {}, void 0, {
            skipDedupe: !0
          }), dr === QW && this.api.pushEvent(QW, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var rr, Wr, or;
        (null === (rr = this.prerenderSession) || void 0 === rr || rr.destroy(), this.captureListener) && (null === (Wr = (or = this.metas).removeCaptureListener) || void 0 === Wr || Wr.call(or, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function xo(rr, Wr, or, mr) {
      const xr = {
        filename: rr || document.location.href,
        function: Wr || "?"
      };
      return void 0 !== or && (xr.lineno = or), void 0 !== mr && (xr.colno = mr), xr
    }
    const Vo = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Zo = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      Ro = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      go = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      Xo = "safari-extension",
      no = "safari-web-extension",
      So = /Minified React error #\d+;/i;

    function Eo(rr, Wr) {
      const or = null === rr || void 0 === rr ? void 0 : rr.includes(Xo),
        mr = !or && (null === rr || void 0 === rr ? void 0 : rr.includes("safari-web-extension"));
      return or || mr ? [(null === rr || void 0 === rr ? void 0 : rr.includes("@")) ? rr.split("@")[0] : rr, or ? `${Xo}:${Wr}` : `${no}:${Wr}`] : [rr, Wr]
    }
    const Bo = 1024;

    function No(rr) {
      let Wr = [];
      rr.stacktrace ? Wr = rr.stacktrace.split("\n").filter(((rr, Wr) => Wr % 2 === 0)) : rr.stack && (Wr = rr.stack.split("\n"));
      const or = Wr.reduce(((Wr, or, mr) => {
        if (or.length > Bo) return Wr;
        let xr, Vr, Zr, dr, Rr;
        if (xr = Vo.exec(or)) {
          if (Vr = xr[1], Zr = xr[2], dr = xr[3], Rr = xr[4], null === Zr || void 0 === Zr ? void 0 : Zr.startsWith("eval")) {
            const rr = Zo.exec(Zr);
            rr && (Zr = rr[1], dr = rr[2], Rr = rr[3])
          }
          Zr = (null === Zr || void 0 === Zr ? void 0 : Zr.startsWith("address at ")) ? Zr.substring(11) : Zr, [Vr, Zr] = Eo(Vr, Zr)
        } else if (xr = Ro.exec(or)) {
          if (Vr = xr[1], Zr = xr[3], dr = xr[4], Rr = xr[5], Zr && Zr.includes(" > eval")) {
            const rr = go.exec(Zr);
            rr && (Vr = Vr || "eval", Zr = rr[1], dr = rr[2])
          } else 0 === mr && !Rr && Qr(rr.columnNumber) && (Rr = String(rr.columnNumber + 1));
          [Vr, Zr] = Eo(Vr, Zr)
        }
        return (Zr || Vr) && Wr.push(xo(Zr, Vr, dr ? Number(dr) : void 0, Rr ? Number(Rr) : void 0)), Wr
      }), []);
      return So.test(rr.message) ? or.slice(1) : or
    }

    function Uo(rr) {
      return {
        frames: No(rr)
      }
    }
    const zo = "http-request-start",
      Do = "http-request-end";
    var po = class rr {
      constructor() {
        this.subscribers = []
      }
      subscribe(rr) {
        return this.subscribers.push(rr), {
          unsubscribe: () => this.unsubscribe(rr)
        }
      }
      unsubscribe(rr) {
        this.subscribers = this.subscribers.filter((Wr => Wr !== rr))
      }
      notify(rr) {
        this.subscribers.forEach((Wr => Wr(rr)))
      }
      first() {
        const Wr = new rr,
          or = rr => {
            Wr.notify(rr), mr.unsubscribe()
          },
          mr = this.subscribe(or),
          xr = Wr.unsubscribe.bind(Wr);
        return this.withUnsubscribeOverride(Wr, xr, or)
      }
      takeWhile(Wr) {
        const or = new rr,
          mr = rr => {
            Wr(rr) ? or.notify(rr) : or.unsubscribe(mr)
          };
        this.subscribe(mr);
        const xr = or.unsubscribe.bind(or);
        return this.withUnsubscribeOverride(or, xr, mr)
      }
      filter(Wr) {
        const or = new rr,
          mr = rr => {
            Wr(rr) && or.notify(rr)
          };
        this.subscribe(mr);
        const xr = or.unsubscribe.bind(or);
        return this.withUnsubscribeOverride(or, xr, mr)
      }
      merge() {
        const Wr = new rr,
          or = [];
        for (var mr = arguments.length, xr = new Array(mr), Vr = 0; Vr < mr; Vr++) xr[Vr] = arguments[Vr];
        xr.forEach((rr => {
          const mr = rr.subscribe((rr => {
            Wr.notify(rr)
          }));
          or.push(mr)
        }));
        const Zr = Wr.unsubscribeAll.bind(Wr);
        return Wr.unsubscribe = () => {
          or.forEach((rr => rr.unsubscribe())), Zr()
        }, Wr
      }
      withUnsubscribeOverride(rr, Wr, or) {
        return rr.unsubscribe = rr => {
          Wr(rr), this.unsubscribe(or)
        }, rr
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Ko = function(rr) {
      return rr.TRACE = "trace", rr.DEBUG = "debug", rr.INFO = "info", rr.LOG = "log", rr.WARN = "warn", rr.ERROR = "error", rr
    }({});
    const Lo = "log",
      Qo = ["trace", "debug", "info", "log", "warn", "error"];
    let Fo, ao = !1;
    const Co = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Ao = "Error",
      fo = rr => rr.map((rr => Ar(rr) ? bW(rr) : String(rr))).join(" ");

    function wo(rr) {
      let Wr, or, mr, xr, Vr = [];
      if (er(rr) && rr.error) Wr = rr.error.message, or = rr.error.name, Vr = No(rr.error);
      else if ((mr = Ir(rr)) || vr(rr)) {
        const {
          name: xr,
          message: Vr
        } = rr;
        or = null !== xr && void 0 !== xr ? xr : mr ? "DOMError" : "DOMException", Wr = Vr ? `${or}: ${Vr}` : or
      } else tr(rr) ? (or = rr.name, Wr = rr.message, Vr = No(rr)) : (Ar(rr) || (xr = br(rr))) && (or = xr ? rr.constructor.name : void 0, Wr = `Non-Error exception captured with keys: ${Object.keys(rr)}`);
      return [Wr, or, Vr]
    }

    function Oo(rr) {
      const [Wr, or, mr, xr, Vr] = rr;
      let Zr, dr, Rr = [];
      const gr = lr(Wr),
        Xr = xo(or, "?", mr, xr);
      return Vr || !gr ? ([Zr, dr, Rr] = wo(null !== Vr && void 0 !== Vr ? Vr : Wr), 0 === Rr.length && (Rr = [Xr])) : gr && ([Zr, dr] = function(rr) {
        var Wr, or;
        const mr = rr.match(Co),
          xr = null !== (Wr = null === mr || void 0 === mr ? void 0 : mr[1]) && void 0 !== Wr ? Wr : Ao;
        return [null !== (or = null === mr || void 0 === mr ? void 0 : mr[2]) && void 0 !== or ? or : rr, xr]
      }(Wr), Rr = [Xr]), {
        value: Zr,
        type: dr,
        stackFrames: Rr
      }
    }

    function ko(rr, Wr) {
      return tr(rr[0]) ? Oo(rr) : {
        value: Wr(rr)
      }
    }
    const ho = rr => rr.map((rr => {
      try {
        return String(rr)
      } catch (Wr) {
        return ""
      }
    })).join(" ");
    var co = class rr extends Wo {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = oo, this.errorSerializer = ho
      }
      initialize() {
        var Wr, or;
        const mr = this.config.consoleInstrumentation,
          xr = (null === mr || void 0 === mr ? void 0 : mr.serializeErrors) || !!(null === mr || void 0 === mr ? void 0 : mr.errorSerializer);
        this.errorSerializer = xr ? null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.errorSerializer) && void 0 !== Wr ? Wr : fo : ho;
        const Vr = null !== (or = null === mr || void 0 === mr ? void 0 : mr.disabledLevels) && void 0 !== or ? or : rr.defaultDisabledLevels,
          Zr = function(rr) {
            if (Fo || (Fo = new po), !ao) {
              const Wr = null !== rr && void 0 !== rr ? rr : jW;
              Qo.forEach((rr => {
                console[rr] = function() {
                  for (var or, mr = arguments.length, xr = new Array(mr), Vr = 0; Vr < mr; Vr++) xr[Vr] = arguments[Vr];
                  Fo.notify({
                    type: "console",
                    level: rr,
                    args: xr
                  }), null === (or = Wr[rr]) || void 0 === or || or.apply(console, xr)
                }
              })), ao = !0
            }
            return Fo
          }(this.unpatchedConsole);
        this.subscription = Zr.subscribe((Wr => {
          let {
            level: or,
            args: xr
          } = Wr;
          if (!Vr.includes(or)) try {
            if (or !== Ko.ERROR || (null === mr || void 0 === mr ? void 0 : mr.consoleErrorAsLog))
              if (or === Ko.ERROR && (null === mr || void 0 === mr ? void 0 : mr.consoleErrorAsLog)) {
                const {
                  value: Wr,
                  type: mr,
                  stackFrames: Vr
                } = ko(xr, this.errorSerializer);
                this.api.pushLog(Wr ? [rr.consoleErrorPrefix + Wr] : xr, {
                  level: or,
                  context: {
                    value: null !== Wr && void 0 !== Wr ? Wr : "",
                    type: null !== mr && void 0 !== mr ? mr : "",
                    stackFrames: (null === Vr || void 0 === Vr ? void 0 : Vr.length) ? fo(Vr) : ""
                  }
                })
              } else this.api.pushLog(xr, {
                level: or
              });
            else {
              const {
                value: Wr,
                type: or,
                stackFrames: mr
              } = ko(xr, this.errorSerializer);
              if (Wr && !or && !mr) return void this.api.pushError(new Error(rr.consoleErrorPrefix + Wr));
              this.api.pushError(new Error(rr.consoleErrorPrefix + Wr), {
                type: or,
                stackFrames: mr
              })
            }
          } catch (Zr) {
            this.logError(Zr)
          }
        }))
      }
      destroy() {
        var rr;
        null === (rr = this.subscription) || void 0 === rr || rr.unsubscribe(), this.subscription = void 0
      }
    };
    co.defaultDisabledLevels = [Ko.DEBUG, Ko.TRACE, Ko.LOG], co.consoleErrorPrefix = "console.error: ";
    const bo = [];
    var Go = class extends Wo {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = oo
      }
      initialize() {
        this.logDebug("Initializing"),
          function(rr) {
            const Wr = window.onerror;
            window.onerror = function() {
              for (var or = arguments.length, mr = new Array(or), xr = 0; xr < or; xr++) mr[xr] = arguments[xr];
              try {
                const {
                  value: Wr,
                  type: or,
                  stackFrames: xr
                } = Oo(mr), Vr = mr[4];
                if (Wr) {
                  const mr = {
                    type: or,
                    stackFrames: xr
                  };
                  null != Vr && (mr.originalError = Vr), rr.pushError(new Error(Wr), mr)
                }
              } finally {
                null === Wr || void 0 === Wr || Wr.apply(window, mr)
              }
            }
          }(this.api),
          function(rr) {
            const Wr = Wr => {
              var or;
              let mr, xr, Vr = Wr;
              if (Vr.reason) Vr = Wr.reason;
              else if (null === (or = Wr.detail) || void 0 === or ? void 0 : or.reason) {
                var Zr;
                Vr = null === (Zr = Wr.detail) || void 0 === Zr ? void 0 : Zr.reason
              }
              let dr = [];
              hr(Vr) ? (mr = `Non-Error promise rejection captured with value: ${String(Vr)}`, xr = "UnhandledRejection") : [mr, xr, dr] = wo(Vr), mr && rr.pushError(new Error(mr), {
                type: xr,
                stackFrames: dr
              })
            };
            window.addEventListener("unhandledrejection", Wr), bo.push(Wr)
          }(this.api)
      }
    };
    const to = "unknown";
    var eo = class extends Wo {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = oo, this.waitingForActivation = !1, this.sendViewChangedEvent = rr => {
          var Wr;
          if (this.waitingForActivation || document.prerendering) return;
          const or = rr.view;
          if (or && or.name !== (null === (Wr = this.notifiedView) || void 0 === Wr ? void 0 : Wr.name)) {
            var mr, xr, Vr;
            const rr = null !== (mr = null === (xr = this.notifiedView) || void 0 === xr ? void 0 : xr.name) && void 0 !== mr ? mr : to;
            this.notifiedView = or, this.api.pushEvent(LW, {
              fromView: rr,
              toView: null !== (Vr = or.name) && void 0 !== Vr ? Vr : to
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
    class Io {
      t;
      o = 0;
      i = [];
      l(rr) {
        if (rr.hadRecentInput) return;
        const Wr = this.i[0],
          or = this.i.at(-1);
        this.o && Wr && or && rr.startTime - or.startTime < 1e3 && rr.startTime - Wr.startTime < 5e3 ? (this.o += rr.value, this.i.push(rr)) : (this.o = rr.value, this.i = [rr]), this.t?.(rr)
      }
    }
    const vo = () => {
        const rr = performance.getEntriesByType("navigation")[0];
        if (rr && rr.responseStart > 0 && rr.responseStart < performance.now()) return rr
      },
      Mo = rr => {
        if ("loading" === document.readyState) return "loading";
        const Wr = vo();
        if (Wr) {
          if (rr < Wr.domInteractive) return "loading";
          if (0 === Wr.domContentLoadedEventStart || rr < Wr.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Wr.domComplete || rr < Wr.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Jo = rr => {
        const Wr = rr.nodeName;
        return 1 === rr.nodeType ? Wr.toLowerCase() : Wr.toUpperCase().replace(/^#/, "")
      },
      qo = rr => {
        let Wr = "";
        try {
          for (; 9 !== rr?.nodeType;) {
            const or = rr,
              mr = or.id ? "#" + or.id : [Jo(or), ...Array.from(or.classList ?? []).sort()].join(".");
            if (Wr.length + mr.length > 99) return Wr || mr;
            if (Wr = Wr ? mr + ">" + Wr : mr, or.id) break;
            rr = or.parentNode
          }
        } catch {}
        return Wr
      },
      Ho = new WeakMap;

    function uo(rr, Wr) {
      let or = Ho.get(Wr);
      return or || (or = new WeakMap, Ho.set(Wr, or)), or.get(rr) || or.set(rr, new Wr), or.get(rr)
    }
    let To = -1;
    const Yo = () => To,
      so = rr => {
        addEventListener("pageshow", (Wr => {
          Wr.persisted && (To = Wr.timeStamp, rr(Wr))
        }), !0)
      },
      yo = (rr, Wr, or, mr) => {
        let xr, Vr;
        return Zr => {
          Wr.value >= 0 && (Zr || mr) && (Vr = Wr.value - (xr ?? 0), (Vr || void 0 === xr) && (xr = Wr.value, Wr.delta = Vr, Wr.rating = ((rr, Wr) => rr > Wr[1] ? "poor" : rr > Wr[0] ? "needs-improvement" : "good")(Wr.value, or), rr(Wr)))
        }
      },
      io = rr => {
        requestAnimationFrame((() => requestAnimationFrame((() => rr()))))
      },
      Po = () => vo()?.activationStart ?? 0;
    let jo = -1;
    const rm = new Set,
      Wm = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      om = rr => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === rr.type)
            for (const rr of rm) rr();
          isFinite(jo) || (jo = "visibilitychange" === rr.type ? rr.timeStamp : 0, removeEventListener("prerenderingchange", om, !0))
        }
      },
      mm = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (jo = 1 / 0), jo < 0) {
          const rr = Po(),
            Wr = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Wr => "hidden" === Wr.name && Wr.startTime >= rr))?.startTime;
          jo = Wr ?? Wm(), addEventListener("visibilitychange", om, !0), addEventListener("prerenderingchange", om, !0), so((() => {
            setTimeout((() => {
              jo = Wm()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return jo
          },
          onHidden(rr) {
            rm.add(rr)
          }
        }
      },
      xm = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          or = arguments.length > 2 ? arguments[2] : void 0,
          mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          xr = arguments.length > 4 ? arguments[4] : void 0,
          Vr = arguments.length > 5 ? arguments[5] : void 0,
          Zr = arguments.length > 6 ? arguments[6] : void 0;
        const dr = vo(),
          Rr = dr?.navigationId || 0;
        let gr = "navigate";
        return or ? gr = or : Yo() >= 0 ? gr = "back-forward-cache" : dr && (document.prerendering || Po() > 0 ? gr = "prerender" : document.wasDiscarded ? gr = "restore" : dr.type && (gr = dr.type.replace(/_/g, "-"))), {
          name: rr,
          value: Wr,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: gr,
          navigationId: mr || Rr,
          navigationInteractionId: xr,
          navigationURL: Vr || dr?.name,
          navigationStartTime: Zr || 0
        }
      },
      Vm = function(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const mr = rr.filter((rr => PerformanceObserver.supportedEntryTypes.includes(rr)));
          if (mr.length > 0) {
            const rr = new PerformanceObserver((rr => {
              queueMicrotask((() => {
                const or = rr.getEntries();
                mr.length > 1 && or.sort(((rr, Wr) => rr.startTime + rr.duration - (Wr.startTime + Wr.duration))), Wr(or)
              }))
            }));
            for (const Wr of mr) rr.observe({
              type: Wr,
              buffered: !0,
              ...or
            });
            return rr
          }
        } catch {}
      },
      Zm = rr => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && rr && rr.reportSoftNavs,
      dm = (rr, Wr) => {
        if (rr.set(Wr.navigationId, Wr), rr.size > 2) {
          const Wr = rr.keys().next().value;
          void 0 !== Wr && rr.delete(Wr)
        }
      },
      Rm = rr => {
        let Wr = !1;
        return () => {
          Wr || (rr(), Wr = !0)
        }
      };
    class gm {
      u
    }
    const Xm = rr => {
        document.prerendering ? addEventListener("prerenderingchange", rr, !0) : rr()
      },
      nm = [1800, 3e3],
      Sm = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const or = Zm(Wr);
        Xm((() => {
          const mr = uo(Wr, gm),
            xr = mm();
          let Vr, Zr = xm("FCP");
          const dr = Vm(["paint"], (rr => {
            for (const Wr of rr) "first-contentful-paint" === Wr.name && (dr.disconnect(), Wr.startTime < xr.firstHiddenTime && (Zr.value = Math.max(Wr.startTime - Po(), 0), Zr.entries.push(Wr), Zr.navigationId = Wr.navigationId || Zr.navigationId, Vr(!0)))
          }));
          dr && (Vr = yo(rr, Zr, nm, Wr.reportAllChanges), so((or => {
            Zr = xm("FCP", -1, "back-forward-cache", Zr.navigationId, Zr.navigationInteractionId, Zr.navigationURL, Yo()), Vr = yo(rr, Zr, nm, Wr.reportAllChanges), io((() => {
              Zr.value = performance.now() - or.timeStamp, Vr(!0)
            }))
          }))), or && Vm(["soft-navigation"], (or => {
            or.forEach((or => {
              mr.u && or.navigationId && dm(mr.u, or);
              const xr = Math.max((or.presentationTime || or.paintTime || 0) - or.startTime, 0);
              Zr = xm("FCP", xr, "soft-navigation", or.navigationId, or.interactionId, or.name, or.startTime), Vr = yo(rr, Zr, nm, Wr.reportAllChanges), Vr(!0)
            }))
          }), Wr)
        }))
      },
      Em = [.1, .25],
      Bm = rr => rr.find((rr => 1 === rr.node?.nodeType)) || rr[0];
    let Nm = 0,
      Um = 1 / 0,
      zm = 0;
    const Dm = rr => {
      for (const Wr of rr) Wr.interactionId && (Um = Math.min(Um, Wr.interactionId), zm = Math.max(zm, Wr.interactionId), Nm = zm ? (zm - Um) / 7 + 1 : 0)
    };
    let pm;
    const Km = () => pm ? Nm : performance.interactionCount ?? 0;
    class Lm {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return Km() - this.h
      }
      D() {
        this.h = Km(), this.v.length = 0, this.p.clear()
      }
      S(rr) {
        const Wr = this.T(),
          or = Math.min(this.v.length - 1, Math.floor(Wr / 50));
        return !Wr || -1 !== or || "soft-navigation" !== rr && "back-forward-cache" !== rr ? this.v[or] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(rr) {
        if (this.m?.(rr), !rr.interactionId) return;
        const Wr = this.v.at(-1);
        let or = this.p.get(rr.interactionId);
        if (or || this.v.length < 10 || rr.duration > Wr.k) {
          if (or ? rr.duration > or.k ? (or.entries = [rr], or.k = rr.duration) : rr.duration === or.k && rr.startTime === or.entries[0].startTime && or.entries.push(rr) : (or = {
              id: rr.interactionId,
              entries: [rr],
              k: rr.duration
            }, this.p.set(or.id, or), this.v.push(or)), this.v.sort(((rr, Wr) => Wr.k - rr.k)), this.v.length > 10) {
            const rr = this.v.splice(10);
            for (const Wr of rr) this.p.delete(Wr.id)
          }
          this.M?.(or)
        }
      }
    }
    const lm = rr => {
        const Wr = "requestIdleCallback" in globalThis ? 1e3 : 0,
          or = globalThis.requestIdleCallback || setTimeout,
          mr = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) rr();
        else {
          const xr = Rm(rr);
          let Vr = -1;
          const Zr = () => {
            mr(Vr), xr()
          };
          addEventListener("visibilitychange", Zr, {
            once: !0,
            capture: !0
          }), Vr = or((() => {
            removeEventListener("visibilitychange", Zr, {
              capture: !0
            }), xr()
          }), {
            timeout: Wr
          })
        }
      },
      Qm = [200, 500],
      Fm = function(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const or = uo(Wr = Object.assign({}, Wr), Lm);
        let mr = [],
          xr = [],
          Vr = 0;
        const Zr = new WeakMap,
          dr = new WeakMap;
        let Rr = !1;
        const gr = () => {
            Rr || (Rr = !0, lm(Xr))
          },
          Xr = () => {
            const rr = new Set(or.v.map((rr => Zr.get(rr.entries[0])))),
              Wr = xr.length - 10;
            xr = xr.filter(((or, mr) => mr >= Wr || rr.has(or)));
            const dr = new Set;
            for (const or of xr) {
              const rr = nr(or.startTime, or.processingEnd);
              for (const Wr of rr) dr.add(Wr)
            }
            const gr = mr.length - 10;
            mr = mr.filter(((rr, Wr) => dr.has(rr) || Wr >= gr && rr.startTime > Vr)), Rr = !1
          };
        or.m = rr => {
          const or = rr.startTime + rr.duration;
          let mr;
          Vr = Math.max(Vr, rr.processingEnd);
          for (let Vr = xr.length - 1; Vr >= 0; Vr--) {
            const Zr = xr[Vr];
            if (Math.abs(or - Zr.renderTime) <= 8) {
              mr = Zr, mr.startTime = Math.min(rr.startTime, mr.startTime), mr.processingStart = Math.min(rr.processingStart, mr.processingStart), mr.processingEnd = Math.max(rr.processingEnd, mr.processingEnd), Wr.includeProcessedEventEntries && mr.entries.push(rr);
              break
            }
          }
          mr || (mr = {
            startTime: rr.startTime,
            processingStart: rr.processingStart,
            processingEnd: rr.processingEnd,
            renderTime: or,
            entries: Wr.includeProcessedEventEntries ? [rr] : []
          }, xr.push(mr)), rr.interactionId && Zr.set(rr, mr), gr()
        }, or.M = rr => {
          if (!dr.get(rr)) {
            const or = rr.entries.find((rr => rr.target))?.target;
            if (or) {
              const mr = Wr.generateTarget?.(or) ?? qo(or);
              dr.set(rr, mr)
            } else {
              const Wr = rr.entries.find((rr => rr.targetSelector))?.targetSelector;
              Wr && dr.set(rr, Wr)
            }
          }
        };
        const nr = (rr, Wr) => {
          const or = [];
          for (const xr of mr)
            if (!(xr.startTime + xr.duration < rr)) {
              if (xr.startTime > Wr) break;
              or.push(xr)
            } return or
        };
        Vm(["long-animation-frame"], (rr => {
            mr = mr.concat(rr), gr()
          }), Wr),
          function(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const or = mm();
            Xm((() => {
              "interactionCount" in performance || pm || (pm = Vm(["event"], Dm, {
                durationThreshold: 0
              }));
              let mr, xr = xm("INP");
              const Vr = uo(Wr, Lm),
                Zr = (or, Zr, dr, Rr, gr) => {
                  Vr.D(), xr = xm("INP", -1, or, Zr, dr, Rr, gr), mr = yo(rr, xr, Qm, Wr.reportAllChanges)
                },
                dr = () => {
                  const rr = Vr.S(xr.navigationType);
                  rr && rr.k !== xr.value && (xr.value = rr.k, xr.entries = rr.entries, mr())
                },
                Rr = rr => {
                  dr(), mr(!0), Zr("soft-navigation", rr.navigationId, rr.interactionId, rr.name, rr.startTime)
                },
                gr = function(rr) {
                  let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  lm((() => {
                    for (const Wr of rr) "soft-navigation" !== Wr.entryType ? Vr.l(Wr) : Rr(Wr);
                    dr(), Wr && mr(!0)
                  }))
                },
                Xr = ["event", "first-input"];
              Zm(Wr) && Xr.push("soft-navigation");
              const nr = Vm(Xr, gr, {
                ...Wr,
                durationThreshold: Wr.durationThreshold ?? 40
              });
              mr = yo(rr, xr, Qm, Wr.reportAllChanges), nr && (or.onHidden((() => {
                gr(nr.takeRecords(), !0)
              })), so((() => {
                Zr("back-forward-cache", xr.navigationId, xr.navigationInteractionId, xr.navigationURL, Yo())
              })))
            }))
          }((Wr => {
            rr((rr => {
              if (0 === rr.entries.length) {
                const Wr = rr.navigationStartTime || 0,
                  or = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: rr.value,
                    loadState: Mo(Wr)
                  };
                return Object.assign(rr, {
                  attribution: or
                })
              }
              const Wr = rr.entries[0],
                mr = Zr.get(Wr),
                xr = Math.max(mr.processingStart, Wr.startTime),
                Vr = Math.max(Wr.startTime + Wr.duration, xr),
                Rr = Math.min(mr.processingEnd, Vr),
                gr = mr.entries.sort(((rr, Wr) => rr.processingStart - Wr.processingStart)),
                Xr = nr(Wr.startTime, Rr),
                Sr = or.p.get(Wr.interactionId),
                Er = {
                  interactionTarget: dr.get(Sr),
                  interactionType: Wr.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Wr.startTime,
                  nextPaintTime: Vr,
                  processedEventEntries: gr,
                  longAnimationFrameEntries: Xr,
                  inputDelay: xr - Wr.startTime,
                  processingDuration: Rr - xr,
                  presentationDelay: Vr - Rr,
                  loadState: Mo(Wr.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (rr => {
                const Wr = rr.interactionTime,
                  or = rr.nextPaintTime;
                if (!rr.longAnimationFrameEntries?.length || !Wr || !or) return;
                const mr = rr.inputDelay,
                  xr = rr.processingDuration;
                let Vr, Zr, dr = 0,
                  Rr = 0,
                  gr = 0,
                  Xr = 0;
                for (const Er of rr.longAnimationFrameEntries) {
                  Rr = Rr + Er.startTime + Er.duration - Er.styleAndLayoutStart;
                  for (const rr of Er.scripts) {
                    const or = rr.startTime + rr.duration;
                    if (or < Wr) continue;
                    const gr = or - Math.max(Wr, rr.startTime),
                      nr = rr.duration ? gr / rr.duration * rr.forcedStyleAndLayoutDuration : 0;
                    dr += gr - nr, Rr += nr, gr > Xr && (Zr = rr.startTime < Wr + mr ? "input-delay" : rr.startTime >= Wr + mr + xr ? "presentation-delay" : "processing-duration", Vr = rr, Xr = gr)
                  }
                }
                const nr = rr.longAnimationFrameEntries.at(-1),
                  Sr = nr ? nr.startTime + nr.duration : 0;
                Sr >= Wr + mr + xr && (gr = or - Sr), Vr && Zr && (rr.longestScript = {
                  entry: Vr,
                  subpart: Zr,
                  intersectingDuration: Xr
                }), rr.totalScriptDuration = dr, rr.totalStyleAndLayoutDuration = Rr, rr.totalPaintDuration = gr, rr.totalUnattributedDuration = or - Wr - dr - Rr - gr
              })(Er), Object.assign(rr, {
                attribution: Er
              })
            })(Wr))
          }), Wr)
      };
    class am {
      m;
      u;
      l(rr) {
        this.m?.(rr)
      }
    }
    const Cm = [2500, 4e3];
    let Am = 50;
    const fm = [];
    Vm(["resource"], (rr => {
      for (const Wr of rr) fm.push(Wr), fm.length > Am && fm.shift()
    }));
    const wm = [800, 1800],
      Om = rr => {
        document.prerendering ? Xm((() => Om(rr))) : "complete" !== document.readyState ? addEventListener("load", (() => Om(rr)), !0) : setTimeout(rr)
      },
      km = "load_state",
      hm = "time_to_first_byte";
    var cm = class {
        constructor(rr, Wr) {
          this.corePushMeasurement = rr, this.webVitalConfig = Wr
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var rr;
          ! function(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const or = uo(Wr = Object.assign({}, Wr), Io),
              mr = new WeakMap;
            or.t = rr => {
                if (rr?.sources?.length) {
                  const or = Bm(rr.sources),
                    xr = or?.node;
                  if (xr) {
                    const rr = Wr.generateTarget?.(xr) ?? qo(xr);
                    mr.set(or, rr)
                  }
                }
              },
              function(rr) {
                let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const or = mm();
                Sm(Rm((() => {
                  let mr, xr = xm("CLS", 0);
                  const Vr = uo(Wr, Io),
                    Zr = (or, Zr, dr, Rr, gr) => {
                      xr = xm("CLS", 0, or, Zr, dr, Rr, gr), Vr.o = 0, mr = yo(rr, xr, Em, Wr.reportAllChanges)
                    },
                    dr = function() {
                      let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Vr.o > xr.value && (xr.value = Vr.o, xr.entries = Vr.i), mr(rr)
                    },
                    Rr = rr => {
                      dr(!0), Zr("soft-navigation", rr.navigationId, rr.interactionId, rr.name, rr.startTime)
                    },
                    gr = rr => {
                      for (const Wr of rr) "soft-navigation" !== Wr.entryType ? Vr.l(Wr) : Rr(Wr);
                      dr()
                    },
                    Xr = ["layout-shift"];
                  Zm(Wr) && Xr.push("soft-navigation");
                  const nr = Vm(Xr, gr);
                  nr && (mr = yo(rr, xr, Em, Wr.reportAllChanges), or.onHidden((() => {
                    gr(nr.takeRecords()), mr(!0)
                  })), so((() => {
                    Zr("back-forward-cache", xr.navigationId, xr.navigationInteractionId, xr.navigationURL, Yo()), io(mr)
                  })), setTimeout(mr))
                })))
              }((Wr => {
                rr((rr => {
                  let Wr = {};
                  if (rr.entries.length) {
                    const or = rr.entries.reduce(((rr, Wr) => rr.value > Wr.value ? rr : Wr));
                    if (or?.sources?.length) {
                      const rr = Bm(or.sources);
                      rr && (Wr = {
                        largestShiftTarget: mr.get(rr),
                        largestShiftTime: or.startTime,
                        largestShiftValue: or.value,
                        largestShiftSource: rr,
                        largestShiftEntry: or,
                        loadState: Mo(or.startTime)
                      })
                    }
                  }
                  return Object.assign(rr, {
                    attribution: Wr
                  })
                })(Wr))
              }), Wr)
          }((rr => {
            const {
              loadState: Wr,
              largestShiftValue: or,
              largestShiftTime: mr,
              largestShiftTarget: xr
            } = rr.attribution, Vr = this.buildInitialValues(rr);
            this.addIfPresent(Vr, "largest_shift_value", or), this.addIfPresent(Vr, "largest_shift_time", mr);
            const Zr = this.buildInitialContext(rr);
            this.addIfPresent(Zr, km, Wr), this.addIfPresent(Zr, "largest_shift_target", xr), this.pushMeasurement(Vr, Zr)
          }), {
            reportAllChanges: null === (rr = this.webVitalConfig) || void 0 === rr ? void 0 : rr.reportAllChanges
          })
        }
        measureFCP() {
          var rr;
          ! function(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const or = uo(Wr = Object.assign({}, Wr), gm);
            Zm(Wr) && (or.u = new Map), Sm((Wr => {
              rr((rr => {
                let Wr = {
                  timeToFirstByte: 0,
                  firstByteToFCP: rr.value,
                  loadState: Mo(Yo())
                };
                if ("soft-navigation" !== rr.navigationType) {
                  if (rr.entries.length) {
                    const or = vo(),
                      mr = rr.entries.at(-1);
                    if (or) {
                      const xr = or.responseStart,
                        Vr = or.activationStart || 0,
                        Zr = Math.max(0, xr - Vr);
                      Wr = {
                        timeToFirstByte: Zr,
                        firstByteToFCP: rr.value - Zr,
                        loadState: Mo(rr.entries[0].startTime),
                        navigationEntry: or,
                        fcpEntry: mr
                      }
                    }
                  }
                } else {
                  const mr = or.u?.get(rr.navigationId);
                  mr && (Wr = {
                    timeToFirstByte: 0,
                    firstByteToFCP: rr.value,
                    loadState: "complete",
                    navigationEntry: mr
                  })
                }
                return Object.assign(rr, {
                  attribution: Wr
                })
              })(Wr))
            }), Wr)
          }((rr => {
            const {
              firstByteToFCP: Wr,
              timeToFirstByte: or,
              loadState: mr
            } = rr.attribution, xr = this.buildInitialValues(rr);
            this.addIfPresent(xr, "first_byte_to_fcp", Wr), this.addIfPresent(xr, hm, or);
            const Vr = this.buildInitialContext(rr);
            this.addIfPresent(Vr, km, mr), this.pushMeasurement(xr, Vr)
          }), {
            reportAllChanges: null === (rr = this.webVitalConfig) || void 0 === rr ? void 0 : rr.reportAllChanges
          })
        }
        measureINP() {
          var rr;
          Fm((rr => {
            var Wr;
            const {
              interactionTime: or,
              presentationDelay: mr,
              inputDelay: xr,
              processingDuration: Vr,
              nextPaintTime: Zr,
              loadState: dr,
              interactionTarget: Rr,
              interactionType: gr,
              totalScriptDuration: Xr,
              totalStyleAndLayoutDuration: nr,
              totalPaintDuration: Sr,
              totalUnattributedDuration: Er,
              longestScript: Br
            } = rr.attribution, Nr = this.buildInitialValues(rr);
            this.addIfPresent(Nr, "interaction_time", or), this.addIfPresent(Nr, "presentation_delay", mr), this.addIfPresent(Nr, "input_delay", xr), this.addIfPresent(Nr, "processing_duration", Vr), this.addIfPresent(Nr, "next_paint_time", Zr), this.addNumberIfDefined(Nr, "total_script_duration", Xr), this.addNumberIfDefined(Nr, "total_style_and_layout_duration", nr), this.addNumberIfDefined(Nr, "total_paint_duration", Sr), this.addNumberIfDefined(Nr, "total_unattributed_duration", Er), this.addNumberIfDefined(Nr, "longest_script_intersecting_duration", null === Br || void 0 === Br ? void 0 : Br.intersectingDuration);
            const Ur = this.buildInitialContext(rr);
            this.addIfPresent(Ur, km, dr), this.addIfPresent(Ur, "interaction_target", Rr), this.addIfPresent(Ur, "interaction_type", gr), this.addIfPresent(Ur, "longest_script_subpart", null === Br || void 0 === Br ? void 0 : Br.subpart), this.addIfPresent(Ur, "longest_script_invoker_type", null === Br || void 0 === Br ? void 0 : Br.entry.invokerType), (null === (Wr = this.webVitalConfig) || void 0 === Wr ? void 0 : Wr.trackAttributionSources) && (this.addIfPresent(Ur, "longest_script_invoker", null === Br || void 0 === Br ? void 0 : Br.entry.invoker), this.addIfPresent(Ur, "longest_script_source_url", null === Br || void 0 === Br ? void 0 : Br.entry.sourceURL), this.addIfPresent(Ur, "longest_script_source_function_name", null === Br || void 0 === Br ? void 0 : Br.entry.sourceFunctionName), this.addIfPresent(Ur, "longest_script_source_char_position", void 0 !== (null === Br || void 0 === Br ? void 0 : Br.entry.sourceCharPosition) ? String(Br.entry.sourceCharPosition) : void 0)), this.pushMeasurement(Nr, Ur)
          }), {
            reportAllChanges: null === (rr = this.webVitalConfig) || void 0 === rr ? void 0 : rr.reportAllChanges
          })
        }
        measureLCP() {
          var rr;
          ! function(rr) {
            let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Wr = Object.assign({}, Wr)).resourceBufferSize && (Am = Wr.resourceBufferSize);
            const or = uo(Wr, am),
              mr = new WeakMap;
            Zm(Wr) && (or.u = new Map), or.m = rr => {
                const or = rr.element;
                if (or) {
                  const xr = Wr.generateTarget?.(or) ?? qo(or);
                  mr.set(rr, xr)
                } else rr.id && mr.set(rr, `#${rr.id}`)
              },
              function(rr) {
                let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  or = !1;
                const mr = Zm(Wr);
                Xm((() => {
                  let xr, Vr = mm(),
                    Zr = xm("LCP");
                  const dr = uo(Wr, am),
                    Rr = (mr, dr, Rr, gr, Xr) => {
                      Zr = xm("LCP", -1, mr, dr, Rr, gr, Xr), xr = yo(rr, Zr, Cm, Wr.reportAllChanges), or = !1, "soft-navigation" === mr && (Vr = mm(!0))
                    },
                    gr = rr => {
                      dr.u && rr.navigationId && dm(dr.u, rr), or || xr(!0), Rr("soft-navigation", rr.navigationId, rr.interactionId, rr.name, rr.startTime);
                      const Wr = rr.getLargestInteractionContentfulPaint?.();
                      Wr && Xr([Wr])
                    },
                    Xr = rr => {
                      Wr.reportAllChanges || mr || (rr = rr.slice(-1));
                      for (const Wr of rr) {
                        if (!Wr) continue;
                        if ("soft-navigation" === Wr.entryType) {
                          gr(Wr);
                          continue
                        }
                        let rr = 0,
                          or = [],
                          mr = Wr.startTime;
                        if ("largest-contentful-paint" === Wr.entryType) rr = Math.max(Wr.startTime - Po(), 0), dr.l(Wr), or = [Wr];
                        else if ("interaction-contentful-paint" === Wr.entryType) {
                          const xr = Wr;
                          if (!Zr.navigationId) continue;
                          if ("interactionId" in xr && xr.interactionId != Zr.navigationInteractionId) continue;
                          mr = xr.largestContentfulPaint?.renderTime || 0, rr = Math.max(mr - Wr.startTime, 0), xr.largestContentfulPaint && (dr.l(xr.largestContentfulPaint), or = [xr.largestContentfulPaint])
                        }
                        mr < Vr.firstHiddenTime && (Zr.value = rr, Zr.entries = or, xr())
                      }
                    },
                    nr = ["largest-contentful-paint"];
                  mr && nr.push("interaction-contentful-paint", "soft-navigation");
                  const Sr = Vm(nr, Xr);
                  if (Sr) {
                    xr = yo(rr, Zr, Cm, Wr.reportAllChanges);
                    const Vr = ["keydown", "click", "visibilitychange"],
                      dr = rr => {
                        if (rr.isTrusted && !or) {
                          const rr = Zr.id;
                          lm((() => {
                            if (!or) {
                              if (!mr) {
                                Sr.disconnect();
                                for (const rr of Vr) removeEventListener(rr, dr, {
                                  capture: !0
                                })
                              }
                              rr === Zr.id && (or = !0, xr(!0))
                            }
                          }))
                        }
                      };
                    for (const rr of Vr) addEventListener(rr, dr, {
                      capture: !0
                    });
                    so((mr => {
                      Rr("back-forward-cache", Zr.navigationId, Zr.navigationInteractionId, Zr.navigationURL, Yo()), xr = yo(rr, Zr, Cm, Wr.reportAllChanges), io((() => {
                        Zr.value = performance.now() - mr.timeStamp, or = !0, xr(!0)
                      }))
                    }))
                  }
                }))
              }((Wr => {
                rr((rr => {
                  let Wr = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: rr.value
                  };
                  if (rr.entries.length) {
                    const xr = rr.entries.at(-1),
                      Vr = rr => rr.name === xr.url && (rr.requestStart || rr.startTime) <= xr.startTime,
                      Zr = xr.url && (fm.findLast(Vr) || performance.getEntriesByType("resource").findLast(Vr));
                    let dr;
                    Wr.target = mr.get(xr), Wr.lcpEntry = xr, xr.url && (Wr.url = xr.url), Zr && (Wr.lcpResourceEntry = Zr);
                    let Rr = 0,
                      gr = 0;
                    if ("soft-navigation" !== rr.navigationType ? (dr = vo(), Rr = dr?.activationStart ?? 0, gr = dr?.responseStart ?? 0) : (Rr = rr.navigationStartTime || 0, dr = or.u?.get(rr.navigationId)), dr) {
                      const or = Math.max(0, gr - Rr),
                        mr = Math.max(or, Zr ? (Zr.requestStart || Zr.startTime) - Rr : 0),
                        xr = Math.min(rr.value, Math.max(mr, Zr ? Zr.responseEnd - Rr : 0));
                      Wr = {
                        ...Wr,
                        timeToFirstByte: or,
                        resourceLoadDelay: mr - or,
                        resourceLoadDuration: xr - mr,
                        elementRenderDelay: rr.value - xr,
                        navigationEntry: dr
                      }
                    }
                  }
                  return Object.assign(rr, {
                    attribution: Wr
                  })
                })(Wr))
              }), Wr)
          }((rr => {
            var Wr;
            const {
              elementRenderDelay: or,
              resourceLoadDelay: mr,
              resourceLoadDuration: xr,
              timeToFirstByte: Vr,
              target: Zr,
              url: dr,
              lcpResourceEntry: Rr
            } = rr.attribution, gr = this.buildInitialValues(rr);
            this.addIfPresent(gr, "element_render_delay", or), this.addIfPresent(gr, "resource_load_delay", mr), this.addIfPresent(gr, "resource_load_duration", xr), this.addIfPresent(gr, hm, Vr);
            const Xr = this.buildInitialContext(rr);
            this.addIfPresent(Xr, "element", Zr), (null === (Wr = this.webVitalConfig) || void 0 === Wr ? void 0 : Wr.trackAttributionSources) && (this.addIfPresent(Xr, "resource_url", dr), this.addIfPresent(Xr, "resource_delivery_type", null === Rr || void 0 === Rr ? void 0 : Rr.deliveryType), this.addIfPresent(Xr, "resource_initiator_type", null === Rr || void 0 === Rr ? void 0 : Rr.initiatorType)), this.pushMeasurement(gr, Xr)
          }), {
            reportAllChanges: null === (rr = this.webVitalConfig) || void 0 === rr ? void 0 : rr.reportAllChanges
          })
        }
        measureTTFB() {
          var rr;
          ! function(rr) {
            ! function(rr) {
              let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const or = Zm(Wr);
              let mr = xm("TTFB"),
                xr = yo(rr, mr, wm, Wr.reportAllChanges);
              Om((() => {
                const Vr = vo();
                if (Vr) {
                  const Zr = Vr.responseStart;
                  mr.value = Math.max(Zr - Po(), 0), mr.entries = [Vr], xr(!0), so((() => {
                    mr = xm("TTFB", 0, "back-forward-cache", mr.navigationId, mr.navigationInteractionId, mr.navigationURL, Yo()), xr = yo(rr, mr, wm, Wr.reportAllChanges), xr(!0)
                  })), or && Vm(["soft-navigation"], (or => {
                    or.forEach((or => {
                      or.navigationId && (mr = xm("TTFB", 0, "soft-navigation", or.navigationId, or.interactionId, or.name, or.startTime), mr.entries = [or], xr = yo(rr, mr, wm, Wr.reportAllChanges), xr(!0))
                    }))
                  }), Wr)
                }
              }))
            }((Wr => {
              rr((rr => {
                const Wr = rr.entries[0];
                let or = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Wr
                };
                if (rr.entries.length && Wr instanceof PerformanceNavigationTiming) {
                  const mr = Wr.activationStart || 0,
                    xr = Math.max((Wr.workerStart || Wr.fetchStart || 0) - mr, 0),
                    Vr = Math.max(Wr.domainLookupStart - mr, 0),
                    Zr = Math.max(Wr.connectStart - mr, 0),
                    dr = Math.max(Wr.connectEnd - mr, 0);
                  or = {
                    waitingDuration: xr,
                    cacheDuration: Vr - xr,
                    dnsDuration: Zr - Vr,
                    connectionDuration: dr - Zr,
                    requestDuration: rr.value - dr,
                    navigationEntry: Wr
                  }
                }
                return Object.assign(rr, {
                  attribution: or
                })
              })(Wr))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((rr => {
            const {
              dnsDuration: Wr,
              connectionDuration: or,
              requestDuration: mr,
              waitingDuration: xr,
              cacheDuration: Vr
            } = rr.attribution, Zr = this.buildInitialValues(rr);
            this.addIfPresent(Zr, "dns_duration", Wr), this.addIfPresent(Zr, "connection_duration", or), this.addIfPresent(Zr, "request_duration", mr), this.addIfPresent(Zr, "waiting_duration", xr), this.addIfPresent(Zr, "cache_duration", Vr);
            const dr = this.buildInitialContext(rr);
            this.pushMeasurement(Zr, dr)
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
          var Wr;
          const or = null !== (Wr = rW("com.grafana.faro.lastNavigationId", ir)) && void 0 !== Wr ? Wr : to;
          return {
            id: rr.id,
            rating: rr.rating,
            navigation_type: rr.navigationType,
            navigation_entry_id: or
          }
        }
        pushMeasurement(rr, Wr) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: rr
          }, {
            context: Wr
          })
        }
        addIfPresent(rr, Wr, or) {
          or && (rr[Wr] = or)
        }
        addNumberIfDefined(rr, Wr, or) {
          void 0 !== or && (rr[Wr] = or)
        }
      },
      bm = class extends Wo {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = oo
        }
        initialize() {
          this.logDebug("Initializing"), new cm(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const Gm = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function tm() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Wr of rr)
        if ("traceparent" === Wr.name) {
          if (!Gm.test(Wr.description)) continue;
          const [, rr, or] = Wr.description.split("-");
          if (null != rr && null != or) return {
            traceId: rr,
            spanId: or
          };
          break
        }
    }

    function em(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: or,
        monoNow: mr
      } = Wr;
      return Math.min(or, or - (mr - rr))
    }

    function Im(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [or, mr] of Object.entries(Wr)) {
        const Wr = rr[or];
        return null != Wr && (wr(mr) ? mr.includes(Wr) : Wr === mr)
      }
      return !0
    }

    function Mm(rr) {
      const {
        connectEnd: Wr,
        connectStart: or,
        decodedBodySize: mr,
        domainLookupEnd: xr,
        domainLookupStart: Vr,
        duration: Zr,
        encodedBodySize: dr,
        fetchStart: Rr,
        initiatorType: gr,
        name: Xr,
        nextHopProtocol: nr,
        redirectEnd: Sr,
        redirectStart: Er,
        renderBlockingStatus: Br,
        requestStart: Nr,
        responseEnd: Ur,
        responseStart: zr,
        responseStatus: Dr,
        secureConnectionStart: pr,
        transferSize: Kr,
        workerStart: Lr
      } = rr;
      return {
        name: Xr,
        httpHost: qm(Xr),
        duration: Hm(Zr),
        tcpHandshakeTime: Hm(Wr - or),
        dnsLookupTime: Hm(xr - Vr),
        tlsNegotiationTime: Hm(Wr - pr),
        responseStatus: Hm(Dr),
        redirectTime: Hm(Sr - Er),
        requestTime: Hm(zr - Nr),
        responseTime: Hm(Ur - zr),
        fetchTime: Hm(Ur - Rr),
        serviceWorkerTime: Hm(Lr > 0 ? Rr - Lr : 0),
        decodedBodySize: Hm(mr),
        encodedBodySize: Hm(dr),
        cacheHitStatus: function() {
          let rr = "fullLoad";
          0 === Kr ? mr > 0 && (rr = "cache") : null != Dr ? 304 === Dr && (rr = "conditionalFetch") : dr > 0 && Kr < dr && (rr = "conditionalFetch");
          return rr
        }(),
        renderBlockingStatus: Hm(Br),
        protocol: nr,
        initiatorType: gr,
        visibilityState: document.visibilityState,
        ttfb: Hm(zr - Nr),
        transferSize: Hm(Kr)
      }
    }

    function Jm(rr) {
      const {
        activationStart: Wr,
        domComplete: or,
        domContentLoadedEventEnd: mr,
        domContentLoadedEventStart: xr,
        domInteractive: Vr,
        fetchStart: Zr,
        loadEventEnd: dr,
        loadEventStart: Rr,
        responseStart: gr,
        type: Xr
      } = rr, nr = function() {
        var rr;
        return null != (null === (rr = performance.timing) || void 0 === rr ? void 0 : rr.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return XW(XW({}, Mm(rr)), {}, {
        pageLoadTime: Hm(or - Zr),
        documentParsingTime: Hm(nr ? Vr - nr : null),
        domProcessingTime: Hm(or - Vr),
        domContentLoadHandlerTime: Hm(mr - xr),
        onLoadTime: Hm(dr - Rr),
        ttfb: Hm(Math.max(gr - (null !== Wr && void 0 !== Wr ? Wr : 0), 0)),
        type: Xr
      })
    }

    function qm(rr) {
      try {
        return new URL(rr).host || to
      } catch (Wr) {
        return to
      }
    }

    function Hm(rr) {
      return null == rr ? to : "number" === typeof rr ? Math.round(rr > 0 ? rr : 0).toString() : rr.toString()
    }
    const um = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Tm(rr, Wr, or, mr, xr, Vr, Zr) {
      try {
        var dr = rr[Vr](Zr),
          Rr = dr.value
      } catch (rr) {
        return void or(rr)
      }
      dr.done ? Wr(Rr) : Promise.resolve(Rr).then(mr, xr)
    }

    function Ym(rr) {
      return function() {
        var Wr = this,
          or = arguments;
        return new Promise((function(mr, xr) {
          var Vr = rr.apply(Wr, or);

          function Zr(rr) {
            Tm(Vr, mr, xr, Zr, dr, "next", rr)
          }

          function dr(rr) {
            Tm(Vr, mr, xr, Zr, dr, "throw", rr)
          }
          Zr(void 0)
        }))
      }
    }
    const sm = new po;
    var ym = class extends Wo {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = oo
      }
      initialize() {
        var rr = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Wr = !1;
        const or = () => {
          ! function(rr) {
            if ("complete" === document.readyState) rr();
            else {
              const Wr = () => {
                "complete" === document.readyState && (rr(), document.removeEventListener("readystatechange", Wr))
              };
              document.addEventListener("readystatechange", Wr)
            }
          }(Ym((function*() {
            if (Wr) return;
            const or = rr.api.pushEvent,
              {
                faroNavigationId: mr
              } = yield function(rr) {
                let Wr;
                const or = new Promise((rr => {
                  Wr = rr
                }));
                return new PerformanceObserver((or => {
                  var mr;
                  const [xr] = or.getEntries();
                  if (null == xr || sr(xr.name)) return;
                  const Vr = xr.toJSON();
                  let Zr = tm(null === Vr || void 0 === Vr ? void 0 : Vr.serverTiming);
                  const dr = null !== (mr = rW("com.grafana.faro.lastNavigationId", ir)) && void 0 !== mr ? mr : to,
                    Rr = XW(XW({}, Jm(Vr)), {}, {
                      faroNavigationId: zW(),
                      faroPreviousNavigationId: dr
                    });
                  WW("com.grafana.faro.lastNavigationId", Rr.faroNavigationId, ir), rr("faro.performance.navigation", Rr, void 0, {
                    spanContext: Zr,
                    timestampOverwriteMs: em(Vr.startTime)
                  }), Wr(Rr)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), or
              }(or);
            Wr || null == mr || function(rr, Wr, or, mr) {
              const xr = mr.trackResources;
              new PerformanceObserver((mr => {
                const Vr = mr.getEntries(),
                  Zr = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const dr of Vr) {
                  if (sr(dr.name)) continue;
                  null === or || void 0 === or || or.notify({
                    type: "resource"
                  });
                  const mr = dr.toJSON();
                  let Vr = tm(null === mr || void 0 === mr ? void 0 : mr.serverTiming);
                  (null == xr && Im(mr, um) || xr) && Wr("faro.performance.resource", XW(XW({}, Mm(mr)), {}, {
                    faroNavigationId: rr,
                    faroResourceId: zW()
                  }), void 0, {
                    spanContext: Vr,
                    timestampOverwriteMs: em(mr.startTime, Zr)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(mr, or, sm, rr.config)
          })))
        };
        this.cancelInitialization = () => {
          Wr = !0, document.removeEventListener("prerenderingchange", or)
        }, document.prerendering ? document.addEventListener("prerenderingchange", or, {
          once: !0
        }) : or()
      }
      destroy() {
        var rr;
        null === (rr = this.cancelInitialization) || void 0 === rr || rr.call(this), this.cancelInitialization = void 0
      }
    };
    const im = "data-faro-user-action-name",
      Pm = im.replace(/-name$/, "-timeout"),
      jm = 1e3;

    function rx(rr) {
      return `data-${(rr.startsWith("data-")?rr.slice(5):rr).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function Wx(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : qW;
      if (void 0 === rr) return Wr;
      let mr = NaN;
      try {
        mr = "string" === typeof rr && "" === rr.trim() ? NaN : Number(rr)
      } catch (xr) {}
      return !Number.isFinite(mr) || mr <= 0 ? (or(`initialActivityTimeout must be a finite number greater than zero; using ${Wr} ms`), Wr) : mr > 1e3 ? (or(`initialActivityTimeout cannot exceed ${jm} ms; clamping to the maximum`), jm) : mr
    }

    function ox(rr, Wr, or) {
      return void 0 !== rr && window.clearTimeout(rr), window.setTimeout((() => {
        Wr()
      }), or)
    }

    function mx(rr) {
      return rr.type === Do
    }
    let xx, Vx;

    function Zx() {
      return xx || (xx = new po), Vx || (Vx = new MutationObserver(((rr, Wr) => {
        xx.notify({
          type: "dom-mutation"
        })
      })), Vx.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), xx
    }
    const dx = "fetch",
      Rx = "xhr";
    let gx, Xx, nx, Sx, Ex = !1;

    function Bx() {
      if (gx) return gx;

      function rr(rr) {
        gx.notify({
          type: zo,
          request: rr
        })
      }

      function Wr(rr) {
        gx.notify({
          type: Do,
          request: rr
        })
      }
      return gx = new po, Ex || (! function(rr) {
        let {
          onRequestEnd: Wr,
          onRequestStart: or
        } = rr;
        nx || (nx = window.fetch);
        window.fetch = function() {
          var rr, mr;
          const xr = null !== (rr = yr(arguments[0])) && void 0 !== rr ? rr : "",
            Vr = sr(xr),
            Zr = (null !== (mr = arguments[1]) && void 0 !== mr ? mr : {}).method,
            dr = zW();
          return Vr || or({
            url: xr,
            method: Zr,
            requestId: dr,
            apiType: dx
          }), nx.apply(this, arguments).then((rr => (Vr || Wr({
            url: xr,
            method: Zr,
            requestId: dr,
            apiType: dx
          }), rr))).catch((rr => {
            throw Vr || Wr({
              url: xr,
              method: Zr,
              requestId: dr,
              apiType: dx
            }), rr
          }))
        }
      }({
        onRequestStart: rr,
        onRequestEnd: Wr
      }), function(rr) {
        let {
          onRequestStart: Wr,
          onRequestEnd: or
        } = rr;
        Xx || (Xx = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const rr = arguments[1],
            mr = sr(rr),
            xr = arguments[0],
            Vr = zW();
          this.addEventListener("loadstart", (function() {
            mr || Wr({
              url: rr,
              method: xr,
              requestId: Vr,
              apiType: Rx
            })
          })), this.addEventListener("load", (function() {
            mr || or({
              url: rr,
              method: xr,
              requestId: Vr,
              apiType: Rx
            })
          })), this.addEventListener("error", (function() {
            mr || or({
              url: rr,
              method: xr,
              requestId: Vr,
              apiType: Rx
            })
          })), this.addEventListener("abort", (function() {
            mr || or({
              url: rr,
              method: xr,
              requestId: Vr,
              apiType: Rx
            })
          })), Xx.apply(this, arguments)
        }
      }({
        onRequestStart: rr,
        onRequestEnd: Wr
      }), Ex = !0), gx
    }
    let Nx, Ux = !1;
    let zx = function(rr) {
      return rr[rr.Started = 0] = "Started", rr[rr.Halted = 1] = "Halted", rr[rr.Cancelled = 2] = "Cancelled", rr[rr.Ended = 3] = "Ended", rr
    }({});
    var Dx = class {
      constructor(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = rr, this.logDebug = Wr, this.initialActivityTimeout = or, this.http = Bx(), this.dom = Zx(), this.perf = (Sx || (Sx = new po), Ux || (Nx = sm.subscribe((rr => {
          "resource" === rr.type && Sx.notify({
            type: "resource-entry"
          })
        })), Ux = !0), Sx), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new po).merge(this.http, this.dom, this.perf).takeWhile((() => [zx.Started, zx.Halted].includes(this.userAction.getState()))).filter((rr => !!(this.userAction.getState() !== zx.Halted || mx(rr) && this.runningRequests.has(rr.request.requestId)))).subscribe((rr => {
          (function(rr) {
            return rr.type === zo
          })(rr) && this.runningRequests.set(rr.request.requestId, rr.request), mx(rr) && this.runningRequests.delete(rr.request.requestId), mx(rr) ? this.userAction.getState() === zx.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((rr => [zx.Ended, zx.Cancelled].includes(rr))).first().subscribe((() => this.cleanup())), this.startupTid = ox(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === zx.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === zx.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = ox(this.haltTid, (() => {
          this.userAction.getState() === zx.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var rr, Wr;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (rr = this.allMonitorsSub) || void 0 === rr || rr.unsubscribe(), null === (Wr = this.stateSub) || void 0 === Wr || Wr.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(rr) {
        void 0 !== rr && window.clearTimeout(rr)
      }
    };

    function px(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qW;
      var or;
      const {
        api: mr,
        config: xr,
        internalLogger: Vr
      } = rr, Zr = Wx(null === (or = xr.userActionsInstrumentation) || void 0 === or ? void 0 : or.initialActivityTimeout, 100, Wr);
      return {
        processUserEvent: function(rr) {
          var Wr, or;
          const Vr = null !== (Wr = null === (or = xr.userActionsInstrumentation) || void 0 === or ? void 0 : or.dataAttributeName) && void 0 !== Wr ? Wr : im,
            Zr = rr.target;
          if (!(Zr instanceof Element)) return;
          const dr = function(rr, Wr) {
              let or = rr;
              for (; or;) {
                if (or.hasAttribute(Wr)) return or;
                or = or.parentElement
              }
              return null
            }(Zr, rx(Vr)),
            Rr = function(rr, Wr) {
              if (!rr) return;
              const or = function(rr) {
                  return rx(rr).slice(5).replace(/-(.)/g, ((rr, Wr) => Wr.toUpperCase()))
                }(Wr),
                mr = rr.dataset;
              for (const xr in mr)
                if (xr === or) return mr[xr]
            }(dr, Vr);
          if (!dr || !Rr) return;
          const gr = function(rr, Wr) {
            const or = rr.getAttribute(function(rr) {
              const Wr = rx(rr);
              return Wr.endsWith("-name") ? `${Wr.slice(0,-5)}-timeout` : `${Wr}-timeout`
            }(Wr));
            return null === or ? void 0 : Number(or)
          }(dr, Vr);
          mr.startUserAction(Rr, {}, {
            triggerName: rr.type,
            initialActivityTimeout: gr
          })
        },
        processUserActionStarted: function(rr, or) {
          const mr = rr,
            xr = Wx(or, Zr, Wr);
          new Dx(mr, Vr.debug, xr).attach()
        }
      }
    }
    const Kx = "user_action_start",
      Lx = {
        Normal: "normal",
        Critical: "critical"
      };
    var lx = class {
        constructor() {
          this.buffer = []
        }
        addItem(rr) {
          this.buffer.push(rr)
        }
        flushBuffer(rr) {
          if (fr(rr))
            for (const Wr of this.buffer) rr(Wr);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      Qx = class extends po {
        constructor(rr) {
          let {
            name: Wr,
            parentId: or,
            trigger: mr,
            transports: xr,
            attributes: Vr,
            trackUserActionsExcludeItem: Zr,
            importance: dr = Lx.Normal,
            pushEvent: Rr
          } = rr;
          super(), this.name = Wr, this.attributes = Vr, this.id = zW(), this.trigger = mr, this.parentId = null !== or && void 0 !== or ? or : this.id, this.trackUserActionsExcludeItem = Zr, this.importance = dr, this._pushEvent = Rr, this._itemBuffer = new lx, this._transports = xr, this._state = 0, this._start()
        }
        addItem(rr) {
          return 0 === this._state && (this._itemBuffer.addItem(rr), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = SW(), this._startTimeMono = EW())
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
          const rr = SW(),
            Wr = EW() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((rr => {
            if (function(rr, Wr) {
                return (null === Wr || void 0 === Wr ? void 0 : Wr(rr)) || "measurement" === rr.type && "web-vitals" === rr.payload.type
              }(rr, this.trackUserActionsExcludeItem)) return void this._transports.execute(rr);
            const Wr = PW(PW({}, rr), {}, {
              payload: PW(PW({}, rr.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Wr)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", PW({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: rr.toString(),
            userActionDuration: Wr.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, GW(this.attributes)), void 0, {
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
    const Fx = new po;

    function ax(rr, Wr) {
      return !!rr && (0 === (null === rr || void 0 === rr ? void 0 : rr.getState()) && (rr.addItem(Wr), !0))
    }
    var Cx = class extends Wo {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = oo
        }
        initialize() {
          const {
            processUserEvent: rr,
            processUserActionStarted: Wr
          } = px(Nr, (rr => this.logWarn(rr)));
          this._processUserEvent = rr, this._processKeydown = Wr => {
            [" ", "Enter"].includes(Wr.key) && rr(Wr)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = Fx.subscribe((rr => {
            let {
              type: or,
              userAction: mr,
              initialActivityTimeout: xr
            } = rr;
            "user_action_start" === or && Wr(mr, xr)
          }))
        }
        destroy() {
          var rr;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (rr = this._userActionSub) || void 0 === rr || rr.unsubscribe()
        }
      },
      Ax = class extends Wo {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = oo, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(rr) {
          const Wr = {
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
          this.api.pushEvent("securitypolicyviolation", GW(Wr))
        }
      };
    var fx = class extends po {
      constructor(rr, Wr) {
        var or, mr, xr, Vr;
        super(), this._tracking = !1, this.eventsObservable = rr, this._options = {
          inactivityMs: null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.inactivityMs) && void 0 !== or ? or : 100,
          drainTimeoutMs: null !== (mr = null === Wr || void 0 === Wr ? void 0 : Wr.drainTimeoutMs) && void 0 !== mr ? mr : 1e4,
          isOperationStart: null !== (xr = null === Wr || void 0 === Wr ? void 0 : Wr.isOperationStart) && void 0 !== xr ? xr : () => {},
          isOperationEnd: null !== (Vr = null === Wr || void 0 === Wr ? void 0 : Wr.isOperationEnd) && void 0 !== Vr ? Vr : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((rr => {
          var Wr;
          this._lastEventTime = EW(), null === (Wr = this._currentEvents) || void 0 === Wr || Wr.push(rr);
          const or = this._options.isOperationStart(rr);
          var mr;
          or && (null === (mr = this._activeOperations) || void 0 === mr || mr.set(or, !0));
          const xr = this._options.isOperationEnd(rr);
          var Vr;
          xr && (null === (Vr = this._activeOperations) || void 0 === Vr || Vr.delete(xr));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = EW(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let rr;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), rr = this.hasActiveOperations() ? EW() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: rr
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = wx(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = wx(this._drainTid, (() => {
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

    function wx(rr, Wr, or) {
      return rr && clearTimeout(rr), rr = setTimeout((() => {
        Wr()
      }), or)
    }
    let Ox;
    const kx = new Set,
      hx = new Map;
    let cx, bx, Gx, tx, ex, Ix, vx, Mx, Jx = !1;
    var qx = class extends Wo {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = oo
      }
      initialize() {
        const rr = Bx(),
          Wr = Zx(),
          or = function() {
            function rr(rr, Wr) {
              const or = null !== Wr && void 0 !== Wr ? Wr : location.href;
              or !== bx && (cx.notify({
                type: "url-change",
                from: bx,
                to: or,
                trigger: rr
              }), bx = or)
            }
            if (cx || (cx = new po, bx = location.href), !Jx)
              if ("navigation" in window && "NavigateEvent" in window) {
                vx = Wr => {
                  try {
                    const or = null === Wr || void 0 === Wr ? void 0 : Wr.destination;
                    (null === or || void 0 === or ? void 0 : or.sameDocument) && "string" === typeof or.url && rr("navigate", or.url)
                  } catch (or) {}
                }, window.navigation.addEventListener("navigate", vx);
                const Wr = window.NavigateEvent;
                Wr && Wr.prototype && "function" === typeof Wr.prototype.intercept && (Mx || (Mx = Wr.prototype.intercept), Wr.prototype.intercept = function(Wr) {
                  try {
                    const Wr = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      or = null === this || void 0 === this ? void 0 : this.destination;
                    Wr && or && !1 === or.sameDocument && "string" === typeof or.url && rr("navigate-intercept", or.url)
                  } catch (or) {}
                  return Mx.call(this, Wr)
                }), Jx = !0
              } else Gx || (Gx = window.history.pushState), window.history.pushState = function() {
                for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
                const xr = Gx.apply(window.history, or);
                return rr("pushState"), xr
              }, tx || (tx = window.history.replaceState), window.history.replaceState = function() {
                for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
                const xr = tx.apply(window.history, or);
                return rr("replaceState"), xr
              }, ex = () => rr("popstate"), Ix = () => rr("hashchange"), window.addEventListener("popstate", ex), window.addEventListener("hashchange", Ix), Jx = !0;
            return cx
          }(),
          mr = (xr = ["pointerdown", "keydown"], Ox || (Ox = new po), xr.forEach((rr => {
            if (!kx.has(rr)) {
              const Wr = () => {
                Ox.notify({
                  type: "interaction",
                  name: rr
                })
              };
              window.addEventListener(rr, Wr), kx.add(rr), hx.set(rr, Wr)
            }
          })), Ox);
        var xr;
        const Vr = new fx((new po).merge(rr, Wr, or), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: rr => function(rr) {
            return rr.type === zo
          }(rr) ? rr.request.requestId : void 0,
          isOperationEnd: rr => function(rr) {
            return rr.type === Do
          }(rr) ? rr.request.requestId : void 0
        });
        Vr.filter((rr => "tracking-ended" === rr.message)).subscribe((rr => {
          var Wr, or;
          if ((null === (Wr = rr.events) || void 0 === Wr ? void 0 : Wr.some((rr => "url-change" === rr.type))) && (null === (or = rr.events) || void 0 === or ? void 0 : or.some((rr => "dom-mutation" === rr.type)))) {
            var mr;
            const Wr = null === (mr = rr.events) || void 0 === mr ? void 0 : mr.find((rr => "url-change" === rr.type));
            Nr.api.pushEvent("faro.navigation", {
              fromUrl: null === Wr || void 0 === Wr ? void 0 : Wr.from,
              toUrl: null === Wr || void 0 === Wr ? void 0 : Wr.to,
              sameDocument: String(!0),
              duration: rr.duration
            })
          }
        })), mr.subscribe((() => {
          Vr.startTracking()
        }))
      }
    };

    function Hx() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Wr = [new Cx, new Go, new bm, new mo, new eo, new qx];
      return !1 !== rr.enablePerformanceInstrumentation && Wr.unshift(new ym), !1 !== rr.enableContentSecurityPolicyInstrumentation && Wr.push(new Ax), !1 !== rr.captureConsole && Wr.push(new co), Wr
    }
    var ux = or(8938);
    let Tx, Yx;

    function sx() {
      const rr = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return Tx === rr && Yx || (Yx = new ux.UAParser(rr).getResult(), Tx = rr), Yx
    }
    const yx = () => {
        const {
          browser: rr,
          os: Wr,
          ua: or
        } = sx(), {
          name: mr,
          version: xr
        } = rr, {
          name: Vr,
          version: Zr
        } = Wr, dr = navigator.language, Rr = or.includes("Mobi"), gr = function() {
          if (!mr || !xr) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== mr && void 0 !== mr ? mr : to,
            version: null !== xr && void 0 !== xr ? xr : to,
            os: `${null!==Vr&&void 0!==Vr?Vr:to} ${null!==Zr&&void 0!==Zr?Zr:to}`,
            userAgent: null !== or && void 0 !== or ? or : to,
            language: null !== dr && void 0 !== dr ? dr : to,
            mobile: Rr,
            brands: null !== gr && void 0 !== gr ? gr : to,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      ix = () => {
        const {
          name: rr,
          version: Wr
        } = sx().os;
        if (!rr && !Wr) return {};
        const or = {};
        return rr && (or.name = rr), Wr && (or.version = Wr), {
          os: or
        }
      };

    function Px(rr) {
      var Wr, or, mr;
      return {
        id: null !== (Wr = null === (or = Nr.config) || void 0 === or || null === (or = or.sessionTracking) || void 0 === or || null === (mr = or.generateSessionId) || void 0 === mr ? void 0 : mr.call(or)) && void 0 !== Wr ? Wr : zW(),
        attributes: rr
      }
    }
    const jx = () => ({
      sdk: {
        name: "faro-web",
        version: oo
      }
    });
    var rV = class extends ro {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let WV = function(rr) {
      return rr.EXCEPTION = "exception", rr.LOG = "log", rr.MEASUREMENT = "measurement", rr.TRACE = "trace", rr.EVENT = "event", rr
    }({});
    const oV = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function mV(rr, Wr) {
      var or, mr;
      if (void 0 === Wr) return rr;
      if (void 0 === rr) return {
        resourceSpans: Wr
      };
      const xr = null === (or = rr.resourceSpans) || void 0 === or ? void 0 : or[0];
      if (void 0 === xr) return rr;
      const Vr = (null === xr || void 0 === xr ? void 0 : xr.scopeSpans) || [],
        Zr = (null === Wr || void 0 === Wr || null === (mr = Wr[0]) || void 0 === mr ? void 0 : mr.scopeSpans) || [];
      return PW(PW({}, rr), {}, {
        resourceSpans: [PW(PW({}, xr), {}, {
          scopeSpans: [...Vr, ...Zr]
        })]
      })
    }

    function xV(rr) {
      let Wr = {
        meta: {}
      };
      return void 0 !== rr[0] && (Wr.meta = rr[0].meta), rr.forEach((rr => {
        switch (rr.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const or = oV[rr.type],
              mr = Wr[or];
            Wr = PW(PW({}, Wr), {}, {
              [or]: void 0 === mr ? [rr.payload] : [...mr, rr.payload]
            });
            break
          }
          case "trace":
            Wr = PW(PW({}, Wr), {}, {
              traces: mV(Wr.traces, rr.payload.resourceSpans)
            })
        }
      })), Wr
    }
    var VV = class extends rV {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = rr, this.name = "@grafana/faro-web-sdk:transport-console", this.version = oo
      }
      send(rr) {
        var Wr;
        return this.unpatchedConsole[null !== (Wr = this.options.level) && void 0 !== Wr ? Wr : Ko.DEBUG]("New event", xV([rr]))
      }
    };
    const ZV = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      dV = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      RV = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      gV = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      XV = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      nV = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function SV(rr) {
      let {
        weekday: Wr,
        day: or,
        month: mr,
        year: xr,
        hour: Vr,
        minute: Zr,
        second: dr
      } = rr;
      if (xr < 1900 || or < 1 || Vr > 23 || Zr > 59 || dr > 60) return;
      const Rr = 60 === dr,
        gr = new Date(0);
      return gr.setUTCFullYear(xr, mr, or), gr.setUTCHours(Vr, Zr, Rr ? 59 : dr, 0), gr.getUTCDay() === Wr && gr.getUTCDate() === or && gr.getUTCMonth() === mr && gr.getUTCFullYear() === xr && gr.getUTCHours() === Vr && gr.getUTCMinutes() === Zr && gr.getUTCSeconds() === (Rr ? 59 : dr) ? gr.getTime() + (Rr ? 1e3 : 0) : void 0
    }
    var EV = class {
      constructor(rr) {
        this.options = rr, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var rr = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Wr = this.sequence++;
        let or = !1;
        return {
          deliver: function() {
            var or = Ym((function*(or) {
              const mr = rr.options.getNow();
              let xr, Vr = 0;
              for (;;) {
                var Zr, dr, Rr;
                const gr = rr.options.retry.maxAttempts - Vr,
                  Xr = yield rr.runAttempt((() => or(gr, rr.unloading)), Vr > 0);
                if (Vr += Xr.attemptsMade, "success" === Xr.kind) return {
                  kind: "success",
                  attempts: Vr,
                  elapsedTimeMs: rr.options.getNow() - mr
                };
                if (xr = Xr.failure, "terminal" === Xr.kind || rr.unloading) return {
                  kind: "terminal",
                  attempts: Vr,
                  elapsedTimeMs: rr.options.getNow() - mr,
                  failure: xr
                };
                if (Vr >= rr.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Vr,
                  elapsedTimeMs: rr.options.getNow() - mr,
                  failure: xr,
                  reason: "retries-exhausted"
                };
                if (null != Xr.retryAfterMs && Xr.retryAfterMs > rr.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Vr,
                  elapsedTimeMs: rr.options.getNow() - mr,
                  failure: xr,
                  reason: "retry-after-too-long"
                };
                const nr = Math.min(null !== (Zr = Xr.retryAfterMs) && void 0 !== Zr ? Zr : rr.options.retry.initialBackoffMs * Math.pow(rr.options.retry.backoffMultiplier, Vr - 1), rr.options.retry.maxBackoffMs);
                if (null === (dr = (Rr = rr.options).onRetry) || void 0 === dr || dr.call(Rr, nr, Vr + 1), yield rr.waitForTurn(Wr, nr)) {
                  const Wr = rr.options.retry.maxAttempts - Vr,
                    xr = yield rr.runAttempt((() => or(Wr, !0)));
                  return Vr += xr.attemptsMade, {
                    kind: "success" === xr.kind ? "success" : "terminal",
                    attempts: Vr,
                    elapsedTimeMs: rr.options.getNow() - mr,
                    failure: "success" === xr.kind ? void 0 : xr.failure
                  }
                }
              }
            }));
            return function(rr) {
              return or.apply(this, arguments)
            }
          }(),
          release: () => {
            or || (or = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const rr = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Wr of rr) Wr.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((or, mr) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Wr = () => {
                this.inProgress--, this.runNextAttempt()
              };
              rr().then((rr => {
                Wr(), or(rr)
              }), (rr => {
                Wr(), mr(rr)
              }))
            },
            isRedelivery: Wr
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const rr = this.options.getNow(),
            Wr = this.attemptQueue.findIndex((Wr => {
              let {
                isRedelivery: or
              } = Wr;
              return this.unloading || !or || rr >= this.nextSendAt
            }));
          if (Wr < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - rr)));
          const [or] = this.attemptQueue.splice(Wr, 1);
          or.isRedelivery && !this.unloading && (this.nextSendAt = rr + 1), or.run()
        }
      }
      waitForTurn(rr, Wr) {
        const or = Math.min(Wr * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Wr => {
          this.waiting.push({
            sequence: rr,
            readyAt: this.options.getNow() + or,
            resolve: Wr
          }), this.waiting.sort(((rr, Wr) => rr.readyAt === Wr.readyAt ? rr.sequence - Wr.sequence : rr.readyAt - Wr.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const rr = this.waiting[0],
          Wr = rr.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Wr = this.waiting.indexOf(rr);
          Wr >= 0 && this.waiting.splice(Wr, 1), rr.resolve(!1), this.scheduleNext()
        }), Math.max(0, Wr - this.options.getNow()))
      }
    };

    function BV(rr, Wr) {
      if (null == rr) return {};
      var or, mr, xr = function(rr, Wr) {
        if (null == rr) return {};
        var or = {};
        for (var mr in rr)
          if ({}.hasOwnProperty.call(rr, mr)) {
            if (Wr.includes(mr)) continue;
            or[mr] = rr[mr]
          } return or
      }(rr, Wr);
      if (Object.getOwnPropertySymbols) {
        var Vr = Object.getOwnPropertySymbols(rr);
        for (mr = 0; mr < Vr.length; mr++) or = Vr[mr], Wr.includes(or) || {}.propertyIsEnumerable.call(rr, or) && (xr[or] = rr[or])
      }
      return xr
    }

    function NV(rr) {
      const {
        size: Wr,
        concurrency: or
      } = rr, mr = [];
      let xr = 0;
      const Vr = () => {
        if (xr < or && mr.length) {
          const {
            producer: rr,
            resolve: Wr,
            reject: or
          } = mr.shift();
          xr++, rr().then((rr => {
            xr--, Vr(), Wr(rr)
          }), (rr => {
            xr--, Vr(), or(rr)
          }))
        }
      };
      return {
        add: rr => {
          if (mr.length + xr >= Wr) throw new Error("Task buffer full");
          return new Promise(((Wr, or) => {
            mr.push({
              producer: rr,
              resolve: Wr,
              reject: or
            }), Vr()
          }))
        }
      }
    }
    const UV = ["headers"],
      zV = ["keepalive", "signal"],
      DV = new Set([408, 425, 429, 500, 502, 503, 504]),
      pV = new Set([429, 503]);
    let KV = 0,
      LV = 0;
    var lV = class extends Error {};
    var QV = class extends rV {
      constructor(rr) {
        var Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr, Ur, zr;
        super(), this.options = rr, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = oo, this.pendingCustomSends = 0, this.getNow = null !== (Wr = rr.getNow) && void 0 !== Wr ? Wr : Date.now, this.requestTimeoutMs = null !== (or = rr.requestTimeoutMs) && void 0 !== or ? or : 1e4, this.compressionEnabled = null !== (mr = rr.requestCompression) && void 0 !== mr && mr && "undefined" !== typeof CompressionStream, rr.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new EV({
          bufferSize: null !== (xr = rr.bufferSize) && void 0 !== xr ? xr : 30,
          concurrency: null !== (Vr = rr.concurrency) && void 0 !== Vr ? Vr : 5,
          retry: {
            maxAttempts: null !== (Zr = null === (dr = rr.retry) || void 0 === dr ? void 0 : dr.maxAttempts) && void 0 !== Zr ? Zr : 3,
            initialBackoffMs: null !== (Rr = null !== (gr = null === (Xr = rr.retry) || void 0 === Xr ? void 0 : Xr.initialBackoffMs) && void 0 !== gr ? gr : rr.defaultRateLimitBackoffMs) && void 0 !== Rr ? Rr : 1e3,
            maxBackoffMs: null !== (nr = null === (Sr = rr.retry) || void 0 === Sr ? void 0 : Sr.maxBackoffMs) && void 0 !== nr ? nr : 3e4,
            backoffMultiplier: null !== (Er = null === (Br = rr.retry) || void 0 === Br ? void 0 : Br.backoffMultiplier) && void 0 !== Er ? Er : 2
          },
          getNow: this.getNow,
          getRandom: null !== (Nr = rr.getRandom) && void 0 !== Nr ? Nr : Math.random,
          onRetry: (rr, Wr) => {
            this.logDebug(`Retrying failed request after ${rr}ms. Attempt ${Wr}.`)
          }
        }), this.customPromiseBuffer = NV({
          size: null !== (Ur = rr.bufferSize) && void 0 !== Ur ? Ur : 30,
          concurrency: null !== (zr = rr.concurrency) && void 0 !== zr ? zr : 5
        }), this.defaultPromiseBuffer = {
          add: rr => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(rr);
            const Wr = this.deliveryQueue.reserve();
            if (!Wr) throw new Error("Task buffer full");
            return this.runBufferedTask(Wr, rr)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (rr => {
          rr.persisted && this.deliveryQueue.resume()
        })))
      }
      send(rr) {
        var Wr = this;
        return Ym((function*() {
          const or = Wr.promiseBuffer;
          if (or !== Wr.defaultPromiseBuffer || or.add !== Wr.defaultBufferAdd) {
            Wr.pendingCustomSends++;
            try {
              yield or.add((() => Wr.deliver(rr)))
            } catch (mr) {
              Wr.logError("Permanent delivery failure", {
                error: mr,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Wr.pendingCustomSends--
            }
          } else yield Wr.deliver(rr)
        }))()
      }
      runBufferedTask(rr, Wr) {
        return Ym((function*() {
          let or;
          try {
            return yield rr.deliver(Ym((function*() {
              return or = yield Wr(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), or
          } finally {
            rr.release()
          }
        }))()
      }
      deliver(rr) {
        var Wr = this;
        return Ym((function*() {
          const or = Wr.deliveryQueue.reserve();
          if (or) try {
            const mr = yield Wr.prepareRequest(rr), xr = yield or.deliver(((rr, or) => Wr.performAttempt(mr, rr, or)));
            "terminal" === xr.kind && Wr.logError("retries-exhausted" === xr.reason ? "Delivery retries exhausted" : "Permanent delivery failure", XW(XW({}, xr.failure), {}, {
              reason: xr.reason,
              attempts: xr.attempts,
              elapsedTimeMs: xr.elapsedTimeMs
            }))
          } catch (mr) {
            Wr.logError("Permanent delivery failure", {
              error: mr,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            or.release()
          } else Wr.logError("Permanent delivery failure", {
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
        var Wr = this;
        return Ym((function*() {
          var or, mr;
          const xr = xV(rr),
            Vr = null === (or = xr.meta.session) || void 0 === or ? void 0 : or.id,
            Zr = JSON.stringify(xr),
            dr = null !== (mr = Wr.options.requestOptions) && void 0 !== mr ? mr : {},
            {
              headers: Rr = {}
            } = dr,
            gr = BV(dr, UV),
            {
              keepalive: Xr,
              signal: nr
            } = gr,
            Sr = BV(gr, zV),
            Er = {};
          for (const [rr, Wr] of Object.entries(Rr)) Er[rr] = "function" === typeof Wr ? yield Wr(): Wr;
          let Br = Zr,
            Nr = function(rr) {
              return "undefined" === typeof TextEncoder ? rr.length : (new TextEncoder).encode(rr).byteLength
            }(Zr);
          const Ur = {};
          return Wr.compressionEnabled && (Br = yield Wr.compress(Zr), Nr = Br.size, Ur["Content-Encoding"] = "gzip"), {
            bodySize: Nr,
            sessionId: Vr,
            requestInit: XW({
              method: "POST",
              headers: XW(XW(XW(XW(XW({
                "Content-Type": "application/json"
              }, Ur), Er), Wr.options.apiKey ? {
                "x-api-key": Wr.options.apiKey
              } : {}), Vr ? {
                "x-faro-session-id": Vr
              } : {}), {}, {
                "Idempotency-Key": zW(20)
              }),
              body: Br
            }, Sr)
          }
        }))()
      }
      performAttempt(rr, Wr, or) {
        var mr = this;
        return Ym((function*() {
          var xr;
          const Vr = null === (xr = mr.options.requestOptions) || void 0 === xr ? void 0 : xr.signal;
          if (null === Vr || void 0 === Vr ? void 0 : Vr.aborted) return {
            kind: "terminal",
            failure: {
              error: Vr.reason
            },
            attemptsMade: 0
          };
          let Zr = 0;
          try {
            var dr;
            const xr = yield mr.fetchWithKeepaliveFallback(rr.requestInit, rr.bodySize, !!or || (null === (dr = mr.options.requestOptions) || void 0 === dr ? void 0 : dr.keepalive), Wr, (() => Zr++));
            if (mr.handleResponse(xr, rr.sessionId), xr.status >= 200 && xr.status < 300) return {
              kind: "success",
              attemptsMade: Zr
            };
            const Vr = {
              status: xr.status
            };
            return !DV.has(xr.status) || or ? {
              kind: "terminal",
              failure: Vr,
              attemptsMade: Zr
            } : {
              kind: "retry",
              failure: Vr,
              attemptsMade: Zr,
              retryAfterMs: pV.has(xr.status) ? mr.getRetryAfterDelayMs(xr) : void 0
            }
          } catch (Rr) {
            const rr = {
              error: Rr
            };
            return (null === Vr || void 0 === Vr ? void 0 : Vr.aborted) || !mr.isFetchNetworkError(Rr) || or ? {
              kind: "terminal",
              failure: rr,
              attemptsMade: Zr
            } : {
              kind: "retry",
              failure: rr,
              attemptsMade: Zr
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(rr, Wr, or, mr, xr) {
        var Vr = this;
        return Ym((function*() {
          const Zr = Vr.getNow(),
            dr = Vr.reserveKeepalive(Wr, or);
          try {
            return yield Vr.fetchWithTimeout(XW(XW({}, rr), {}, {
              keepalive: dr.keepalive
            }), Vr.requestTimeoutMs, xr)
          } catch (gr) {
            var Rr;
            if (dr.keepalive && mr > 1 && Vr.isFetchNetworkError(gr) && !(gr instanceof lV) && !(null === (Rr = Vr.options.requestOptions) || void 0 === Rr || null === (Rr = Rr.signal) || void 0 === Rr ? void 0 : Rr.aborted)) {
              Vr.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Wr = Vr.requestTimeoutMs - (Vr.getNow() - Zr);
              return Vr.fetchWithTimeout(XW(XW({}, rr), {}, {
                keepalive: !1
              }), Wr, xr)
            }
            throw gr
          } finally {
            dr.release()
          }
        }))()
      }
      fetchWithTimeout(rr, Wr, or) {
        var mr = this;
        return Ym((function*() {
          var xr;
          const Vr = null === (xr = mr.options.requestOptions) || void 0 === xr ? void 0 : xr.signal;
          if (mr.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return or(), fetch(mr.options.url, XW(XW({}, rr), {}, {
            signal: Vr
          }));
          if (Wr <= 0) throw new lV("Request timed out");
          const Zr = new AbortController,
            dr = () => Zr.abort(null === Vr || void 0 === Vr ? void 0 : Vr.reason);
          null === Vr || void 0 === Vr || Vr.addEventListener("abort", dr, {
            once: !0
          });
          let Rr = !1;
          const gr = setTimeout((() => {
            Rr = !0, Zr.abort()
          }), Wr);
          try {
            return or(), yield fetch(mr.options.url, XW(XW({}, rr), {}, {
              signal: Zr.signal
            }))
          } catch (Xr) {
            if (Rr && !(null === Vr || void 0 === Vr ? void 0 : Vr.aborted)) throw new lV("Request timed out");
            throw Xr
          } finally {
            clearTimeout(gr), null === Vr || void 0 === Vr || Vr.removeEventListener("abort", dr)
          }
        }))()
      }
      getRetryAfterDelayMs(rr) {
        const Wr = rr.headers.get("Retry-After");
        if (!Wr) return;
        if (/^\d+$/.test(Wr)) {
          const rr = 1e3 * Number(Wr);
          return Number.isFinite(rr) ? rr : Number.POSITIVE_INFINITY
        }
        const or = this.getNow(),
          mr = function(rr, Wr) {
            const or = ZV.exec(rr);
            if (or) {
              const [, rr, Wr, mr, xr, Vr, Zr, dr] = or;
              return SV({
                weekday: gV.indexOf(rr),
                day: Number(Wr),
                month: nV.indexOf(mr),
                year: Number(xr),
                hour: Number(Vr),
                minute: Number(Zr),
                second: Number(dr)
              })
            }
            const mr = dV.exec(rr);
            if (mr) {
              const [, rr, or, Zr, dr, Rr, gr, Xr] = mr, nr = new Date(Wr);
              if (Number.isNaN(nr.getTime())) return;
              const Sr = nr.getUTCFullYear();
              let Er = 100 * Math.floor(Sr / 100) + Number(dr);
              Er < Sr && (Er += 100);
              const Br = nV.indexOf(Zr),
                Nr = {
                  month: Br,
                  day: Number(or),
                  hour: Number(Rr),
                  minute: Number(gr),
                  second: Number(Xr),
                  millisecond: 0
                },
                Ur = {
                  month: nr.getUTCMonth(),
                  day: nr.getUTCDate(),
                  hour: nr.getUTCHours(),
                  minute: nr.getUTCMinutes(),
                  second: nr.getUTCSeconds(),
                  millisecond: nr.getUTCMilliseconds()
                };
              return (Er > Sr + 50 || Er === Sr + 50 && (Vr = Ur, ((xr = Nr).month - Vr.month || xr.day - Vr.day || xr.hour - Vr.hour || xr.minute - Vr.minute || xr.second - Vr.second || xr.millisecond - Vr.millisecond) > 0)) && (Er -= 100), SV({
                weekday: XV.indexOf(rr),
                day: Number(or),
                month: Br,
                year: Er,
                hour: Number(Rr),
                minute: Number(gr),
                second: Number(Xr)
              })
            }
            var xr, Vr;
            const Zr = RV.exec(rr);
            if (!Zr) return;
            const [, dr, Rr, gr, Xr, nr, Sr, Er, Br] = Zr;
            return SV({
              weekday: gV.indexOf(dr),
              day: Number(null !== gr && void 0 !== gr ? gr : Xr),
              month: nV.indexOf(Rr),
              year: Number(Br),
              hour: Number(nr),
              minute: Number(Sr),
              second: Number(Er)
            })
          }(Wr, or);
        return null == mr ? void 0 : Math.max(0, mr - or)
      }
      reserveKeepalive(rr, Wr) {
        if (!1 === Wr || rr > 6e4 || KV + rr > 6e4 || LV >= 9) return {
          keepalive: !1,
          release: qW
        };
        KV += rr, LV++;
        let or = !1;
        return {
          keepalive: !0,
          release: () => {
            or || (or = !0, KV -= rr, LV--)
          }
        }
      }
      handleResponse(rr, Wr) {
        202 === rr.status && "invalid" === rr.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Wr), rr.text().catch(qW)
      }
      isFetchNetworkError(rr) {
        return rr instanceof TypeError || rr instanceof lV || rr instanceof DOMException && "AbortError" === rr.name
      }
      compress(rr) {
        return Ym((function*() {
          const Wr = [],
            or = new ReadableStream({
              start(Wr) {
                Wr.enqueue((new TextEncoder).encode(rr)), Wr.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: rr,
              value: mr
            } = yield or.read();
            if (rr) return new Blob(Wr);
            Wr.push(mr)
          }
        }))()
      }
      extendFaroSession(rr, Wr, or) {
        var mr, xr;
        const Vr = rr.sessionTracking;
        if (!(null === Vr || void 0 === Vr ? void 0 : Vr.enabled)) return void Wr("Session expired.");
        const {
          fetchUserSession: Zr,
          storeUserSession: dr
        } = JW(Vr), Rr = null === (mr = this.metas.value.session) || void 0 === mr ? void 0 : mr.id, gr = null === (xr = Zr()) || void 0 === xr ? void 0 : xr.sessionId;
        or && or === Rr && or === gr ? (wW({
          fetchUserSession: Zr,
          storeUserSession: dr
        })({
          forceSessionExtend: !0
        }), Wr("Session expired; created new session.")) : Wr("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const FV = () => {
      const rr = window.k6;
      return {
        k6: XW({
          isK6Browser: !0
        }, (null === rr || void 0 === rr ? void 0 : rr.testRunId) && {
          testRunId: null === rr || void 0 === rr ? void 0 : rr.testRunId
        })
      }
    };
    let aV, CV;

    function AV() {
      let {
        generatePageId: rr,
        initialPageMeta: Wr
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const or = location.href;
        return fr(rr) && aV !== or && (aV = or, CV = rr(location)), {
          page: XW(XW({
            url: or
          }, CV ? {
            id: CV
          } : {}), Wr)
        }
      }
    }

    function fV() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jW,
        Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const or = uW;
      return Wr > 0 && (or.error = Wr >= 1 ? function() {
        for (var Wr = arguments.length, mr = new Array(Wr), xr = 0; xr < Wr; xr++) mr[xr] = arguments[xr];
        rr.error(`${or.prefix}\n`, ...mr)
      } : qW, or.warn = Wr >= 2 ? function() {
        for (var Wr = arguments.length, mr = new Array(Wr), xr = 0; xr < Wr; xr++) mr[xr] = arguments[xr];
        rr.warn(`${or.prefix}\n`, ...mr)
      } : qW, or.info = Wr >= 3 ? function() {
        for (var Wr = arguments.length, mr = new Array(Wr), xr = 0; xr < Wr; xr++) mr[xr] = arguments[xr];
        rr.info(`${or.prefix}\n`, ...mr)
      } : qW, or.debug = Wr >= 4 ? function() {
        for (var Wr = arguments.length, mr = new Array(Wr), xr = 0; xr < Wr; xr++) mr[xr] = arguments[xr];
        rr.debug(`${or.prefix}\n`, ...mr)
      } : qW), or
    }
    const wV = "faro",
      OV = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      kV = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function hV(rr) {
      var Wr, or, xr, Vr, Zr, dr;
      const Rr = [],
        Xr = fV(rr.unpatchedConsole, rr.internalLoggerLevel);
      rr.transports ? ((rr.url || rr.apiKey) && Xr.error('if "transports" is defined, "url" and "apiKey" should not be defined'), Rr.push(...rr.transports)) : rr.url ? Rr.push(new QV({
        url: rr.url,
        apiKey: rr.apiKey,
        requestCompression: rr.requestCompression
      })) : Xr.error('either "url" or "transports" must be defined');
      const {
        dedupe: nr = !0,
        eventDomain: Sr = mr,
        globalObjectKey: Er = wV,
        instrumentations: Br = Hx(),
        internalLoggerLevel: Nr = TW,
        isolate: Ur = !1,
        logArgsSerializer: zr = ho,
        metas: Dr = bV(rr),
        paused: pr = !1,
        preventGlobalExposure: Kr = !1,
        unpatchedConsole: Lr = jW,
        url: lr,
        experimental: Qr
      } = rr, Fr = BV(rr, kV), ar = null !== (Wr = null === Qr || void 0 === Qr ? void 0 : Qr.trackNavigation) && void 0 !== Wr && Wr, Cr = {
        dataAttributeName: rx(null !== (or = null === (xr = rr.userActionsInstrumentation) || void 0 === xr ? void 0 : xr.dataAttributeName) && void 0 !== or ? or : im),
        excludeItem: null === (Vr = rr.userActionsInstrumentation) || void 0 === Vr ? void 0 : Vr.excludeItem,
        initialActivityTimeout: Wx(null === (Zr = rr.userActionsInstrumentation) || void 0 === Zr ? void 0 : Zr.initialActivityTimeout, 100, (rr => Xr.warn(rr)))
      };
      return XW(XW({}, Fr), {}, {
        batching: XW(XW({}, OV), rr.batching),
        dedupe: nr,
        globalObjectKey: Er,
        instrumentations: cV(Br, rr),
        internalLoggerLevel: Nr,
        isolate: Ur,
        logArgsSerializer: zr,
        metas: Dr,
        parseStacktrace: Uo,
        paused: pr,
        preventGlobalExposure: Kr,
        transports: Rr,
        unpatchedConsole: Lr,
        eventDomain: Sr,
        ignoreUrls: [...null !== (dr = rr.ignoreUrls) && void 0 !== dr ? dr : [], ...lr ? [lr] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: XW(XW(XW({}, gr), rr.sessionTracking), GV({
          trackGeolocation: rr.trackGeolocation,
          sessionTracking: rr.sessionTracking
        })),
        userActionsInstrumentation: Cr,
        experimental: {
          trackNavigation: ar
        }
      })
    }

    function cV(rr, Wr) {
      let {
        experimental: or
      } = Wr;
      var mr;
      const xr = null !== (mr = null === or || void 0 === or ? void 0 : or.trackNavigation) && void 0 !== mr && mr;
      return rr.filter((rr => !("@grafana/faro-web-sdk:instrumentation-navigation" === rr.name && !xr)))
    }

    function bV(rr) {
      var Wr, or, mr;
      const {
        page: xr,
        generatePageId: Vr
      } = null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.pageTracking) && void 0 !== Wr ? Wr : {}, Zr = [yx, ix, AV({
        generatePageId: Vr,
        initialPageMeta: xr
      }), ...null !== (or = rr.metas) && void 0 !== or ? or : [], jx];
      return Ar(null === (mr = window) || void 0 === mr ? void 0 : mr.k6) ? [...Zr, FV] : Zr
    }

    function GV(rr) {
      let {
        trackGeolocation: Wr,
        sessionTracking: or
      } = rr;
      var mr;
      const xr = {};
      return ar(Wr) && (xr.geoLocationTrackingEnabled = Wr), Tr(xr) ? {} : {
        session: XW(XW({}, null !== (mr = null === or || void 0 === or ? void 0 : or.session) && void 0 !== mr ? mr : {}), {}, {
          overrides: xr
        })
      }
    }
    const tV = new WeakSet;

    function eV(rr) {
      return tV.add(rr), rr
    }

    function IV(rr, Wr) {
      if (rr.capture) return eV(rr.capture(Wr));
      const or = eV(rr.value);
      return null === Wr || void 0 === Wr || Wr(), or
    }

    function vV(rr) {
      const Wr = `__faroBundleId_${rr}`,
        or = null === Xr || void 0 === Xr ? void 0 : Xr[Wr];
      if ("string" === typeof or && "" !== or) return or;
      const mr = "undefined" !== typeof window ? window[Wr] : void 0;
      return "string" === typeof mr && "" !== mr ? mr : void 0
    }

    function MV(rr) {
      var Wr, or;
      const mr = rr.config.app.name,
        xr = mr ? function(rr) {
          return null === Xr || void 0 === Xr ? void 0 : Xr[`__faroGitHash_${rr}`]
        }(mr) : void 0,
        Vr = {
          sdk: {
            version: oo,
            name: "faro"
          },
          app: PW({
            bundleId: mr && vV(mr)
          }, void 0 !== xr ? {
            gitHash: xr
          } : {})
        },
        Zr = null === (Wr = rr.config.sessionTracking) || void 0 === Wr ? void 0 : Wr.session;
      Zr && rr.api.setSession(Zr), rr.config.app && (Vr.app = PW(PW({}, rr.config.app), Vr.app)), rr.config.user && (Vr.user = rr.config.user), rr.config.view && (Vr.view = rr.config.view), rr.metas.add(Vr, ...null !== (or = rr.config.metas) && void 0 !== or ? or : [])
    }
    var JV = class {
      constructor(rr, Wr) {
        var or, mr;
        this.signalBuffer = [], this.itemLimit = null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.itemLimit) && void 0 !== or ? or : 50, this.sendTimeout = null !== (mr = null === Wr || void 0 === Wr ? void 0 : Wr.sendTimeout) && void 0 !== mr ? mr : 250, this.paused = (null === Wr || void 0 === Wr ? void 0 : Wr.paused) || !1, this.sendFn = rr, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const Wr = new Map;
        return rr.forEach((rr => {
          const or = JSON.stringify(rr.meta);
          let mr = Wr.get(or);
          mr = void 0 === mr ? [rr] : [...mr, rr], Wr.set(or, mr)
        })), Array.from(Wr.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const rr = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(rr).forEach(this.sendFn)
        } catch (Wr) {
          throw this.signalBuffer = [...rr, ...this.signalBuffer], this.trimBufferToLimit(), Wr
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function qV(rr, Wr, or, mr) {
      var xr;
      Wr.debug("Initializing transports");
      const Vr = [];
      let Zr = [];
      const dr = rr => {
        let Wr = rr;
        for (const mr of Zr) {
          const rr = Wr.map(mr).filter(Boolean);
          if (0 === rr.length) return [];
          Wr = HV(rr, or)
        }
        return Wr
      };
      let Rr;
      (null === (xr = or.batching) || void 0 === xr ? void 0 : xr.enabled) && (Rr = new JV((rr => {
        const or = dr(rr);
        if (0 !== or.length)
          for (const mr of Vr) Wr.debug(`Transporting item using ${mr.name}\n`, or), mr.isBatched() && mr.send(or)
      }), {
        sendTimeout: or.batching.sendTimeout,
        itemLimit: or.batching.itemLimit,
        paused: or.paused
      }));
      return {
        add: function() {
          Wr.debug("Adding transports");
          for (var xr = arguments.length, Zr = new Array(xr), dr = 0; dr < xr; dr++) Zr[dr] = arguments[dr];
          Zr.forEach((xr => {
            Wr.debug(`Adding "${xr.name}" transport`), Vr.some((rr => rr === xr)) ? Wr.warn(`Transport ${xr.name} is already added`) : (xr.unpatchedConsole = rr, xr.internalLogger = Wr, xr.config = or, xr.metas = mr, Vr.push(xr))
          }))
        },
        addBeforeSendHooks: function() {
          Wr.debug("Adding beforeSendHooks\n", Zr);
          for (var rr = arguments.length, or = new Array(rr), mr = 0; mr < rr; mr++) or[mr] = arguments[mr];
          or.forEach((rr => {
            rr && Zr.push(rr)
          }))
        },
        getBeforeSendHooks: () => [...Zr],
        execute: rr => {
          var xr;
          if (!or.paused && vW(mr).shouldCapture()) {
            if (nr = rr.meta, !tV.has(nr)) {
              var Zr, gr, Xr;
              const Wr = null === (Zr = mr.value.session) || void 0 === Zr ? void 0 : Zr.id,
                xr = IV(mr);
              if (or.paused) return;
              const Vr = PW({}, rr.meta);
              (null === (gr = Vr.session) || void 0 === gr ? void 0 : gr.id) === Wr && (null === (Xr = xr.session) || void 0 === Xr ? void 0 : Xr.id) !== Wr && (void 0 === xr.session ? delete Vr.session : Vr.session = xr.session), rr = PW(PW({}, rr), {}, {
                meta: eV(Vr)
              })
            }
            var nr;
            (null === (xr = or.batching) || void 0 === xr ? void 0 : xr.enabled) && (null === Rr || void 0 === Rr || Rr.addItem(rr)), (rr => {
              var mr;
              if ((null === (mr = or.batching) || void 0 === mr ? void 0 : mr.enabled) && Vr.every((rr => rr.isBatched()))) return;
              const [xr] = dr([rr]);
              if (void 0 !== xr)
                for (const dr of Vr) {
                  var Zr;
                  Wr.debug(`Transporting item using ${dr.name}\n`, xr), dr.isBatched() ? (null === (Zr = or.batching) || void 0 === Zr ? void 0 : Zr.enabled) || dr.send([xr]) : dr.send(xr)
                }
            })(rr)
          }
        },
        isPaused: () => or.paused,
        pause: () => {
          Wr.debug("Pausing transports"), null === Rr || void 0 === Rr || Rr.pause(), or.paused = !0
        },
        remove: function() {
          Wr.debug("Removing transports");
          for (var rr = arguments.length, or = new Array(rr), mr = 0; mr < rr; mr++) or[mr] = arguments[mr];
          or.forEach((rr => {
            Wr.debug(`Removing "${rr.name}" transport`);
            const or = Vr.indexOf(rr); - 1 !== or ? Vr.splice(or, 1) : Wr.warn(`Transport "${rr.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var rr = arguments.length, or = new Array(rr), mr = 0; mr < rr; mr++) or[mr] = arguments[mr];
          Wr.debug("Removing beforeSendHooks"), Zr = Zr.filter((rr => !or.includes(rr)))
        },
        get transports() {
          return [...Vr]
        },
        unpause: () => {
          Wr.debug("Unpausing transports"), null === Rr || void 0 === Rr || Rr.start(), or.paused = !1
        }
      }
    }

    function HV(rr, Wr) {
      if (Wr.preserveOriginalError)
        for (const or of rr) "exception" === or.type && delete or.payload.originalError;
      return rr
    }
    let uV = jW;

    function TV(rr) {
      var Wr;
      return uV = null !== (Wr = rr.unpatchedConsole) && void 0 !== Wr ? Wr : uV, uV
    }
    let YV, sV = uW;

    function yV(rr, Wr) {
      return sV = fV(rr, Wr.internalLoggerLevel), sV
    }

    function iV(rr) {
      let {
        internalLogger: Wr,
        config: or,
        metas: mr,
        transports: xr,
        tracesApi: Vr,
        userActionsApi: Zr
      } = rr;
      var dr;
      Wr.debug("Initializing exceptions API");
      let Rr = null;
      YV = null !== (dr = or.parseStacktrace) && void 0 !== dr ? dr : YV;
      const gr = rr => {
          Wr.debug("Changing stacktrace parser"), YV = null !== rr && void 0 !== rr ? rr : YV
        },
        {
          ignoreErrors: Xr = [],
          preserveOriginalError: nr
        } = or;
      return gr(or.parseStacktrace), {
        changeStacktraceParser: gr,
        getStacktraceParser: () => YV,
        pushError: function(rr) {
          let {
            skipDedupe: dr,
            stackFrames: gr,
            type: Sr,
            context: Er,
            spanContext: Br,
            timestampOverwriteMs: Nr,
            originalError: Ur,
            fingerprint: zr,
            fatal: Dr
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(rr, Wr) {
              const {
                message: or,
                name: mr,
                stack: xr
              } = Wr;
              return Vr = rr, Zr = or + " " + mr + " " + xr, Vr.some((rr => lr(rr) ? Zr.includes(rr) : !!Zr.match(rr)));
              var Vr, Zr
            }(Xr, null !== Ur && void 0 !== Ur ? Ur : rr)) try {
            var pr, Kr;
            if (!vW(mr).shouldCapture()) return;
            const Xr = GW(PW(PW({}, function(rr) {
                let Wr = rr.cause;
                tr(Wr) ? Wr = rr.cause.toString() : null !== Wr && (Ar(rr.cause) || wr(rr.cause)) ? Wr = bW(rr.cause) : null != Wr && (Wr = rr.cause.toString());
                return null == Wr ? {} : {
                  cause: Wr
                }
              }(null !== Ur && void 0 !== Ur ? Ur : rr)), null !== Er && void 0 !== Er ? Er : {})),
              lr = PW(PW(PW(PW({
                type: Sr || rr.name || "Error",
                value: rr.message,
                timestamp: Nr ? NW(Nr) : BW(),
                trace: Br ? {
                  trace_id: Br.traceId,
                  span_id: Br.spanId
                } : Vr.getTraceContext()
              }, Tr(Xr) ? {} : {
                context: Xr
              }), nr ? {
                originalError: Ur
              } : {}), zr ? {
                fingerprint: zr
              } : {}), void 0 !== Dr ? {
                fatal: Dr
              } : {});
            gr = null !== (pr = gr) && void 0 !== pr ? pr : rr.stack ? null === YV || void 0 === YV ? void 0 : YV(rr).frames : void 0, (null === gr || void 0 === gr ? void 0 : gr.length) && (lr.stacktrace = {
              frames: gr
            });
            const Qr = {
              type: lr.type,
              value: lr.value,
              stacktrace: lr.stacktrace,
              context: lr.context,
              fingerprint: lr.fingerprint,
              fatal: null !== (Kr = lr.fatal) && void 0 !== Kr && Kr
            };
            if (!dr && or.dedupe && !Lr(Rr) && DW(Qr, Rr)) return void Wr.debug("Skipping error push because it is the same as the last one\n", lr);
            const Fr = Rr,
              ar = IV(mr);
            if (Rr !== Fr && !dr && or.dedupe && DW(Qr, Rr)) return;
            Rr = Qr;
            const Cr = {
              meta: ar,
              payload: lr,
              type: "exception"
            };
            Wr.debug("Pushing exception\n", Cr), ax(Zr.getActiveUserAction(), Cr) || xr.execute(Cr)
          } catch (Qr) {
            Wr.error("Error pushing event", Qr)
          }
        }
      }
    }

    function PV(rr, Wr, or, mr, xr) {
      Wr.debug("Initializing API");
      let Vr = null;
      const Zr = function(rr) {
          let {
            transports: Wr,
            internalLogger: or,
            config: mr,
            pushEvent: xr
          } = rr;
          var Vr;
          const Zr = null === (Vr = mr.userActionsInstrumentation) || void 0 === Vr ? void 0 : Vr.excludeItem;
          let dr;
          const Rr = () => dr;
          return {
            startUserAction: (rr, mr, Vr) => {
              if (void 0 === Rr()) {
                const or = new Qx({
                  name: rr,
                  transports: Wr,
                  attributes: mr,
                  trigger: (null === Vr || void 0 === Vr ? void 0 : Vr.triggerName) || "faroApiCall",
                  importance: (null === Vr || void 0 === Vr ? void 0 : Vr.importance) || Lx.Normal,
                  trackUserActionsExcludeItem: Zr,
                  pushEvent: xr
                });
                return or.filter((rr => [3, 2].includes(rr))).first().subscribe((() => {
                  dr = void 0
                })), Fx.notify({
                  type: Kx,
                  userAction: or,
                  initialActivityTimeout: null === Vr || void 0 === Vr ? void 0 : Vr.initialActivityTimeout
                }), dr = or, dr
              }
              or.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: Rr
          }
        }({
          transports: xr,
          config: or,
          internalLogger: Wr,
          pushEvent: (rr, or, mr, xr) => {
            Vr ? Vr(rr, or, mr, xr) : Wr.warn("pushEventImpl is not initialized. Event dropped:", {
              name: rr,
              attributes: or,
              domain: mr,
              options: xr
            })
          }
        }),
        dr = function(rr, Wr, or, mr, xr) {
          let Vr;
          return Wr.debug("Initializing traces API"), {
            getOTEL: () => Vr,
            getTraceContext: () => {
              const rr = null === Vr || void 0 === Vr ? void 0 : Vr.trace.getSpanContext(Vr.context.active());
              return rr ? {
                trace_id: rr.traceId,
                span_id: rr.spanId
              } : void 0
            },
            initOTEL: (rr, or) => {
              Wr.debug("Initializing OpenTelemetry"), Vr = {
                trace: rr,
                context: or
              }
            },
            isOTELInitialized: () => !!Vr,
            pushTraces: rr => {
              try {
                if (!vW(mr).shouldCapture()) return;
                const or = {
                  type: "trace",
                  payload: rr,
                  meta: IV(mr)
                };
                Wr.debug("Pushing trace\n", or), xr.execute(or)
              } catch (or) {
                Wr.error("Error pushing trace\n", or)
              }
            }
          }
        }(0, Wr, 0, mr, xr),
        Rr = {
          unpatchedConsole: rr,
          internalLogger: Wr,
          userActionsApi: Zr,
          config: or,
          metas: mr,
          transports: xr,
          tracesApi: dr
        },
        gr = function(rr) {
          let {
            internalLogger: Wr,
            config: or,
            metas: mr,
            transports: xr,
            tracesApi: Vr,
            userActionsApi: Zr
          } = rr, dr = null;
          return {
            pushEvent: function(rr, Rr, gr) {
              let {
                skipDedupe: Xr,
                spanContext: nr,
                timestampOverwriteMs: Sr,
                customPayloadTransformer: Er = rr => rr
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!vW(mr).shouldCapture()) return;
                const Br = GW(Rr),
                  Nr = Er({
                    name: rr,
                    domain: null !== gr && void 0 !== gr ? gr : or.eventDomain,
                    attributes: Tr(Br) ? void 0 : Br,
                    timestamp: Sr ? NW(Sr) : BW(),
                    trace: nr ? {
                      trace_id: nr.traceId,
                      span_id: nr.spanId
                    } : Vr.getTraceContext()
                  }),
                  Ur = {
                    name: Nr.name,
                    attributes: Nr.attributes,
                    domain: Nr.domain
                  };
                if (!Xr && or.dedupe && !Lr(dr) && DW(Ur, dr)) return void Wr.debug("Skipping event push because it is the same as the last one\n", Nr);
                const zr = dr,
                  Dr = IV(mr);
                if (dr !== zr && !Xr && or.dedupe && DW(Ur, dr)) return;
                dr = Ur;
                const pr = {
                  meta: Dr,
                  payload: Nr,
                  type: "event"
                };
                Wr.debug("Pushing event\n", pr), ax(Zr.getActiveUserAction(), pr) || xr.execute(pr)
              } catch (Br) {
                Wr.error("Error pushing event", Br)
              }
            }
          }
        }(Rr);
      return Vr = gr.pushEvent, PW(PW(PW(PW(PW(PW(PW({}, dr), iV(Rr)), function(rr) {
        let Wr, or, mr, xr, {
          internalLogger: Vr,
          metas: Zr
        } = rr;
        Vr.debug("Initializing meta API");
        const dr = rr => {
            or && Zr.remove(or), or = {
              user: rr
            }, Zr.add(or)
          },
          Rr = (rr, or) => {
            var mr;
            const xr = null === or || void 0 === or ? void 0 : or.overrides,
              Vr = xr ? {
                overrides: PW(PW({}, null === Wr || void 0 === Wr || null === (mr = Wr.session) || void 0 === mr ? void 0 : mr.overrides), xr)
              } : {};
            Wr && Zr.remove(Wr), Wr = {
              session: PW(PW({}, Tr(rr) ? void 0 : rr), Vr)
            }, Zr.add(Wr)
          },
          gr = (rr, Wr) => {
            vW(Zr).notifySessionUpdate({
              type: "replace",
              session: rr,
              overrides: null === Wr || void 0 === Wr ? void 0 : Wr.overrides
            }), Rr(rr, Wr)
          },
          Xr = () => Zr.value.session,
          nr = () => Zr.value.page;
        return {
          setUser: dr,
          resetUser: dr,
          setSession: gr,
          resetSession: gr,
          getSession: Xr,
          setView: (rr, Wr) => {
            var or;
            if ((null === Wr || void 0 === Wr ? void 0 : Wr.overrides) && (vW(Zr).notifySessionUpdate({
                type: "overrides",
                overrides: Wr.overrides
              }), Rr(Xr(), {
                overrides: Wr.overrides
              })), (null === mr || void 0 === mr || null === (or = mr.view) || void 0 === or ? void 0 : or.name) === (null === rr || void 0 === rr ? void 0 : rr.name)) return;
            const xr = mr;
            mr = {
              view: rr
            }, Zr.add(mr), xr && Zr.remove(xr)
          },
          getView: () => Zr.value.view,
          setPage: rr => {
            var Wr;
            const or = lr(rr) ? PW(PW({}, null !== (Wr = null === xr || void 0 === xr ? void 0 : xr.page) && void 0 !== Wr ? Wr : nr()), {}, {
              id: rr
            }) : rr;
            xr && Zr.remove(xr), xr = {
              page: or
            }, Zr.add(xr)
          },
          getPage: nr
        }
      }(Rr)), function(rr) {
        let {
          internalLogger: Wr,
          config: or,
          metas: mr,
          transports: xr,
          tracesApi: Vr,
          userActionsApi: Zr
        } = rr;
        var dr;
        Wr.debug("Initializing logs API");
        let Rr = null;
        const gr = null !== (dr = or.logArgsSerializer) && void 0 !== dr ? dr : ho;
        return {
          pushLog: function(rr) {
            let {
              context: dr,
              level: Xr,
              skipDedupe: nr,
              spanContext: Sr,
              timestampOverwriteMs: Er
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!vW(mr).shouldCapture()) return;
              const Br = GW(dr),
                Nr = {
                  message: gr(rr),
                  level: null !== Xr && void 0 !== Xr ? Xr : "log",
                  context: Tr(Br) ? void 0 : Br,
                  timestamp: Er ? NW(Er) : BW(),
                  trace: Sr ? {
                    trace_id: Sr.traceId,
                    span_id: Sr.spanId
                  } : Vr.getTraceContext()
                },
                Ur = {
                  message: Nr.message,
                  level: Nr.level,
                  context: Nr.context
                };
              if (!nr && or.dedupe && !Lr(Rr) && DW(Ur, Rr)) return void Wr.debug("Skipping log push because it is the same as the last one\n", Nr);
              const zr = Rr,
                Dr = IV(mr);
              if (Rr !== zr && !nr && or.dedupe && DW(Ur, Rr)) return;
              Rr = Ur;
              const pr = {
                type: "log",
                payload: Nr,
                meta: Dr
              };
              Wr.debug("Pushing log\n", pr), ax(Zr.getActiveUserAction(), pr) || xr.execute(pr)
            } catch (Br) {
              Wr.error("Error pushing log\n", Br)
            }
          }
        }
      }(Rr)), function(rr) {
        let {
          internalLogger: Wr,
          config: or,
          metas: mr,
          transports: xr,
          tracesApi: Vr,
          userActionsApi: Zr
        } = rr;
        Wr.debug("Initializing measurements API");
        let dr = null;
        return {
          pushMeasurement: function(rr) {
            let {
              skipDedupe: Rr,
              context: gr,
              spanContext: Xr,
              timestampOverwriteMs: nr
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!vW(mr).shouldCapture()) return;
              const Sr = GW(gr),
                Er = PW(PW({}, rr), {}, {
                  trace: Xr ? {
                    trace_id: Xr.traceId,
                    span_id: Xr.spanId
                  } : Vr.getTraceContext(),
                  timestamp: nr ? NW(nr) : BW(),
                  context: Tr(Sr) ? void 0 : Sr
                }),
                Br = {
                  type: Er.type,
                  values: Er.values,
                  context: Er.context
                };
              if (!Rr && or.dedupe && !Lr(dr) && DW(Br, dr)) return void Wr.debug("Skipping measurement push because it is the same as the last one\n", Er);
              const Nr = dr,
                Ur = IV(mr);
              if (dr !== Nr && !Rr && or.dedupe && DW(Br, dr)) return;
              dr = Br;
              const zr = {
                type: "measurement",
                payload: Er,
                meta: Ur
              };
              Wr.debug("Pushing measurement\n", zr), ax(Zr.getActiveUserAction(), zr) || xr.execute(zr)
            } catch (Sr) {
              Wr.error("Error pushing measurement\n", Sr)
            }
          }
        }
      }(Rr)), gr), Zr)
    }

    function jV(rr) {
      const Wr = TV(rr),
        or = yV(Wr, rr);
      if (Br() && !rr.isolate) return void or.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      or.debug("Initializing");
      const mr = function(rr, Wr) {
          let or, mr = [],
            xr = [],
            Vr = [],
            Zr = 0,
            dr = 0;
          const Rr = () => mr.reduce(((rr, Wr) => Object.assign(rr, fr(Wr) ? Wr() : Wr)), {}),
            gr = () => {
              if (xr.length) {
                const rr = Rr();
                xr.forEach((Wr => Wr(rr)))
              }
            };
          return {
            add: function() {
              for (var rr = arguments.length, or = new Array(rr), xr = 0; xr < rr; xr++) or[xr] = arguments[xr];
              Wr.debug("Adding metas\n", or), mr.push(...or), gr()
            },
            remove: function() {
              for (var rr = arguments.length, or = new Array(rr), xr = 0; xr < rr; xr++) or[xr] = arguments[xr];
              Wr.debug("Removing metas\n", or), mr = mr.filter((rr => !or.includes(rr))), gr()
            },
            addListener: rr => {
              Wr.debug("Adding metas listener\n", rr), xr.push(rr)
            },
            removeListener: rr => {
              Wr.debug("Removing metas listener\n", rr), xr = xr.filter((Wr => Wr !== rr))
            },
            capture: rr => {
              var Wr;
              const mr = void 0 !== or,
                xr = null !== (Wr = or) && void 0 !== Wr ? Wr : Vr;
              mr || (or = xr, Zr = 0, dr = xr.length);
              try {
                for (; Zr < dr;) {
                  const rr = xr[Zr++];
                  null === rr || void 0 === rr || rr()
                }
                const Wr = eV(Rr());
                return null === rr || void 0 === rr || rr(), Wr
              } finally {
                mr || (or = void 0)
              }
            },
            addCaptureListener: rr => {
              Vr.push(rr)
            },
            removeCaptureListener: rr => {
              Vr = Vr.filter((Wr => Wr !== rr))
            },
            get value() {
              return Rr()
            }
          }
        }(0, or),
        xr = qV(Wr, or, rr, mr),
        Vr = PV(Wr, or, rr, mr, xr),
        Zr = function(rr, Wr, or, mr, xr, Vr) {
          Wr.debug("Initializing instrumentations");
          const Zr = [];
          return {
            add: function() {
              Wr.debug("Adding instrumentations");
              for (var dr = arguments.length, Rr = new Array(dr), gr = 0; gr < dr; gr++) Rr[gr] = arguments[gr];
              Rr.forEach((dr => {
                Wr.debug(`Adding "${dr.name}" instrumentation`), Zr.some((rr => rr.name === dr.name)) ? Wr.warn(`Instrumentation ${dr.name} is already added`) : (dr.unpatchedConsole = rr, dr.internalLogger = Wr, dr.config = or, dr.metas = mr, dr.transports = xr, dr.api = Vr, Zr.push(dr), dr.initialize())
              }))
            },
            get instrumentations() {
              return [...Zr]
            },
            remove: function() {
              Wr.debug("Removing instrumentations");
              for (var rr = arguments.length, or = new Array(rr), mr = 0; mr < rr; mr++) or[mr] = arguments[mr];
              or.forEach((rr => {
                var or, mr;
                Wr.debug(`Removing "${rr.name}" instrumentation`);
                const xr = Zr.reduce(((Wr, or, mr) => null === Wr && or.name === rr.name ? mr : null), null);
                null !== xr ? (null === (or = (mr = Zr[xr]).destroy) || void 0 === or || or.call(mr), Zr.splice(xr, 1)) : Wr.warn(`Instrumentation "${rr.name}" is not added`)
              }))
            }
          }
        }(Wr, or, rr, mr, xr, Vr),
        dr = Ur(Wr, or, rr, mr, xr, Vr, Zr);
      return MV(dr),
        function(rr) {
          rr.transports.add(...rr.config.transports), rr.transports.addBeforeSendHooks(rr.config.beforeSend)
        }(dr),
        function(rr) {
          rr.instrumentations.add(...rr.config.instrumentations)
        }(dr), dr
    }

    function rZ(rr) {
      const Wr = hV(rr);
      if (Wr) return jV(Wr)
    }
  },
  8938: function(rr, Wr, or) {
    var mr;
    ! function(xr, Vr) {
      var Zr = "function",
        dr = "undefined",
        Rr = "object",
        gr = "string",
        Xr = "major",
        nr = "model",
        Sr = "name",
        Er = "type",
        Br = "vendor",
        Nr = "version",
        Ur = "architecture",
        zr = "console",
        Dr = "mobile",
        pr = "tablet",
        Kr = "smarttv",
        Lr = "wearable",
        lr = "embedded",
        Qr = "Amazon",
        Fr = "Apple",
        ar = "ASUS",
        Cr = "BlackBerry",
        Ar = "Browser",
        fr = "Chrome",
        wr = "Firefox",
        Or = "Google",
        kr = "Honor",
        hr = "Huawei",
        cr = "LG",
        br = "Microsoft",
        Gr = "Motorola",
        tr = "Nvidia",
        er = "OnePlus",
        Ir = "Opera",
        vr = "OPPO",
        Mr = "Samsung",
        Jr = "Sharp",
        qr = "Sony",
        Hr = "Xiaomi",
        ur = "Zebra",
        Tr = "Facebook",
        Yr = "Chromium OS",
        sr = "Mac OS",
        yr = " Browser",
        ir = function(rr) {
          for (var Wr = {}, or = 0; or < rr.length; or++) Wr[rr[or].toUpperCase()] = rr[or];
          return Wr
        },
        Pr = function(rr, Wr) {
          return typeof rr === gr && -1 !== jr(Wr).indexOf(jr(rr))
        },
        jr = function(rr) {
          return rr.toLowerCase()
        },
        rW = function(rr, Wr) {
          if (typeof rr === gr) return rr = rr.replace(/^\s\s*/, ""), typeof Wr === dr ? rr : rr.substring(0, 500)
        },
        WW = function(rr, Wr) {
          for (var or, mr, xr, dr, gr, Xr, nr = 0; nr < Wr.length && !gr;) {
            var Sr = Wr[nr],
              Er = Wr[nr + 1];
            for (or = mr = 0; or < Sr.length && !gr && Sr[or];)
              if (gr = Sr[or++].exec(rr))
                for (xr = 0; xr < Er.length; xr++) Xr = gr[++mr], typeof(dr = Er[xr]) === Rr && dr.length > 0 ? 2 === dr.length ? typeof dr[1] == Zr ? this[dr[0]] = dr[1].call(this, Xr) : this[dr[0]] = dr[1] : 3 === dr.length ? typeof dr[1] !== Zr || dr[1].exec && dr[1].test ? this[dr[0]] = Xr ? Xr.replace(dr[1], dr[2]) : Vr : this[dr[0]] = Xr ? dr[1].call(this, Xr, dr[2]) : Vr : 4 === dr.length && (this[dr[0]] = Xr ? dr[3].call(this, Xr.replace(dr[1], dr[2])) : Vr) : this[dr] = Xr || Vr;
            nr += 2
          }
        },
        oW = function(rr, Wr) {
          for (var or in Wr)
            if (typeof Wr[or] === Rr && Wr[or].length > 0) {
              for (var mr = 0; mr < Wr[or].length; mr++)
                if (Pr(Wr[or][mr], rr)) return "?" === or ? Vr : or
            } else if (Pr(Wr[or], rr)) return "?" === or ? Vr : or;
          return Wr.hasOwnProperty("*") ? Wr["*"] : rr
        },
        mW = {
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
        xW = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [Nr, [Sr, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [Nr, [Sr, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [Sr, Nr],
            [/opios[\/ ]+([\w\.]+)/i],
            [Nr, [Sr, Ir + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [Nr, [Sr, Ir + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [Nr, [Sr, Ir]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [Nr, [Sr, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [Nr, [Sr, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [Sr, Nr],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [Nr, [Sr, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [Nr, [Sr, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [Nr, [Sr, "UC" + Ar]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [Nr, [Sr, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [Nr, [Sr, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [Nr, [Sr, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [Nr, [Sr, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [Nr, [Sr, "Smart Lenovo " + Ar]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [Sr, /(.+)/, "$1 Secure " + Ar], Nr
            ],
            [/\bfocus\/([\w\.]+)/i],
            [Nr, [Sr, wr + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [Nr, [Sr, Ir + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [Nr, [Sr, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [Nr, [Sr, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [Nr, [Sr, Ir + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [Nr, [Sr, "MIUI" + yr]],
            [/fxios\/([\w\.-]+)/i],
            [Nr, [Sr, wr]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [Nr, [Sr, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [Sr, /(.+)/, "$1Browser"], Nr
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [Sr, /(.+)/, "$1" + yr], Nr
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [Nr, [Sr, Mr + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [Nr, [Sr, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [Sr, "Sogou Mobile"], Nr
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [Sr, Nr],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [Sr],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [Nr, Sr],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [Sr, Tr], Nr
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [Sr, Nr],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [Nr, [Sr, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [Nr, [Sr, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [Nr, [Sr, fr + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [Sr, fr + " WebView"], Nr
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [Nr, [Sr, "Android " + Ar]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [Sr, Nr],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [Nr, [Sr, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [Nr, Sr],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [Sr, [Nr, oW, {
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
            [Sr, Nr],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [Sr, "Netscape"], Nr
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [Sr, Nr],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [Nr, [Sr, wr + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [Sr, [Nr, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [Sr, [Nr, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Ur, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Ur, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Ur, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Ur, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Ur, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Ur, /ower/, "", jr]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Ur, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Ur, jr]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [nr, [Br, Mr],
              [Er, pr]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [nr, [Br, Mr],
              [Er, Dr]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [nr, [Br, Fr],
              [Er, Dr]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [nr, [Br, Fr],
              [Er, pr]
            ],
            [/(macintosh);/i],
            [nr, [Br, Fr]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [nr, [Br, Jr],
              [Er, Dr]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [nr, [Br, kr],
              [Er, pr]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [nr, [Br, kr],
              [Er, Dr]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [nr, [Br, hr],
              [Er, pr]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [nr, [Br, hr],
              [Er, Dr]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [nr, /_/g, " "],
              [Br, Hr],
              [Er, pr]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [nr, /_/g, " "],
              [Br, Hr],
              [Er, Dr]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [nr, [Br, vr],
              [Er, Dr]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [nr, [Br, oW, {
                OnePlus: ["304", "403", "203"],
                "*": vr
              }],
              [Er, pr]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [nr, [Br, "Vivo"],
              [Er, Dr]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [nr, [Br, "Realme"],
              [Er, Dr]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [nr, [Br, Gr],
              [Er, Dr]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [nr, [Br, Gr],
              [Er, pr]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [nr, [Br, cr],
              [Er, pr]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [nr, [Br, cr],
              [Er, Dr]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [nr, [Br, "Lenovo"],
              [Er, pr]
            ],
            [/(nokia) (t[12][01])/i],
            [Br, nr, [Er, pr]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [nr, /_/g, " "],
              [Er, Dr],
              [Br, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [nr, [Br, Or],
              [Er, pr]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [nr, [Br, Or],
              [Er, Dr]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [nr, [Br, qr],
              [Er, Dr]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [nr, "Xperia Tablet"],
              [Br, qr],
              [Er, pr]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [nr, [Br, er],
              [Er, Dr]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [nr, [Br, Qr],
              [Er, pr]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [nr, /(.+)/g, "Fire Phone $1"],
              [Br, Qr],
              [Er, Dr]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [nr, Br, [Er, pr]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [nr, [Br, Cr],
              [Er, Dr]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [nr, [Br, ar],
              [Er, pr]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [nr, [Br, ar],
              [Er, Dr]
            ],
            [/(nexus 9)/i],
            [nr, [Br, "HTC"],
              [Er, pr]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Br, [nr, /_/g, " "],
              [Er, Dr]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [nr, [Br, "TCL"],
              [Er, pr]
            ],
            [/(itel) ((\w+))/i],
            [
              [Br, jr], nr, [Er, oW, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [nr, [Br, "Acer"],
              [Er, pr]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [nr, [Br, "Meizu"],
              [Er, Dr]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [nr, [Br, "Ulefone"],
              [Er, Dr]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [nr, [Br, "Energizer"],
              [Er, Dr]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [nr, [Br, "Cat"],
              [Er, Dr]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [nr, [Br, "Smartfren"],
              [Er, Dr]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [nr, [Br, "Nothing"],
              [Er, Dr]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [nr, [Br, "Archos"],
              [Er, pr]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [nr, [Br, "Archos"],
              [Er, Dr]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Br, nr, [Er, pr]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Br, nr, [Er, Dr]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Br, nr, [Er, pr]],
            [/(surface duo)/i],
            [nr, [Br, br],
              [Er, pr]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [nr, [Br, "Fairphone"],
              [Er, Dr]
            ],
            [/(u304aa)/i],
            [nr, [Br, "AT&T"],
              [Er, Dr]
            ],
            [/\bsie-(\w*)/i],
            [nr, [Br, "Siemens"],
              [Er, Dr]
            ],
            [/\b(rct\w+) b/i],
            [nr, [Br, "RCA"],
              [Er, pr]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [nr, [Br, "Dell"],
              [Er, pr]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [nr, [Br, "Verizon"],
              [Er, pr]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [nr, [Br, "Barnes & Noble"],
              [Er, pr]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [nr, [Br, "NuVision"],
              [Er, pr]
            ],
            [/\b(k88) b/i],
            [nr, [Br, "ZTE"],
              [Er, pr]
            ],
            [/\b(nx\d{3}j) b/i],
            [nr, [Br, "ZTE"],
              [Er, Dr]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [nr, [Br, "Swiss"],
              [Er, Dr]
            ],
            [/\b(zur\d{3}) b/i],
            [nr, [Br, "Swiss"],
              [Er, pr]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [nr, [Br, "Zeki"],
              [Er, pr]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Br, "Dragon Touch"], nr, [Er, pr]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [nr, [Br, "Insignia"],
              [Er, pr]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [nr, [Br, "NextBook"],
              [Er, pr]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Br, "Voice"], nr, [Er, Dr]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Br, "LvTel"], nr, [Er, Dr]
            ],
            [/\b(ph-1) /i],
            [nr, [Br, "Essential"],
              [Er, Dr]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [nr, [Br, "Envizen"],
              [Er, pr]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [nr, [Br, "MachSpeed"],
              [Er, pr]
            ],
            [/\btu_(1491) b/i],
            [nr, [Br, "Rotor"],
              [Er, pr]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [nr, [Br, tr],
              [Er, pr]
            ],
            [/(sprint) (\w+)/i],
            [Br, nr, [Er, Dr]],
            [/(kin\.[onetw]{3})/i],
            [
              [nr, /\./g, " "],
              [Br, br],
              [Er, Dr]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [nr, [Br, ur],
              [Er, pr]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [nr, [Br, ur],
              [Er, Dr]
            ],
            [/smart-tv.+(samsung)/i],
            [Br, [Er, Kr]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [nr, /^/, "SmartTV"],
              [Br, Mr],
              [Er, Kr]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Br, cr],
              [Er, Kr]
            ],
            [/(apple) ?tv/i],
            [Br, [nr, Fr + " TV"],
              [Er, Kr]
            ],
            [/crkey/i],
            [
              [nr, fr + "cast"],
              [Br, Or],
              [Er, Kr]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [nr, [Br, Qr],
              [Er, Kr]
            ],
            [/(shield \w+ tv)/i],
            [nr, [Br, tr],
              [Er, Kr]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [nr, [Br, Jr],
              [Er, Kr]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [nr, [Br, qr],
              [Er, Kr]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [nr, [Br, Hr],
              [Er, Kr]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Br, nr, [Er, Kr]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Br, rW],
              [nr, rW],
              [Er, Kr]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [nr, [Er, Kr]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Er, Kr]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Br, nr, [Er, zr]],
            [/droid.+; (shield)( bui|\))/i],
            [nr, [Br, tr],
              [Er, zr]
            ],
            [/(playstation \w+)/i],
            [nr, [Br, qr],
              [Er, zr]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [nr, [Br, br],
              [Er, zr]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [nr, [Br, Mr],
              [Er, Lr]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Br, nr, [Er, Lr]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [nr, [Br, vr],
              [Er, Lr]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [nr, [Br, Fr],
              [Er, Lr]
            ],
            [/(opwwe\d{3})/i],
            [nr, [Br, er],
              [Er, Lr]
            ],
            [/(moto 360)/i],
            [nr, [Br, Gr],
              [Er, Lr]
            ],
            [/(smartwatch 3)/i],
            [nr, [Br, qr],
              [Er, Lr]
            ],
            [/(g watch r)/i],
            [nr, [Br, cr],
              [Er, Lr]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [nr, [Br, ur],
              [Er, Lr]
            ],
            [/droid.+; (glass) \d/i],
            [nr, [Br, Or],
              [Er, Lr]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Br, nr, [Er, Lr]],
            [/; (quest( \d| pro)?)/i],
            [nr, [Br, Tr],
              [Er, Lr]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Br, [Er, lr]],
            [/(aeobc)\b/i],
            [nr, [Br, Qr],
              [Er, lr]
            ],
            [/(homepod).+mac os/i],
            [nr, [Br, Fr],
              [Er, lr]
            ],
            [/windows iot/i],
            [
              [Er, lr]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [nr, [Er, Dr]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [nr, [Er, pr]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Er, pr]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Er, Dr]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [nr, [Br, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [Nr, [Sr, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [Sr, Nr],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [Nr, [Sr, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [Sr, Nr],
            [/ladybird\//i],
            [
              [Sr, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [Nr, Sr]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [Sr, Nr],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [Sr, [Nr, oW, mW]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [Nr, oW, mW],
              [Sr, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [Nr, /_/g, "."],
              [Sr, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [Sr, sr],
              [Nr, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [Nr, Sr],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [Sr, /(.+)/, "$1 Touch"], Nr
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [Sr, Nr],
            [/\(bb(10);/i],
            [Nr, [Sr, Cr]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [Nr, [Sr, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [Nr, [Sr, wr + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [Nr, [Sr, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [Nr, [Sr, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [Nr, [Sr, fr + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [Sr, Yr], Nr
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [Sr, Nr],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [Sr, "Solaris"], Nr
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [Sr, Nr]
          ]
        },
        VW = function(rr, Wr) {
          if (typeof rr === Rr && (Wr = rr, rr = Vr), !(this instanceof VW)) return new VW(rr, Wr).getResult();
          var or = typeof xr !== dr && xr.navigator ? xr.navigator : Vr,
            mr = rr || (or && or.userAgent ? or.userAgent : ""),
            zr = or && or.userAgentData ? or.userAgentData : Vr,
            Kr = Wr ? function(rr, Wr) {
              var or = {};
              for (var mr in rr) Wr[mr] && Wr[mr].length % 2 === 0 ? or[mr] = Wr[mr].concat(rr[mr]) : or[mr] = rr[mr];
              return or
            }(xW, Wr) : xW,
            Lr = or && or.userAgent == mr;
          return this.getBrowser = function() {
            var rr, Wr = {};
            return Wr[Sr] = Vr, Wr[Nr] = Vr, WW.call(Wr, mr, Kr.browser), Wr[Xr] = typeof(rr = Wr[Nr]) === gr ? rr.replace(/[^\d\.]/g, "").split(".")[0] : Vr, Lr && or && or.brave && typeof or.brave.isBrave == Zr && (Wr[Sr] = "Brave"), Wr
          }, this.getCPU = function() {
            var rr = {};
            return rr[Ur] = Vr, WW.call(rr, mr, Kr.cpu), rr
          }, this.getDevice = function() {
            var rr = {};
            return rr[Br] = Vr, rr[nr] = Vr, rr[Er] = Vr, WW.call(rr, mr, Kr.device), Lr && !rr[Er] && zr && zr.mobile && (rr[Er] = Dr), Lr && "Macintosh" == rr[nr] && or && typeof or.standalone !== dr && or.maxTouchPoints && or.maxTouchPoints > 2 && (rr[nr] = "iPad", rr[Er] = pr), rr
          }, this.pD = function() {
            var rr = {};
            return rr[Sr] = Vr, rr[Nr] = Vr, WW.call(rr, mr, Kr.engine), rr
          }, this.getOS = function() {
            var rr = {};
            return rr[Sr] = Vr, rr[Nr] = Vr, WW.call(rr, mr, Kr.os), Lr && !rr[Sr] && zr && zr.platform && "Unknown" != zr.platform && (rr[Sr] = zr.platform.replace(/chrome os/i, Yr).replace(/macos/i, sr)), rr
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.pD(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return mr
          }, this.setUA = function(rr) {
            return mr = typeof rr === gr && rr.length > 500 ? rW(rr, 500) : rr, this
          }, this.setUA(mr), this
        };
      VW.VERSION = "1.0.41", VW.BROWSER = ir([Sr, Nr, Xr]), VW.CPU = ir([Ur]), VW.DEVICE = ir([nr, Br, Er, zr, Dr, Kr, pr, Lr, lr]), VW.ENGINE = VW.OS = ir([Sr, Nr]), typeof Wr !== dr ? (rr.exports && (Wr = rr.exports = VW), Wr.UAParser = VW) : or.amdO ? (mr = function() {
        return VW
      }.call(Wr, or, Wr, rr)) === Vr || (rr.exports = mr) : typeof xr !== dr && (xr.UAParser = VW);
      var ZW = typeof xr !== dr && (xr.jQuery || xr.Zepto);
      if (ZW && !ZW.ua) {
        var dW = new VW;
        ZW.ua = dW.getResult(), ZW.ua.get = function() {
          return dW.getUA()
        }, ZW.ua.set = function(rr) {
          dW.setUA(rr);
          var Wr = dW.getResult();
          for (var or in Wr) ZW.ua[or] = Wr[or]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);