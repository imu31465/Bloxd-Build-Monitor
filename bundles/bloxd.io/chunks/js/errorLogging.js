export const id = 38;
export const ids = [38];
export const modules = {
  8011: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      BaseExtension: () => xO,
      BaseInstrumentation: () => HO,
      BaseTransport: () => kK,
      CSPInstrumentation: () => YK,
      ConsoleInstrumentation: () => QO,
      ConsoleTransport: () => Oh,
      EVENT_CLICK: () => TH,
      EVENT_NAVIGATION: () => aH,
      EVENT_ROUTE_CHANGE: () => uH,
      EVENT_SESSION_EXTEND: () => YH,
      EVENT_SESSION_RESUME: () => WH,
      EVENT_SESSION_START: () => zH,
      EVENT_VIEW_CHANGED: () => PH,
      ErrorsInstrumentation: () => sO,
      FetchTransport: () => ah,
      InternalLoggerLevel: () => VH,
      LogLevel: () => TO,
      MAX_SESSION_PERSISTENCE_TIME: () => tx,
      NavigationInstrumentation: () => RK,
      Observable: () => fO,
      PerformanceInstrumentation: () => Br,
      PersistentSessionsManager: () => eH,
      SESSION_EXPIRATION_TIME: () => hx,
      SESSION_INACTIVITY_TIME: () => cx,
      STORAGE_KEY: () => Kx,
      SessionInstrumentation: () => rO,
      TransportItemType: () => yK,
      UserActionInstrumentation: () => WK,
      UserActionState: () => IK,
      VERSION: () => OO,
      ViewInstrumentation: () => lO,
      VolatileSessionsManager: () => pH,
      WebVitalsInstrumentation: () => mr,
      allLogLevels: () => PO,
      browserMeta: () => BK,
      buildStackFrame: () => KO,
      captureMetas: () => lh,
      createInternalLogger: () => Fh,
      createPromiseBuffer: () => ih,
      createSession: () => gK,
      deepEqual: () => fH,
      defaultEventDomain: () => rx,
      defaultExceptionType: () => FO,
      defaultGlobalObjectKey: () => uh,
      defaultInternalLoggerLevel: () => BH,
      defaultLogLevel: () => aO,
      faro: () => jx,
      genShortID: () => AH,
      getCurrentTimestamp: () => IH,
      getDataFromSafariExtensions: () => iO,
      getIgnoreUrls: () => Zx,
      getInternalFaroFromGlobalObject: () => ix,
      getStackFramesFromError: () => IO,
      getTransportBody: () => Hh,
      getUrlFromResource: () => Cx,
      getWebInstrumentations: () => UK,
      globalObject: () => Dx,
      initializeFaro: () => kh,
      internalGlobalObjectKey: () => ox,
      isArray: () => bx,
      isBoolean: () => Fx,
      isDomError: () => Ex,
      isDomException: () => Rx,
      isElement: () => qx,
      isElementDefined: () => Ux,
      Vo: () => Bx,
      isError: () => ex,
      isErrorDefined: () => lx,
      isErrorEvent: () => px,
      isEvent: () => nx,
      isEventDefined: () => sx,
      isFunction: () => Gx,
      isInstanceOf: () => Tx,
      isInt: () => Yx,
      isInternalFaroOnGlobalObject: () => Ix,
      isMap: () => Vx,
      isMapDefined: () => Lx,
      isNull: () => Px,
      isNumber: () => Wx,
      isObject: () => dx,
      isPrimitive: () => mx,
      isRegExp: () => Mx,
      isString: () => zx,
      isSymbol: () => ux,
      isSyntheticEvent: () => wx,
      isThenable: () => Qx,
      isToString: () => fx,
      isTypeof: () => Ax,
      isUndefined: () => ax,
      makeCoreConfig: () => bh,
      noop: () => LH,
      osMeta: () => ZK,
      parseStacktrace: () => jO,
      sdkMeta: () => CK,
      setInternalFaroOnGlobalObject: () => Xx,
      transportItemTypeToBodyKey: () => vK,
      unknownString: () => nO,
      userActionDataAttribute: () => Zr,
      userActionTimeoutDataAttribute: () => gr
    });
    const rx = "browser",
      Kx = "com.grafana.faro.session",
      hx = 144e5,
      cx = 9e5,
      Jx = 1e3,
      tx = cx,
      Sx = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: tx
      };
    const Dx = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Ox.g ? Ox.g : "undefined" !== typeof self ? self : void 0;
    const ox = "_faroInternal";

    function ix() {
      return Dx[ox]
    }

    function Xx(xx) {
      xx.config.isolate ? xx.internalLogger.debug("Skipping registering internal Faro instance on global object") : (xx.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Dx, ox, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: xx
      }))
    }

    function Ix() {
      return ox in Dx
    }
    let jx = {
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

    function Nx(xx, Hx, Ox, rx, Kx, hx, cx) {
      return Hx.debug("Initializing Faro"), jx = {
          api: hx,
          config: Ox,
          instrumentations: cx,
          internalLogger: Hx,
          metas: rx,
          pause: Kx.pause,
          transports: Kx,
          unpatchedConsole: xx,
          unpause: Kx.unpause
        }, Xx(jx),
        function(xx) {
          if (xx.config.preventGlobalExposure) xx.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (xx.internalLogger.debug(`Registering public faro reference in the global scope using "${xx.config.globalObjectKey}" key`), xx.config.globalObjectKey in Dx) return void xx.internalLogger.warn(`Skipping global registration due to key "${xx.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Dx, xx.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: xx
            })
          }
        }(jx), jx
    }

    function Ax(xx, Hx) {
      return typeof xx === Hx
    }

    function fx(xx, Hx) {
      return Object.prototype.toString.call(xx) === `[object ${Hx}]`
    }

    function Tx(xx, Hx) {
      try {
        return xx instanceof Hx
      } catch (Ox) {
        return !1
      }
    }
    const ax = xx => Ax(xx, "undefined"),
      Px = xx => Ax(xx, "null"),
      zx = xx => Ax(xx, "string"),
      Wx = xx => Ax(xx, "number") && !isNaN(xx) || Ax(xx, "bigint"),
      Yx = xx => Wx(xx) && Number.isInteger(xx),
      Fx = xx => Ax(xx, "boolean"),
      ux = xx => Ax(xx, "symbol"),
      dx = xx => !Px(xx) && Ax(xx, "object"),
      Gx = xx => Ax(xx, "function"),
      bx = xx => fx(xx, "Array"),
      Mx = xx => fx(xx, "RegExp"),
      Qx = xx => Gx(null === xx || void 0 === xx ? void 0 : xx.then),
      mx = xx => !dx(xx) && !Gx(xx),
      sx = "undefined" !== typeof Event,
      nx = xx => sx && Tx(xx, Event),
      lx = "undefined" !== typeof Error,
      ex = xx => lx && Tx(xx, Error),
      px = xx => fx(xx, "ErrorEvent"),
      Ex = xx => fx(xx, "DOMError"),
      Rx = xx => fx(xx, "DOMException"),
      Ux = "undefined" !== typeof Element,
      qx = xx => Ux && Tx(xx, Element),
      Lx = "undefined" !== typeof Map,
      Vx = xx => Lx && Tx(xx, Map),
      wx = xx => dx(xx) && "nativeEvent" in xx && "preventDefault" in xx && "stopPropagation" in xx;

    function Bx(xx) {
      return null == xx || (bx(xx) || zx(xx) ? 0 === xx.length : !!dx(xx) && 0 === Object.keys(xx).length)
    }

    function Zx() {
      return jx.transports.transports.flatMap((xx => xx.getIgnoreUrls()))
    }

    function gx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Zx().some((Hx => xx && null != xx.match(Hx)))
    }

    function Cx(xx) {
      return zx(xx) ? xx : xx instanceof URL ? xx.href : !Bx(xx) && Gx(null === xx || void 0 === xx ? void 0 : xx.toString) ? xx.toString() : void 0
    }
    const kx = "sessionStorage",
      yx = "localStorage";

    function vx(xx) {
      try {
        let Hx;
        Hx = window[xx];
        const Ox = "__faro_storage_test__";
        return Hx.setItem(Ox, Ox), Hx.removeItem(Ox), !0
      } catch (Ox) {
        var Hx;
        return null === (Hx = jx.internalLogger) || void 0 === Hx || Hx.info(`Web storage of type ${xx} is not available. Reason: ${Ox}`), !1
      }
    }

    function xH(xx, Hx) {
      return hH(Hx) ? window[Hx].getItem(xx) : null
    }

    function HH(xx, Hx, Ox) {
      if (hH(Ox)) try {
        window[Ox].setItem(xx, Hx)
      } catch (rx) {}
    }

    function OH(xx, Hx) {
      hH(Hx) && window[Hx].removeItem(xx)
    }
    const rH = vx(yx),
      KH = vx(kx);

    function hH(xx) {
      return xx === yx ? rH : xx === kx && KH
    }

    function cH(xx) {
      return cH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, cH(xx)
    }

    function JH(xx) {
      var Hx = function(xx, Hx) {
        if ("object" != cH(xx) || !xx) return xx;
        var Ox = xx[Symbol.toPrimitive];
        if (void 0 !== Ox) {
          var rx = Ox.call(xx, Hx || "default");
          if ("object" != cH(rx)) return rx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Hx ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == cH(Hx) ? Hx : Hx + ""
    }

    function tH(xx, Hx, Ox) {
      return (Hx = JH(Hx)) in xx ? Object.defineProperty(xx, Hx, {
        value: Ox,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Hx] = Ox, xx
    }

    function SH(xx, Hx) {
      var Ox = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var rx = Object.getOwnPropertySymbols(xx);
        Hx && (rx = rx.filter((function(Hx) {
          return Object.getOwnPropertyDescriptor(xx, Hx).enumerable
        }))), Ox.push.apply(Ox, rx)
      }
      return Ox
    }

    function DH(xx) {
      for (var Hx = 1; Hx < arguments.length; Hx++) {
        var Ox = null != arguments[Hx] ? arguments[Hx] : {};
        Hx % 2 ? SH(Object(Ox), !0).forEach((function(Hx) {
          tH(xx, Hx, Ox[Hx])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : SH(Object(Ox)).forEach((function(Hx) {
          Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
        }))
      }
      return xx
    }

    function oH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jx;
      var Hx, Ox, rx;
      const Kx = xx.config.sessionTracking,
        hx = null !== (Hx = null !== (Ox = null === Kx || void 0 === Kx || null === (rx = Kx.sampler) || void 0 === rx ? void 0 : rx.call(Kx, {
          metas: xx.metas.value
        })) && void 0 !== Ox ? Ox : null === Kx || void 0 === Kx ? void 0 : Kx.samplingRate) && void 0 !== Hx ? Hx : 1,
        cx = "number" === typeof hx ? function(xx) {
          return Math.min(1, Math.max(0, xx))
        }(hx) : 0;
      if (!(cx > 0)) return !1;
      if (1 === cx) return !0;
      try {
        const xx = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === xx || void 0 === xx ? void 0 : xx.getRandomValues)) {
          const Hx = new Uint32Array(1);
          return xx.getRandomValues(Hx), Hx[0] / Math.pow(2, 32) < cx
        }
      } catch (Jx) {}
      return Math.random() < cx
    }

    function iH() {
      return Date.now()
    }

    function XH() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function IH() {
      return (new Date).toISOString()
    }

    function jH(xx) {
      return new Date(xx).toISOString()
    }
    const NH = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function AH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Hx = new Uint32Array(xx),
        Ox = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Ox || void 0 === Ox ? void 0 : Ox.getRandomValues) Ox.getRandomValues(Hx);
      else
        for (let Kx = 0; Kx < xx; Kx++) Hx[Kx] = Math.floor(4294967296 * Math.random());
      let rx = "";
      for (let Kx = 0; Kx < xx; Kx++) rx += NH[Hx[Kx] % 59];
      return rx
    }

    function fH(xx, Hx) {
      if (xx === Hx) return !0;
      if (Ax(xx, "number") && isNaN(xx)) return Ax(Hx, "number") && isNaN(Hx);
      const Ox = bx(xx),
        rx = bx(Hx);
      if (Ox !== rx) return !1;
      if (Ox && rx) {
        const Ox = xx.length;
        if (Ox !== Hx.length) return !1;
        for (let rx = Ox; 0 !== rx--;)
          if (!fH(xx[rx], Hx[rx])) return !1;
        return !0
      }
      const Kx = dx(xx),
        hx = dx(Hx);
      if (Kx !== hx) return !1;
      if (xx && Hx && Kx && hx) {
        const Ox = Object.keys(xx),
          rx = Object.keys(Hx);
        if (Ox.length !== rx.length) return !1;
        for (let xx of Ox)
          if (!rx.includes(xx)) return !1;
        for (let Kx of Ox)
          if (!fH(xx[Kx], Hx[Kx])) return !1;
        return !0
      }
      return !1
    }
    const TH = "click",
      aH = "navigation",
      PH = "view_changed",
      zH = "session_start",
      WH = "session_resume",
      YH = "session_extend",
      FH = "service_name_override",
      uH = "route_change";

    function dH() {
      let {
        sessionId: xx,
        started: Hx,
        lastActivity: Ox,
        isSampled: rx = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jx;
      var hx;
      const cx = iH(),
        Jx = null === (hx = Kx.config) || void 0 === hx || null === (hx = hx.sessionTracking) || void 0 === hx ? void 0 : hx.generateSessionId;
      return null == xx && (xx = "function" === typeof Jx ? Jx() : AH()), {
        sessionId: xx,
        lastActivity: null !== Ox && void 0 !== Ox ? Ox : cx,
        started: null !== Hx && void 0 !== Hx ? Hx : cx,
        isSampled: rx
      }
    }

    function GH(xx) {
      if (null == xx) return !1;
      const Hx = iH();
      return Hx - xx.started < 144e5 && Hx - xx.lastActivity < cx
    }

    function bH(xx) {
      let {
        fetchUserSession: Hx,
        storeUserSession: Ox,
        adoptSession: rx,
        updateInterval: Kx = 0
      } = xx, Jx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jx, tx = 0;
      return function() {
        let {
          forceSessionExtend: xx = !1,
          refreshActivity: Sx = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Dx, ox;
        if (!Hx || !Ox) return;
        const ix = iH();
        if (!xx && ix < tx && tx - ix <= Kx) return;
        const Xx = Jx.config.sessionTracking,
          Ix = null === Xx || void 0 === Xx ? void 0 : Xx.persistent;
        if (Ix && !rH || !Ix && !KH) return;
        const jx = Hx();
        if (tx = Math.min(ix + Kx, (null !== (Dx = null === jx || void 0 === jx ? void 0 : jx.started) && void 0 !== Dx ? Dx : ix) + hx, (null !== (ox = null === jx || void 0 === jx ? void 0 : jx.lastActivity) && void 0 !== ox ? ox : ix) + cx), !1 === xx && GH(jx)) {
          var Nx;
          Sx && Ox(DH(DH({}, jx), {}, {
            lastActivity: ix
          }));
          const xx = null === (Nx = Jx.metas.value.session) || void 0 === Nx ? void 0 : Nx.id;
          null != rx && null != jx.sessionMeta && jx.sessionId !== xx && rx(jx.sessionMeta)
        } else {
          var Ax, fx, Tx;
          let xx = QH(dH({
            isSampled: oH(Jx)
          }, Jx), jx, Jx);
          tx = ix + Kx, Ox(xx), null === (Ax = Jx.api) || void 0 === Ax || Ax.setSession(xx.sessionMeta), null === Xx || void 0 === Xx || null === (fx = Xx.onSessionChange) || void 0 === fx || fx.call(Xx, null !== (Tx = null === jx || void 0 === jx ? void 0 : jx.sessionMeta) && void 0 !== Tx ? Tx : null, xx.sessionMeta)
        }
      }
    }

    function MH(xx) {
      let Hx, {
          fetchUserSession: Ox,
          storeUserSession: rx,
          updateInterval: Kx = 0
        } = xx,
        hx = 0;
      return xx => {
        const cx = iH();
        if (xx === Hx && cx < hx && hx - cx <= Kx) return;
        Hx = xx, hx = cx + Kx;
        const Jx = Ox();
        (null === Jx || void 0 === Jx ? void 0 : Jx.sessionId) === xx && GH(Jx) && rx(DH(DH({}, Jx), {}, {
          lastActivity: cx
        }))
      }
    }

    function QH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jx;
      var rx, Kx, hx, cx, Jx, tx;
      const Sx = DH(DH({}, xx), {}, {
          sessionMeta: {
            id: xx.sessionId,
            attributes: sH(DH(DH(DH({}, null === (rx = Ox.config.sessionTracking) || void 0 === rx || null === (rx = rx.session) || void 0 === rx ? void 0 : rx.attributes), null !== (Kx = null === (hx = Ox.metas.value.session) || void 0 === hx ? void 0 : hx.attributes) && void 0 !== Kx ? Kx : {}), {}, {
              isSampled: xx.isSampled.toString()
            }))
          }
        }),
        Dx = null !== (cx = null === (Jx = Ox.metas.value.session) || void 0 === Jx ? void 0 : Jx.overrides) && void 0 !== cx ? cx : null === Hx || void 0 === Hx || null === (tx = Hx.sessionMeta) || void 0 === tx ? void 0 : tx.overrides;
      Bx(Dx) || (Sx.sessionMeta.overrides = Dx);
      const ox = null === Hx || void 0 === Hx ? void 0 : Hx.sessionId;
      return null != ox && (Sx.sessionMeta.attributes.previousSession = ox), Sx
    }

    function mH(xx) {
      let {
        fetchUserSession: Hx,
        storeUserSession: Ox
      } = xx, rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jx, Kx = !1;
      return function(xx) {
        if (Kx) return;
        const hx = xx.session,
          cx = Hx();
        let Jx = null === hx || void 0 === hx ? void 0 : hx.id;
        const tx = null === hx || void 0 === hx ? void 0 : hx.attributes,
          Sx = null === hx || void 0 === hx ? void 0 : hx.overrides,
          Dx = null === cx || void 0 === cx ? void 0 : cx.sessionMeta,
          ox = null === Dx || void 0 === Dx ? void 0 : Dx.overrides,
          ix = !!Sx && !fH(Sx, ox),
          Xx = !!tx && !fH(tx, null === Dx || void 0 === Dx ? void 0 : Dx.attributes);
        if (hx && Jx !== (null === cx || void 0 === cx ? void 0 : cx.sessionId) || Xx || ix) {
          var Ix, jx;
          const xx = null != cx && Jx === cx.sessionId,
            Hx = QH(xx ? cx : dH({
              sessionId: Jx,
              isSampled: oH(rx)
            }, rx), cx, rx),
            hx = null === cx || void 0 === cx || null === (Ix = cx.sessionMeta) || void 0 === Ix || null === (Ix = Ix.attributes) || void 0 === Ix ? void 0 : Ix.previousSession;
          xx && null != hx && hx !== Hx.sessionId && (Hx.sessionMeta.attributes.previousSession = hx), (null === (jx = Hx.sessionMeta.attributes) || void 0 === jx ? void 0 : jx.previousSession) === Hx.sessionId && delete Hx.sessionMeta.attributes.previousSession, Ox(Hx),
            function(xx, Hx) {
              let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Kx, hx, cx;
              if (!Hx) return;
              const Jx = Ox.serviceName,
                tx = null !== (Kx = null !== (hx = rx.serviceName) && void 0 !== hx ? hx : null === (cx = xx.metas.value.app) || void 0 === cx ? void 0 : cx.name) && void 0 !== Kx ? Kx : "";
              Jx && Jx !== tx && xx.api.pushEvent(FH, {
                serviceName: Jx,
                previousServiceName: tx
              })
            }(rx, ix, Sx, ox), Kx = !0;
          try {
            rx.api.setSession(Hx.sessionMeta)
          } finally {
            Kx = !1
          }
        }
      }
    }

    function sH(xx) {
      const Hx = {};
      for (const Ox of Object.keys(xx)) {
        const rx = xx[Ox];
        void 0 !== rx && (Hx[Ox] = rx)
      }
      return Hx
    }

    function nH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== xx && void 0 !== xx ? xx : {}, function() {
        const xx = new WeakSet;
        return function(Hx, Ox) {
          if (dx(Ox) && null !== Ox) {
            if (xx.has(Ox)) return null;
            xx.add(Ox)
          }
          return Ox
        }
      }())
    }

    function lH() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Hx = {};
      for (const [Ox, rx] of Object.entries(xx)) Hx[Ox] = dx(rx) && null !== rx ? nH(rx) : String(rx);
      return Hx
    }
    var eH = class xx {
      constructor() {
        var Hx = this;
        let Ox = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jx;
        this.context = Ox, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = xx => {
          this.adopting = !0;
          try {
            var Hx;
            null === (Hx = this.context.api) || void 0 === Hx || Hx.setSession(xx)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: xx = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Hx.updateUserSession({
            refreshActivity: xx
          })
        }, this.recordActivity = MH({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          updateInterval: Jx
        }), this.updateUserSession = bH({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Jx
        }, Ox), this.init()
      }
      static removeUserSession() {
        OH(Kx, xx.storageTypeLocal)
      }
      static storeUserSession(Hx) {
        HH(Kx, nH(Hx), xx.storageTypeLocal)
      }
      static fetchUserSession() {
        const Hx = xH(Kx, xx.storageTypeLocal);
        return Hx ? JSON.parse(Hx) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var xx;
            this.updateSession({
              refreshActivity: !1
            });
            const Hx = null === (xx = this.context.api) || void 0 === xx || null === (xx = xx.getSession()) || void 0 === xx ? void 0 : xx.id;
            Hx && this.recordActivity(Hx)
          }
        })), this.context.metas.addListener(mH({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession
        }, this.context))
      }
    };
    eH.storageTypeLocal = yx;
    var pH = class xx {
      constructor() {
        var Hx = this;
        let Ox = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jx;
        this.context = Ox, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: xx = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Hx.updateUserSession({
            refreshActivity: xx
          })
        }, this.recordActivity = MH({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          updateInterval: Jx
        }), this.updateUserSession = bH({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          updateInterval: Jx
        }, Ox), this.init()
      }
      static removeUserSession() {
        OH(Kx, xx.storageTypeSession)
      }
      static storeUserSession(Hx) {
        HH(Kx, nH(Hx), xx.storageTypeSession)
      }
      static fetchUserSession() {
        const Hx = xH(Kx, xx.storageTypeSession);
        return Hx ? JSON.parse(Hx) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var xx;
            this.updateSession({
              refreshActivity: !1
            });
            const Hx = null === (xx = this.context.api) || void 0 === xx || null === (xx = xx.getSession()) || void 0 === xx ? void 0 : xx.id;
            Hx && this.recordActivity(Hx)
          }
        })), this.context.metas.addListener(mH({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession
        }, this.context))
      }
    };
    pH.storageTypeSession = kx;
    const EH = new WeakMap;

    function RH(xx) {
      let Hx = EH.get(xx);
      if (!Hx) {
        let Ox = [],
          rx = [];
        Hx = {
          addSessionUpdateListener: xx => {
            Ox.push(xx)
          },
          removeSessionUpdateListener: xx => {
            Ox = Ox.filter((Hx => Hx !== xx))
          },
          notifySessionUpdate: xx => {
            Ox.forEach((Hx => Hx(xx)))
          },
          shouldCapture: () => rx.every((xx => xx())),
          addCaptureFilter: xx => {
            rx.push(xx)
          },
          removeCaptureFilter: xx => {
            rx = rx.filter((Hx => Hx !== xx))
          }
        }, EH.set(xx, Hx)
      }
      return Hx
    }
    var UH = class {
      constructor(xx, Hx, Ox) {
        this.metas = xx, this.transports = Hx, this.onActivate = Ox, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = xx => {
          var Hx, Ox, rx;
          const Kx = this.pending;
          var hx, cx;
          if ("overrides" === xx.type) return void(this.pending = {
            reset: null !== (hx = null === Kx || void 0 === Kx ? void 0 : Kx.reset) && void 0 !== hx && hx,
            inheritOverrides: null === (cx = null === Kx || void 0 === Kx ? void 0 : Kx.inheritOverrides) || void 0 === cx || cx,
            session: DH(DH({}, null === Kx || void 0 === Kx ? void 0 : Kx.session), {}, {
              overrides: DH(DH({}, null === Kx || void 0 === Kx ? void 0 : Kx.session.overrides), xx.overrides)
            })
          });
          const Jx = xx.session,
            tx = Bx(Jx) || null != Jx && "id" in Jx && !Jx.id,
            Sx = null !== (Hx = null === Jx || void 0 === Jx ? void 0 : Jx.overrides) && void 0 !== Hx ? Hx : null === Kx || void 0 === Kx ? void 0 : Kx.session.overrides;
          this.pending = {
            reset: tx || !(null === Jx || void 0 === Jx ? void 0 : Jx.id) && null !== (Ox = null === Kx || void 0 === Kx ? void 0 : Kx.reset) && void 0 !== Ox && Ox,
            inheritOverrides: !(!xx.overrides && void 0 !== (null === Jx || void 0 === Jx ? void 0 : Jx.overrides)) && (null === (rx = null === Kx || void 0 === Kx ? void 0 : Kx.inheritOverrides) || void 0 === rx || rx),
            session: {
              id: null === Jx || void 0 === Jx ? void 0 : Jx.id,
              attributes: (null === Jx || void 0 === Jx ? void 0 : Jx.attributes) && DH({}, Jx.attributes),
              overrides: xx.overrides ? DH(DH({}, null === Kx || void 0 === Kx ? void 0 : Kx.session.overrides), xx.overrides) : Sx && DH({}, Sx)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var xx, Hx;
        this.waiting = !0, RH(this.metas).addSessionUpdateListener(this.recordUpdate), RH(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (xx = (Hx = this.metas).addCaptureListener) || void 0 === xx || xx.call(Hx, this.activate), this.activate()
      }
      destroy() {
        var xx, Hx;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), RH(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (xx = (Hx = this.metas).removeCaptureListener) || void 0 === xx || xx.call(Hx, this.activate), RH(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function qH(xx) {
      return (null === xx || void 0 === xx ? void 0 : xx.persistent) ? eH : pH
    }

    function LH() {}
    let VH = function(xx) {
      return xx[xx.OFF = 0] = "OFF", xx[xx.ERROR = 1] = "ERROR", xx[xx.WARN = 2] = "WARN", xx[xx.INFO = 3] = "INFO", xx[xx.VERBOSE = 4] = "VERBOSE", xx
    }({});
    const wH = {
        debug: LH,
        error: LH,
        info: LH,
        prefix: "Faro",
        warn: LH
      },
      BH = 1;

    function ZH(xx) {
      return ZH = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, ZH(xx)
    }

    function gH(xx) {
      var Hx = function(xx, Hx) {
        if ("object" != ZH(xx) || !xx) return xx;
        var Ox = xx[Symbol.toPrimitive];
        if (void 0 !== Ox) {
          var rx = Ox.call(xx, Hx || "default");
          if ("object" != ZH(rx)) return rx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Hx ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == ZH(Hx) ? Hx : Hx + ""
    }

    function CH(xx, Hx, Ox) {
      return (Hx = gH(Hx)) in xx ? Object.defineProperty(xx, Hx, {
        value: Ox,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Hx] = Ox, xx
    }

    function kH(xx, Hx) {
      var Ox = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var rx = Object.getOwnPropertySymbols(xx);
        Hx && (rx = rx.filter((function(Hx) {
          return Object.getOwnPropertyDescriptor(xx, Hx).enumerable
        }))), Ox.push.apply(Ox, rx)
      }
      return Ox
    }

    function yH(xx) {
      for (var Hx = 1; Hx < arguments.length; Hx++) {
        var Ox = null != arguments[Hx] ? arguments[Hx] : {};
        Hx % 2 ? kH(Object(Ox), !0).forEach((function(Hx) {
          CH(xx, Hx, Ox[Hx])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Ox)) : kH(Object(Ox)).forEach((function(Hx) {
          Object.defineProperty(xx, Hx, Object.getOwnPropertyDescriptor(Ox, Hx))
        }))
      }
      return xx
    }
    const vH = yH({}, console);
    var xO = class {
        constructor() {
          this.unpatchedConsole = vH, this.internalLogger = wH, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          this.internalLogger.debug(`${this.name}\n`, ...Hx)
        }
        logInfo() {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          this.internalLogger.info(`${this.name}\n`, ...Hx)
        }
        logWarn() {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          this.internalLogger.warn(`${this.name}\n`, ...Hx)
        }
        logError() {
          for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
          this.internalLogger.error(`${this.name}\n`, ...Hx)
        }
      },
      HO = class extends xO {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const OO = "2.12.1";
    var rO = class extends HO {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = OO, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(xx) {
        var Hx;
        const Ox = xx.session;
        if (Ox && Ox.id !== (null === (Hx = this.notifiedSession) || void 0 === Hx ? void 0 : Hx.id)) {
          var rx;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Ox);
          if (this.notifiedSession && this.notifiedSession.id === (null === (rx = Ox.attributes) || void 0 === rx ? void 0 : rx.previousSession)) return this.api.pushEvent(YH, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Ox);
          this.notifiedSession = Ox, this.api.pushEvent(zH, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(xx, Hx, Ox) {
        const rx = null === Ox || void 0 === Ox ? void 0 : Ox.session;
        let Kx, hx, cx = xx.fetchUserSession();
        if (Hx.persistent && Hx.maxSessionPersistenceTime && cx) {
          const xx = iH();
          cx.lastActivity < xx - Hx.maxSessionPersistenceTime && (eH.removeUserSession(), cx = null)
        }
        const Jx = GH(cx);
        if ((null === Ox || void 0 === Ox ? void 0 : Ox.reset) || !Jx || (null === rx || void 0 === rx ? void 0 : rx.id) && rx.id !== (null === cx || void 0 === cx ? void 0 : cx.sessionId)) {
          var tx, Sx, Dx, ox, ix, Xx;
          hx = dH({
            sessionId: (null === Ox || void 0 === Ox ? void 0 : Ox.reset) ? void 0 : null !== (tx = null === rx || void 0 === rx ? void 0 : rx.id) && void 0 !== tx ? tx : null === (Sx = Hx.session) || void 0 === Sx ? void 0 : Sx.id,
            isSampled: oH(this)
          }, this);
          const xx = hx.sessionId,
            Ix = Ox && Jx ? null === cx || void 0 === cx || null === (Dx = cx.sessionMeta) || void 0 === Dx ? void 0 : Dx.overrides : void 0,
            jx = Ix ? DH(DH({}, null === (ox = Hx.session) || void 0 === ox ? void 0 : ox.overrides), Ix) : null === (ix = Hx.session) || void 0 === ix ? void 0 : ix.overrides;
          hx.sessionMeta = DH({
            id: xx,
            attributes: DH({
              isSampled: hx.isSampled.toString()
            }, null === (Xx = Hx.session) || void 0 === Xx ? void 0 : Xx.attributes)
          }, jx ? {
            overrides: jx
          } : {}), Kx = zH
        } else {
          var Ix, jx;
          const xx = null === cx || void 0 === cx ? void 0 : cx.sessionId;
          hx = dH({
            sessionId: xx,
            isSampled: cx.isSampled || !1,
            started: null === cx || void 0 === cx ? void 0 : cx.started
          }, this);
          const Ox = null === cx || void 0 === cx ? void 0 : cx.sessionMeta,
            rx = DH(DH({}, null === (Ix = Hx.session) || void 0 === Ix ? void 0 : Ix.overrides), null === Ox || void 0 === Ox ? void 0 : Ox.overrides);
          hx.sessionMeta = DH(DH({}, Hx.session), {}, {
            id: xx,
            attributes: DH(DH(DH({}, null === (jx = Hx.session) || void 0 === jx ? void 0 : jx.attributes), null === Ox || void 0 === Ox ? void 0 : Ox.attributes), {}, {
              isSampled: hx.isSampled.toString()
            }),
            overrides: rx
          }), Kx = WH
        }
        var Nx;
        if (rx && (hx.sessionMeta = DH(DH({}, hx.sessionMeta), {}, {
            attributes: DH(DH(DH({}, null === (Nx = hx.sessionMeta) || void 0 === Nx ? void 0 : Nx.attributes), rx.attributes), {}, {
              isSampled: hx.isSampled.toString()
            })
          }), rx.overrides)) {
          const xx = (null === Ox || void 0 === Ox ? void 0 : Ox.inheritOverrides) ? DH(DH({}, hx.sessionMeta.overrides), rx.overrides) : rx.overrides;
          Object.keys(xx).length > 0 ? hx.sessionMeta.overrides = xx : delete hx.sessionMeta.overrides
        }
        return {
          initialSession: hx,
          lifecycleType: Kx
        }
      }
      registerBeforeSendHook(xx) {
        var Hx;
        this.beforeSendHook = Hx => {
          var Ox, rx;
          const Kx = null === (Ox = Hx.meta.session) || void 0 === Ox ? void 0 : Ox.id;
          Kx && !this.transports.isPaused() && xx(Kx);
          const hx = null === (rx = Hx.meta.session) || void 0 === rx ? void 0 : rx.attributes;
          if (hx && "true" === (null === hx || void 0 === hx ? void 0 : hx.isSampled)) {
            var cx;
            let xx = JSON.parse(JSON.stringify(Hx));
            const Ox = null === (cx = xx.meta.session) || void 0 === cx ? void 0 : cx.attributes;
            var Jx;
            if (null === Ox || void 0 === Ox || delete Ox.isSampled, 0 === Object.keys(null !== Ox && void 0 !== Ox ? Ox : {}).length) null === (Jx = xx.meta.session) || void 0 === Jx || delete Jx.attributes;
            return xx
          }
          return null
        }, null === (Hx = this.transports) || void 0 === Hx || Hx.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var xx;
        this.logDebug("init session instrumentation");
        const Hx = document.prerendering;
        var Ox;
        if ((null === (xx = this.config.sessionTracking) || void 0 === xx ? void 0 : xx.enabled) && (Hx || this.prerenderSession)) return null !== (Ox = this.prerenderSession) && void 0 !== Ox || (this.prerenderSession = new UH(this.metas, this.transports, (xx => {
          this.prerenderSession = void 0, this.initializeSession(xx)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(xx) {
        const Hx = this.config.sessionTracking;
        if (null === Hx || void 0 === Hx ? void 0 : Hx.enabled) {
          var Ox, rx;
          const Kx = qH(Hx),
            hx = new Kx(this);
          this.isAdoptingSession = hx.isAdopting, this.registerBeforeSendHook(hx.recordActivity);
          const {
            initialSession: cx,
            lifecycleType: Jx
          } = this.createInitialSession(Kx, Hx, xx);
          Kx.storeUserSession(cx);
          const tx = cx.sessionMeta;
          this.notifiedSession = tx, this.api.setSession(tx), this.captureListener = () => {
            this.transports.isPaused() || hx.updateSession({
              refreshActivity: !1
            })
          }, null === (Ox = (rx = this.metas).addCaptureListener) || void 0 === Ox || Ox.call(rx, this.captureListener), Jx === zH && this.api.pushEvent(zH, {}, void 0, {
            skipDedupe: !0
          }), Jx === WH && this.api.pushEvent(WH, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var xx, Hx, Ox;
        (null === (xx = this.prerenderSession) || void 0 === xx || xx.destroy(), this.captureListener) && (null === (Hx = (Ox = this.metas).removeCaptureListener) || void 0 === Hx || Hx.call(Ox, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function KO(xx, Hx, Ox, rx) {
      const Kx = {
        filename: xx || document.location.href,
        function: Hx || "?"
      };
      return void 0 !== Ox && (Kx.lineno = Ox), void 0 !== rx && (Kx.colno = rx), Kx
    }
    const hO = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      cO = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      JO = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      tO = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      SO = "safari-extension",
      DO = "safari-web-extension",
      oO = /Minified React error #\d+;/i;

    function iO(xx, Hx) {
      const Ox = null === xx || void 0 === xx ? void 0 : xx.includes(SO),
        rx = !Ox && (null === xx || void 0 === xx ? void 0 : xx.includes("safari-web-extension"));
      return Ox || rx ? [(null === xx || void 0 === xx ? void 0 : xx.includes("@")) ? xx.split("@")[0] : xx, Ox ? `${SO}:${Hx}` : `${DO}:${Hx}`] : [xx, Hx]
    }
    const XO = 1024;

    function IO(xx) {
      let Hx = [];
      xx.stacktrace ? Hx = xx.stacktrace.split("\n").filter(((xx, Hx) => Hx % 2 === 0)) : xx.stack && (Hx = xx.stack.split("\n"));
      const Ox = Hx.reduce(((Hx, Ox, rx) => {
        if (Ox.length > XO) return Hx;
        let Kx, hx, cx, Jx, tx;
        if (Kx = hO.exec(Ox)) {
          if (hx = Kx[1], cx = Kx[2], Jx = Kx[3], tx = Kx[4], null === cx || void 0 === cx ? void 0 : cx.startsWith("eval")) {
            const xx = cO.exec(cx);
            xx && (cx = xx[1], Jx = xx[2], tx = xx[3])
          }
          cx = (null === cx || void 0 === cx ? void 0 : cx.startsWith("address at ")) ? cx.substring(11) : cx, [hx, cx] = iO(hx, cx)
        } else if (Kx = JO.exec(Ox)) {
          if (hx = Kx[1], cx = Kx[3], Jx = Kx[4], tx = Kx[5], cx && cx.includes(" > eval")) {
            const xx = tO.exec(cx);
            xx && (hx = hx || "eval", cx = xx[1], Jx = xx[2])
          } else 0 === rx && !tx && Wx(xx.columnNumber) && (tx = String(xx.columnNumber + 1));
          [hx, cx] = iO(hx, cx)
        }
        return (cx || hx) && Hx.push(KO(cx, hx, Jx ? Number(Jx) : void 0, tx ? Number(tx) : void 0)), Hx
      }), []);
      return oO.test(xx.message) ? Ox.slice(1) : Ox
    }

    function jO(xx) {
      return {
        frames: IO(xx)
      }
    }
    const NO = "http-request-start",
      AO = "http-request-end";
    var fO = class xx {
      constructor() {
        this.subscribers = []
      }
      subscribe(xx) {
        return this.subscribers.push(xx), {
          unsubscribe: () => this.unsubscribe(xx)
        }
      }
      unsubscribe(xx) {
        this.subscribers = this.subscribers.filter((Hx => Hx !== xx))
      }
      notify(xx) {
        this.subscribers.forEach((Hx => Hx(xx)))
      }
      first() {
        const Hx = new xx,
          Ox = xx => {
            Hx.notify(xx), rx.unsubscribe()
          },
          rx = this.subscribe(Ox),
          Kx = Hx.unsubscribe.bind(Hx);
        return this.withUnsubscribeOverride(Hx, Kx, Ox)
      }
      takeWhile(Hx) {
        const Ox = new xx,
          rx = xx => {
            Hx(xx) ? Ox.notify(xx) : Ox.unsubscribe(rx)
          };
        this.subscribe(rx);
        const Kx = Ox.unsubscribe.bind(Ox);
        return this.withUnsubscribeOverride(Ox, Kx, rx)
      }
      filter(Hx) {
        const Ox = new xx,
          rx = xx => {
            Hx(xx) && Ox.notify(xx)
          };
        this.subscribe(rx);
        const Kx = Ox.unsubscribe.bind(Ox);
        return this.withUnsubscribeOverride(Ox, Kx, rx)
      }
      merge() {
        const Hx = new xx,
          Ox = [];
        for (var rx = arguments.length, Kx = new Array(rx), hx = 0; hx < rx; hx++) Kx[hx] = arguments[hx];
        Kx.forEach((xx => {
          const rx = xx.subscribe((xx => {
            Hx.notify(xx)
          }));
          Ox.push(rx)
        }));
        const cx = Hx.unsubscribeAll.bind(Hx);
        return Hx.unsubscribe = () => {
          Ox.forEach((xx => xx.unsubscribe())), cx()
        }, Hx
      }
      withUnsubscribeOverride(xx, Hx, Ox) {
        return xx.unsubscribe = xx => {
          Hx(xx), this.unsubscribe(Ox)
        }, xx
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let TO = function(xx) {
      return xx.TRACE = "trace", xx.DEBUG = "debug", xx.INFO = "info", xx.LOG = "log", xx.WARN = "warn", xx.ERROR = "error", xx
    }({});
    const aO = "log",
      PO = ["trace", "debug", "info", "log", "warn", "error"];
    let zO, WO = !1;
    const YO = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      FO = "Error",
      uO = xx => xx.map((xx => dx(xx) ? nH(xx) : String(xx))).join(" ");

    function dO(xx) {
      let Hx, Ox, rx, Kx, hx = [];
      if (px(xx) && xx.error) Hx = xx.error.message, Ox = xx.error.name, hx = IO(xx.error);
      else if ((rx = Ex(xx)) || Rx(xx)) {
        const {
          name: Kx,
          message: hx
        } = xx;
        Ox = null !== Kx && void 0 !== Kx ? Kx : rx ? "DOMError" : "DOMException", Hx = hx ? `${Ox}: ${hx}` : Ox
      } else ex(xx) ? (Ox = xx.name, Hx = xx.message, hx = IO(xx)) : (dx(xx) || (Kx = nx(xx))) && (Ox = Kx ? xx.constructor.name : void 0, Hx = `Non-Error exception captured with keys: ${Object.keys(xx)}`);
      return [Hx, Ox, hx]
    }

    function GO(xx) {
      const [Hx, Ox, rx, Kx, hx] = xx;
      let cx, Jx, tx = [];
      const Sx = zx(Hx),
        Dx = KO(Ox, "?", rx, Kx);
      return hx || !Sx ? ([cx, Jx, tx] = dO(null !== hx && void 0 !== hx ? hx : Hx), 0 === tx.length && (tx = [Dx])) : Sx && ([cx, Jx] = function(xx) {
        var Hx, Ox;
        const rx = xx.match(YO),
          Kx = null !== (Hx = null === rx || void 0 === rx ? void 0 : rx[1]) && void 0 !== Hx ? Hx : FO;
        return [null !== (Ox = null === rx || void 0 === rx ? void 0 : rx[2]) && void 0 !== Ox ? Ox : xx, Kx]
      }(Hx), tx = [Dx]), {
        value: cx,
        type: Jx,
        stackFrames: tx
      }
    }

    function bO(xx, Hx) {
      return ex(xx[0]) ? GO(xx) : {
        value: Hx(xx)
      }
    }
    const MO = xx => xx.map((xx => {
      try {
        return String(xx)
      } catch (Hx) {
        return ""
      }
    })).join(" ");
    var QO = class xx extends HO {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = OO, this.errorSerializer = MO
      }
      initialize() {
        var Hx, Ox;
        const rx = this.config.consoleInstrumentation,
          Kx = (null === rx || void 0 === rx ? void 0 : rx.serializeErrors) || !!(null === rx || void 0 === rx ? void 0 : rx.errorSerializer);
        this.errorSerializer = Kx ? null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.errorSerializer) && void 0 !== Hx ? Hx : uO : MO;
        const hx = null !== (Ox = null === rx || void 0 === rx ? void 0 : rx.disabledLevels) && void 0 !== Ox ? Ox : xx.defaultDisabledLevels,
          cx = function(xx) {
            if (zO || (zO = new fO), !WO) {
              const Hx = null !== xx && void 0 !== xx ? xx : vH;
              PO.forEach((xx => {
                console[xx] = function() {
                  for (var Ox, rx = arguments.length, Kx = new Array(rx), hx = 0; hx < rx; hx++) Kx[hx] = arguments[hx];
                  zO.notify({
                    type: "console",
                    level: xx,
                    args: Kx
                  }), null === (Ox = Hx[xx]) || void 0 === Ox || Ox.apply(console, Kx)
                }
              })), WO = !0
            }
            return zO
          }(this.unpatchedConsole);
        this.subscription = cx.subscribe((Hx => {
          let {
            level: Ox,
            args: Kx
          } = Hx;
          if (!hx.includes(Ox)) try {
            if (Ox !== TO.ERROR || (null === rx || void 0 === rx ? void 0 : rx.consoleErrorAsLog))
              if (Ox === TO.ERROR && (null === rx || void 0 === rx ? void 0 : rx.consoleErrorAsLog)) {
                const {
                  value: Hx,
                  type: rx,
                  stackFrames: hx
                } = bO(Kx, this.errorSerializer);
                this.api.pushLog(Hx ? [xx.consoleErrorPrefix + Hx] : Kx, {
                  level: Ox,
                  context: {
                    value: null !== Hx && void 0 !== Hx ? Hx : "",
                    type: null !== rx && void 0 !== rx ? rx : "",
                    stackFrames: (null === hx || void 0 === hx ? void 0 : hx.length) ? uO(hx) : ""
                  }
                })
              } else this.api.pushLog(Kx, {
                level: Ox
              });
            else {
              const {
                value: Hx,
                type: Ox,
                stackFrames: rx
              } = bO(Kx, this.errorSerializer);
              if (Hx && !Ox && !rx) return void this.api.pushError(new Error(xx.consoleErrorPrefix + Hx));
              this.api.pushError(new Error(xx.consoleErrorPrefix + Hx), {
                type: Ox,
                stackFrames: rx
              })
            }
          } catch (cx) {
            this.logError(cx)
          }
        }))
      }
      destroy() {
        var xx;
        null === (xx = this.subscription) || void 0 === xx || xx.unsubscribe(), this.subscription = void 0
      }
    };
    QO.defaultDisabledLevels = [TO.DEBUG, TO.TRACE, TO.LOG], QO.consoleErrorPrefix = "console.error: ";
    const mO = [];
    var sO = class extends HO {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = OO
      }
      initialize() {
        this.logDebug("Initializing"),
          function(xx) {
            const Hx = window.onerror;
            window.onerror = function() {
              for (var Ox = arguments.length, rx = new Array(Ox), Kx = 0; Kx < Ox; Kx++) rx[Kx] = arguments[Kx];
              try {
                const {
                  value: Hx,
                  type: Ox,
                  stackFrames: Kx
                } = GO(rx), hx = rx[4];
                if (Hx) {
                  const rx = {
                    type: Ox,
                    stackFrames: Kx
                  };
                  null != hx && (rx.originalError = hx), xx.pushError(new Error(Hx), rx)
                }
              } finally {
                null === Hx || void 0 === Hx || Hx.apply(window, rx)
              }
            }
          }(this.api),
          function(xx) {
            const Hx = Hx => {
              var Ox;
              let rx, Kx, hx = Hx;
              if (hx.reason) hx = Hx.reason;
              else if (null === (Ox = Hx.detail) || void 0 === Ox ? void 0 : Ox.reason) {
                var cx;
                hx = null === (cx = Hx.detail) || void 0 === cx ? void 0 : cx.reason
              }
              let Jx = [];
              mx(hx) ? (rx = `Non-Error promise rejection captured with value: ${String(hx)}`, Kx = "UnhandledRejection") : [rx, Kx, Jx] = dO(hx), rx && xx.pushError(new Error(rx), {
                type: Kx,
                stackFrames: Jx
              })
            };
            window.addEventListener("unhandledrejection", Hx), mO.push(Hx)
          }(this.api)
      }
    };
    const nO = "unknown";
    var lO = class extends HO {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = OO, this.waitingForActivation = !1, this.sendViewChangedEvent = xx => {
          var Hx;
          if (this.waitingForActivation || document.prerendering) return;
          const Ox = xx.view;
          if (Ox && Ox.name !== (null === (Hx = this.notifiedView) || void 0 === Hx ? void 0 : Hx.name)) {
            var rx, Kx, hx;
            const xx = null !== (rx = null === (Kx = this.notifiedView) || void 0 === Kx ? void 0 : Kx.name) && void 0 !== rx ? rx : nO;
            this.notifiedView = Ox, this.api.pushEvent(PH, {
              fromView: xx,
              toView: null !== (hx = Ox.name) && void 0 !== hx ? hx : nO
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
    class eO {
      t;
      o = 0;
      i = [];
      l(xx) {
        if (xx.hadRecentInput) return;
        const Hx = this.i[0],
          Ox = this.i.at(-1);
        this.o && Hx && Ox && xx.startTime - Ox.startTime < 1e3 && xx.startTime - Hx.startTime < 5e3 ? (this.o += xx.value, this.i.push(xx)) : (this.o = xx.value, this.i = [xx]), this.t?.(xx)
      }
    }
    const pO = () => {
        const xx = performance.getEntriesByType("navigation")[0];
        if (xx && xx.responseStart > 0 && xx.responseStart < performance.now()) return xx
      },
      EO = xx => {
        if ("loading" === document.readyState) return "loading";
        const Hx = pO();
        if (Hx) {
          if (xx < Hx.domInteractive) return "loading";
          if (0 === Hx.domContentLoadedEventStart || xx < Hx.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Hx.domComplete || xx < Hx.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      RO = xx => {
        const Hx = xx.nodeName;
        return 1 === xx.nodeType ? Hx.toLowerCase() : Hx.toUpperCase().replace(/^#/, "")
      },
      UO = xx => {
        let Hx = "";
        try {
          for (; 9 !== xx?.nodeType;) {
            const Ox = xx,
              rx = Ox.id ? "#" + Ox.id : [RO(Ox), ...Array.from(Ox.classList ?? []).sort()].join(".");
            if (Hx.length + rx.length > 99) return Hx || rx;
            if (Hx = Hx ? rx + ">" + Hx : rx, Ox.id) break;
            xx = Ox.parentNode
          }
        } catch {}
        return Hx
      },
      qO = new WeakMap;

    function LO(xx, Hx) {
      let Ox = qO.get(Hx);
      return Ox || (Ox = new WeakMap, qO.set(Hx, Ox)), Ox.get(xx) || Ox.set(xx, new Hx), Ox.get(xx)
    }
    let VO = -1;
    const wO = () => VO,
      BO = xx => {
        addEventListener("pageshow", (Hx => {
          Hx.persisted && (VO = Hx.timeStamp, xx(Hx))
        }), !0)
      },
      ZO = (xx, Hx, Ox, rx) => {
        let Kx, hx;
        return cx => {
          Hx.value >= 0 && (cx || rx) && (hx = Hx.value - (Kx ?? 0), (hx || void 0 === Kx) && (Kx = Hx.value, Hx.delta = hx, Hx.rating = ((xx, Hx) => xx > Hx[1] ? "poor" : xx > Hx[0] ? "needs-improvement" : "good")(Hx.value, Ox), xx(Hx)))
        }
      },
      gO = xx => {
        requestAnimationFrame((() => requestAnimationFrame((() => xx()))))
      },
      CO = () => pO()?.activationStart ?? 0;
    let kO = -1;
    const yO = new Set,
      vO = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      xr = xx => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === xx.type)
            for (const xx of yO) xx();
          isFinite(kO) || (kO = "visibilitychange" === xx.type ? xx.timeStamp : 0, removeEventListener("prerenderingchange", xr, !0))
        }
      },
      Hr = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (kO = 1 / 0), kO < 0) {
          const xx = CO(),
            Hx = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Hx => "hidden" === Hx.name && Hx.startTime >= xx))?.startTime;
          kO = Hx ?? vO(), addEventListener("visibilitychange", xr, !0), addEventListener("prerenderingchange", xr, !0), BO((() => {
            setTimeout((() => {
              kO = vO()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return kO
          },
          onHidden(xx) {
            yO.add(xx)
          }
        }
      },
      Or = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Kx = arguments.length > 4 ? arguments[4] : void 0,
          hx = arguments.length > 5 ? arguments[5] : void 0,
          cx = arguments.length > 6 ? arguments[6] : void 0;
        const Jx = pO(),
          tx = Jx?.navigationId || 0;
        let Sx = "navigate";
        return Ox ? Sx = Ox : wO() >= 0 ? Sx = "back-forward-cache" : Jx && (document.prerendering || CO() > 0 ? Sx = "prerender" : document.wasDiscarded ? Sx = "restore" : Jx.type && (Sx = Jx.type.replace(/_/g, "-"))), {
          name: xx,
          value: Hx,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: Sx,
          navigationId: rx || tx,
          navigationInteractionId: Kx,
          navigationURL: hx || Jx?.name,
          navigationStartTime: cx || 0
        }
      },
      rr = function(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const rx = xx.filter((xx => PerformanceObserver.supportedEntryTypes.includes(xx)));
          if (rx.length > 0) {
            const xx = new PerformanceObserver((xx => {
              queueMicrotask((() => {
                const Ox = xx.getEntries();
                rx.length > 1 && Ox.sort(((xx, Hx) => xx.startTime + xx.duration - (Hx.startTime + Hx.duration))), Hx(Ox)
              }))
            }));
            for (const Hx of rx) xx.observe({
              type: Hx,
              buffered: !0,
              ...Ox
            });
            return xx
          }
        } catch {}
      },
      Kr = xx => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && xx && xx.reportSoftNavs,
      hr = (xx, Hx) => {
        if (xx.set(Hx.navigationId, Hx), xx.size > 2) {
          const Hx = xx.keys().next().value;
          void 0 !== Hx && xx.delete(Hx)
        }
      },
      cr = xx => {
        let Hx = !1;
        return () => {
          Hx || (xx(), Hx = !0)
        }
      };
    class Jr {
      u
    }
    const tr = xx => {
        document.prerendering ? addEventListener("prerenderingchange", xx, !0) : xx()
      },
      Sr = [1800, 3e3],
      Dr = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ox = Kr(Hx);
        tr((() => {
          const rx = LO(Hx, Jr),
            Kx = Hr();
          let hx, cx = Or("FCP");
          const Jx = rr(["paint"], (xx => {
            for (const Hx of xx) "first-contentful-paint" === Hx.name && (Jx.disconnect(), Hx.startTime < Kx.firstHiddenTime && (cx.value = Math.max(Hx.startTime - CO(), 0), cx.entries.push(Hx), cx.navigationId = Hx.navigationId || cx.navigationId, hx(!0)))
          }));
          Jx && (hx = ZO(xx, cx, Sr, Hx.reportAllChanges), BO((Ox => {
            cx = Or("FCP", -1, "back-forward-cache", cx.navigationId, cx.navigationInteractionId, cx.navigationURL, wO()), hx = ZO(xx, cx, Sr, Hx.reportAllChanges), gO((() => {
              cx.value = performance.now() - Ox.timeStamp, hx(!0)
            }))
          }))), Ox && rr(["soft-navigation"], (Ox => {
            Ox.forEach((Ox => {
              rx.u && Ox.navigationId && hr(rx.u, Ox);
              const Kx = Math.max((Ox.presentationTime || Ox.paintTime || 0) - Ox.startTime, 0);
              cx = Or("FCP", Kx, "soft-navigation", Ox.navigationId, Ox.interactionId, Ox.name, Ox.startTime), hx = ZO(xx, cx, Sr, Hx.reportAllChanges), hx(!0)
            }))
          }), Hx)
        }))
      },
      or = [.1, .25],
      ir = xx => xx.find((xx => 1 === xx.node?.nodeType)) || xx[0];
    let Xr = 0,
      Ir = 1 / 0,
      jr = 0;
    const Nr = xx => {
      for (const Hx of xx) Hx.interactionId && (Ir = Math.min(Ir, Hx.interactionId), jr = Math.max(jr, Hx.interactionId), Xr = jr ? (jr - Ir) / 7 + 1 : 0)
    };
    let Ar;
    const fr = () => Ar ? Xr : performance.interactionCount ?? 0;
    class Tr {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return fr() - this.h
      }
      D() {
        this.h = fr(), this.v.length = 0, this.p.clear()
      }
      S(xx) {
        const Hx = this.T(),
          Ox = Math.min(this.v.length - 1, Math.floor(Hx / 50));
        return !Hx || -1 !== Ox || "soft-navigation" !== xx && "back-forward-cache" !== xx ? this.v[Ox] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(xx) {
        if (this.m?.(xx), !xx.interactionId) return;
        const Hx = this.v.at(-1);
        let Ox = this.p.get(xx.interactionId);
        if (Ox || this.v.length < 10 || xx.duration > Hx.k) {
          if (Ox ? xx.duration > Ox.k ? (Ox.entries = [xx], Ox.k = xx.duration) : xx.duration === Ox.k && xx.startTime === Ox.entries[0].startTime && Ox.entries.push(xx) : (Ox = {
              id: xx.interactionId,
              entries: [xx],
              k: xx.duration
            }, this.p.set(Ox.id, Ox), this.v.push(Ox)), this.v.sort(((xx, Hx) => Hx.k - xx.k)), this.v.length > 10) {
            const xx = this.v.splice(10);
            for (const Hx of xx) this.p.delete(Hx.id)
          }
          this.M?.(Ox)
        }
      }
    }
    const ar = xx => {
        const Hx = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Ox = globalThis.requestIdleCallback || setTimeout,
          rx = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) xx();
        else {
          const Kx = cr(xx);
          let hx = -1;
          const cx = () => {
            rx(hx), Kx()
          };
          addEventListener("visibilitychange", cx, {
            once: !0,
            capture: !0
          }), hx = Ox((() => {
            removeEventListener("visibilitychange", cx, {
              capture: !0
            }), Kx()
          }), {
            timeout: Hx
          })
        }
      },
      Pr = [200, 500],
      zr = function(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Ox = LO(Hx = Object.assign({}, Hx), Tr);
        let rx = [],
          Kx = [],
          hx = 0;
        const cx = new WeakMap,
          Jx = new WeakMap;
        let tx = !1;
        const Sx = () => {
            tx || (tx = !0, ar(Dx))
          },
          Dx = () => {
            const xx = new Set(Ox.v.map((xx => cx.get(xx.entries[0])))),
              Hx = Kx.length - 10;
            Kx = Kx.filter(((Ox, rx) => rx >= Hx || xx.has(Ox)));
            const Jx = new Set;
            for (const Ox of Kx) {
              const xx = ox(Ox.startTime, Ox.processingEnd);
              for (const Hx of xx) Jx.add(Hx)
            }
            const Sx = rx.length - 10;
            rx = rx.filter(((xx, Hx) => Jx.has(xx) || Hx >= Sx && xx.startTime > hx)), tx = !1
          };
        Ox.m = xx => {
          const Ox = xx.startTime + xx.duration;
          let rx;
          hx = Math.max(hx, xx.processingEnd);
          for (let hx = Kx.length - 1; hx >= 0; hx--) {
            const cx = Kx[hx];
            if (Math.abs(Ox - cx.renderTime) <= 8) {
              rx = cx, rx.startTime = Math.min(xx.startTime, rx.startTime), rx.processingStart = Math.min(xx.processingStart, rx.processingStart), rx.processingEnd = Math.max(xx.processingEnd, rx.processingEnd), Hx.includeProcessedEventEntries && rx.entries.push(xx);
              break
            }
          }
          rx || (rx = {
            startTime: xx.startTime,
            processingStart: xx.processingStart,
            processingEnd: xx.processingEnd,
            renderTime: Ox,
            entries: Hx.includeProcessedEventEntries ? [xx] : []
          }, Kx.push(rx)), xx.interactionId && cx.set(xx, rx), Sx()
        }, Ox.M = xx => {
          if (!Jx.get(xx)) {
            const Ox = xx.entries.find((xx => xx.target))?.target;
            if (Ox) {
              const rx = Hx.generateTarget?.(Ox) ?? UO(Ox);
              Jx.set(xx, rx)
            } else {
              const Hx = xx.entries.find((xx => xx.targetSelector))?.targetSelector;
              Hx && Jx.set(xx, Hx)
            }
          }
        };
        const ox = (xx, Hx) => {
          const Ox = [];
          for (const Kx of rx)
            if (!(Kx.startTime + Kx.duration < xx)) {
              if (Kx.startTime > Hx) break;
              Ox.push(Kx)
            } return Ox
        };
        rr(["long-animation-frame"], (xx => {
            rx = rx.concat(xx), Sx()
          }), Hx),
          function(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Ox = Hr();
            tr((() => {
              "interactionCount" in performance || Ar || (Ar = rr(["event"], Nr, {
                durationThreshold: 0
              }));
              let rx, Kx = Or("INP");
              const hx = LO(Hx, Tr),
                cx = (Ox, cx, Jx, tx, Sx) => {
                  hx.D(), Kx = Or("INP", -1, Ox, cx, Jx, tx, Sx), rx = ZO(xx, Kx, Pr, Hx.reportAllChanges)
                },
                Jx = () => {
                  const xx = hx.S(Kx.navigationType);
                  xx && xx.k !== Kx.value && (Kx.value = xx.k, Kx.entries = xx.entries, rx())
                },
                tx = xx => {
                  Jx(), rx(!0), cx("soft-navigation", xx.navigationId, xx.interactionId, xx.name, xx.startTime)
                },
                Sx = function(xx) {
                  let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  ar((() => {
                    for (const Hx of xx) "soft-navigation" !== Hx.entryType ? hx.l(Hx) : tx(Hx);
                    Jx(), Hx && rx(!0)
                  }))
                },
                Dx = ["event", "first-input"];
              Kr(Hx) && Dx.push("soft-navigation");
              const ox = rr(Dx, Sx, {
                ...Hx,
                durationThreshold: Hx.durationThreshold ?? 40
              });
              rx = ZO(xx, Kx, Pr, Hx.reportAllChanges), ox && (Ox.onHidden((() => {
                Sx(ox.takeRecords(), !0)
              })), BO((() => {
                cx("back-forward-cache", Kx.navigationId, Kx.navigationInteractionId, Kx.navigationURL, wO())
              })))
            }))
          }((Hx => {
            xx((xx => {
              if (0 === xx.entries.length) {
                const Hx = xx.navigationStartTime || 0,
                  Ox = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: xx.value,
                    loadState: EO(Hx)
                  };
                return Object.assign(xx, {
                  attribution: Ox
                })
              }
              const Hx = xx.entries[0],
                rx = cx.get(Hx),
                Kx = Math.max(rx.processingStart, Hx.startTime),
                hx = Math.max(Hx.startTime + Hx.duration, Kx),
                tx = Math.min(rx.processingEnd, hx),
                Sx = rx.entries.sort(((xx, Hx) => xx.processingStart - Hx.processingStart)),
                Dx = ox(Hx.startTime, tx),
                ix = Ox.p.get(Hx.interactionId),
                Xx = {
                  interactionTarget: Jx.get(ix),
                  interactionType: Hx.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Hx.startTime,
                  nextPaintTime: hx,
                  processedEventEntries: Sx,
                  longAnimationFrameEntries: Dx,
                  inputDelay: Kx - Hx.startTime,
                  processingDuration: tx - Kx,
                  presentationDelay: hx - tx,
                  loadState: EO(Hx.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (xx => {
                const Hx = xx.interactionTime,
                  Ox = xx.nextPaintTime;
                if (!xx.longAnimationFrameEntries?.length || !Hx || !Ox) return;
                const rx = xx.inputDelay,
                  Kx = xx.processingDuration;
                let hx, cx, Jx = 0,
                  tx = 0,
                  Sx = 0,
                  Dx = 0;
                for (const Xx of xx.longAnimationFrameEntries) {
                  tx = tx + Xx.startTime + Xx.duration - Xx.styleAndLayoutStart;
                  for (const xx of Xx.scripts) {
                    const Ox = xx.startTime + xx.duration;
                    if (Ox < Hx) continue;
                    const Sx = Ox - Math.max(Hx, xx.startTime),
                      ox = xx.duration ? Sx / xx.duration * xx.forcedStyleAndLayoutDuration : 0;
                    Jx += Sx - ox, tx += ox, Sx > Dx && (cx = xx.startTime < Hx + rx ? "input-delay" : xx.startTime >= Hx + rx + Kx ? "presentation-delay" : "processing-duration", hx = xx, Dx = Sx)
                  }
                }
                const ox = xx.longAnimationFrameEntries.at(-1),
                  ix = ox ? ox.startTime + ox.duration : 0;
                ix >= Hx + rx + Kx && (Sx = Ox - ix), hx && cx && (xx.longestScript = {
                  entry: hx,
                  subpart: cx,
                  intersectingDuration: Dx
                }), xx.totalScriptDuration = Jx, xx.totalStyleAndLayoutDuration = tx, xx.totalPaintDuration = Sx, xx.totalUnattributedDuration = Ox - Hx - Jx - tx - Sx
              })(Xx), Object.assign(xx, {
                attribution: Xx
              })
            })(Hx))
          }), Hx)
      };
    class Wr {
      m;
      u;
      l(xx) {
        this.m?.(xx)
      }
    }
    const Yr = [2500, 4e3];
    let Fr = 50;
    const ur = [];
    rr(["resource"], (xx => {
      for (const Hx of xx) ur.push(Hx), ur.length > Fr && ur.shift()
    }));
    const dr = [800, 1800],
      Gr = xx => {
        document.prerendering ? tr((() => Gr(xx))) : "complete" !== document.readyState ? addEventListener("load", (() => Gr(xx)), !0) : setTimeout(xx)
      },
      br = "load_state",
      Mr = "time_to_first_byte";
    var Qr = class {
        constructor(xx, Hx) {
          this.corePushMeasurement = xx, this.webVitalConfig = Hx
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var xx;
          ! function(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Ox = LO(Hx = Object.assign({}, Hx), eO),
              rx = new WeakMap;
            Ox.t = xx => {
                if (xx?.sources?.length) {
                  const Ox = ir(xx.sources),
                    Kx = Ox?.node;
                  if (Kx) {
                    const xx = Hx.generateTarget?.(Kx) ?? UO(Kx);
                    rx.set(Ox, xx)
                  }
                }
              },
              function(xx) {
                let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Ox = Hr();
                Dr(cr((() => {
                  let rx, Kx = Or("CLS", 0);
                  const hx = LO(Hx, eO),
                    cx = (Ox, cx, Jx, tx, Sx) => {
                      Kx = Or("CLS", 0, Ox, cx, Jx, tx, Sx), hx.o = 0, rx = ZO(xx, Kx, or, Hx.reportAllChanges)
                    },
                    Jx = function() {
                      let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      hx.o > Kx.value && (Kx.value = hx.o, Kx.entries = hx.i), rx(xx)
                    },
                    tx = xx => {
                      Jx(!0), cx("soft-navigation", xx.navigationId, xx.interactionId, xx.name, xx.startTime)
                    },
                    Sx = xx => {
                      for (const Hx of xx) "soft-navigation" !== Hx.entryType ? hx.l(Hx) : tx(Hx);
                      Jx()
                    },
                    Dx = ["layout-shift"];
                  Kr(Hx) && Dx.push("soft-navigation");
                  const ox = rr(Dx, Sx);
                  ox && (rx = ZO(xx, Kx, or, Hx.reportAllChanges), Ox.onHidden((() => {
                    Sx(ox.takeRecords()), rx(!0)
                  })), BO((() => {
                    cx("back-forward-cache", Kx.navigationId, Kx.navigationInteractionId, Kx.navigationURL, wO()), gO(rx)
                  })), setTimeout(rx))
                })))
              }((Hx => {
                xx((xx => {
                  let Hx = {};
                  if (xx.entries.length) {
                    const Ox = xx.entries.reduce(((xx, Hx) => xx.value > Hx.value ? xx : Hx));
                    if (Ox?.sources?.length) {
                      const xx = ir(Ox.sources);
                      xx && (Hx = {
                        largestShiftTarget: rx.get(xx),
                        largestShiftTime: Ox.startTime,
                        largestShiftValue: Ox.value,
                        largestShiftSource: xx,
                        largestShiftEntry: Ox,
                        loadState: EO(Ox.startTime)
                      })
                    }
                  }
                  return Object.assign(xx, {
                    attribution: Hx
                  })
                })(Hx))
              }), Hx)
          }((xx => {
            const {
              loadState: Hx,
              largestShiftValue: Ox,
              largestShiftTime: rx,
              largestShiftTarget: Kx
            } = xx.attribution, hx = this.buildInitialValues(xx);
            this.addIfPresent(hx, "largest_shift_value", Ox), this.addIfPresent(hx, "largest_shift_time", rx);
            const cx = this.buildInitialContext(xx);
            this.addIfPresent(cx, br, Hx), this.addIfPresent(cx, "largest_shift_target", Kx), this.pushMeasurement(hx, cx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureFCP() {
          var xx;
          ! function(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Ox = LO(Hx = Object.assign({}, Hx), Jr);
            Kr(Hx) && (Ox.u = new Map), Dr((Hx => {
              xx((xx => {
                let Hx = {
                  timeToFirstByte: 0,
                  firstByteToFCP: xx.value,
                  loadState: EO(wO())
                };
                if ("soft-navigation" !== xx.navigationType) {
                  if (xx.entries.length) {
                    const Ox = pO(),
                      rx = xx.entries.at(-1);
                    if (Ox) {
                      const Kx = Ox.responseStart,
                        hx = Ox.activationStart || 0,
                        cx = Math.max(0, Kx - hx);
                      Hx = {
                        timeToFirstByte: cx,
                        firstByteToFCP: xx.value - cx,
                        loadState: EO(xx.entries[0].startTime),
                        navigationEntry: Ox,
                        fcpEntry: rx
                      }
                    }
                  }
                } else {
                  const rx = Ox.u?.get(xx.navigationId);
                  rx && (Hx = {
                    timeToFirstByte: 0,
                    firstByteToFCP: xx.value,
                    loadState: "complete",
                    navigationEntry: rx
                  })
                }
                return Object.assign(xx, {
                  attribution: Hx
                })
              })(Hx))
            }), Hx)
          }((xx => {
            const {
              firstByteToFCP: Hx,
              timeToFirstByte: Ox,
              loadState: rx
            } = xx.attribution, Kx = this.buildInitialValues(xx);
            this.addIfPresent(Kx, "first_byte_to_fcp", Hx), this.addIfPresent(Kx, Mr, Ox);
            const hx = this.buildInitialContext(xx);
            this.addIfPresent(hx, br, rx), this.pushMeasurement(Kx, hx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureINP() {
          var xx;
          zr((xx => {
            var Hx;
            const {
              interactionTime: Ox,
              presentationDelay: rx,
              inputDelay: Kx,
              processingDuration: hx,
              nextPaintTime: cx,
              loadState: Jx,
              interactionTarget: tx,
              interactionType: Sx,
              totalScriptDuration: Dx,
              totalStyleAndLayoutDuration: ox,
              totalPaintDuration: ix,
              totalUnattributedDuration: Xx,
              longestScript: Ix
            } = xx.attribution, jx = this.buildInitialValues(xx);
            this.addIfPresent(jx, "interaction_time", Ox), this.addIfPresent(jx, "presentation_delay", rx), this.addIfPresent(jx, "input_delay", Kx), this.addIfPresent(jx, "processing_duration", hx), this.addIfPresent(jx, "next_paint_time", cx), this.addNumberIfDefined(jx, "total_script_duration", Dx), this.addNumberIfDefined(jx, "total_style_and_layout_duration", ox), this.addNumberIfDefined(jx, "total_paint_duration", ix), this.addNumberIfDefined(jx, "total_unattributed_duration", Xx), this.addNumberIfDefined(jx, "longest_script_intersecting_duration", null === Ix || void 0 === Ix ? void 0 : Ix.intersectingDuration);
            const Nx = this.buildInitialContext(xx);
            this.addIfPresent(Nx, br, Jx), this.addIfPresent(Nx, "interaction_target", tx), this.addIfPresent(Nx, "interaction_type", Sx), this.addIfPresent(Nx, "longest_script_subpart", null === Ix || void 0 === Ix ? void 0 : Ix.subpart), this.addIfPresent(Nx, "longest_script_invoker_type", null === Ix || void 0 === Ix ? void 0 : Ix.entry.invokerType), (null === (Hx = this.webVitalConfig) || void 0 === Hx ? void 0 : Hx.trackAttributionSources) && (this.addIfPresent(Nx, "longest_script_invoker", null === Ix || void 0 === Ix ? void 0 : Ix.entry.invoker), this.addIfPresent(Nx, "longest_script_source_url", null === Ix || void 0 === Ix ? void 0 : Ix.entry.sourceURL), this.addIfPresent(Nx, "longest_script_source_function_name", null === Ix || void 0 === Ix ? void 0 : Ix.entry.sourceFunctionName), this.addIfPresent(Nx, "longest_script_source_char_position", void 0 !== (null === Ix || void 0 === Ix ? void 0 : Ix.entry.sourceCharPosition) ? String(Ix.entry.sourceCharPosition) : void 0)), this.pushMeasurement(jx, Nx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureLCP() {
          var xx;
          ! function(xx) {
            let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Hx = Object.assign({}, Hx)).resourceBufferSize && (Fr = Hx.resourceBufferSize);
            const Ox = LO(Hx, Wr),
              rx = new WeakMap;
            Kr(Hx) && (Ox.u = new Map), Ox.m = xx => {
                const Ox = xx.element;
                if (Ox) {
                  const Kx = Hx.generateTarget?.(Ox) ?? UO(Ox);
                  rx.set(xx, Kx)
                } else xx.id && rx.set(xx, `#${xx.id}`)
              },
              function(xx) {
                let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Ox = !1;
                const rx = Kr(Hx);
                tr((() => {
                  let Kx, hx = Hr(),
                    cx = Or("LCP");
                  const Jx = LO(Hx, Wr),
                    tx = (rx, Jx, tx, Sx, Dx) => {
                      cx = Or("LCP", -1, rx, Jx, tx, Sx, Dx), Kx = ZO(xx, cx, Yr, Hx.reportAllChanges), Ox = !1, "soft-navigation" === rx && (hx = Hr(!0))
                    },
                    Sx = xx => {
                      Jx.u && xx.navigationId && hr(Jx.u, xx), Ox || Kx(!0), tx("soft-navigation", xx.navigationId, xx.interactionId, xx.name, xx.startTime);
                      const Hx = xx.getLargestInteractionContentfulPaint?.();
                      Hx && Dx([Hx])
                    },
                    Dx = xx => {
                      Hx.reportAllChanges || rx || (xx = xx.slice(-1));
                      for (const Hx of xx) {
                        if (!Hx) continue;
                        if ("soft-navigation" === Hx.entryType) {
                          Sx(Hx);
                          continue
                        }
                        let xx = 0,
                          Ox = [],
                          rx = Hx.startTime;
                        if ("largest-contentful-paint" === Hx.entryType) xx = Math.max(Hx.startTime - CO(), 0), Jx.l(Hx), Ox = [Hx];
                        else if ("interaction-contentful-paint" === Hx.entryType) {
                          const Kx = Hx;
                          if (!cx.navigationId) continue;
                          if ("interactionId" in Kx && Kx.interactionId != cx.navigationInteractionId) continue;
                          rx = Kx.largestContentfulPaint?.renderTime || 0, xx = Math.max(rx - Hx.startTime, 0), Kx.largestContentfulPaint && (Jx.l(Kx.largestContentfulPaint), Ox = [Kx.largestContentfulPaint])
                        }
                        rx < hx.firstHiddenTime && (cx.value = xx, cx.entries = Ox, Kx())
                      }
                    },
                    ox = ["largest-contentful-paint"];
                  rx && ox.push("interaction-contentful-paint", "soft-navigation");
                  const ix = rr(ox, Dx);
                  if (ix) {
                    Kx = ZO(xx, cx, Yr, Hx.reportAllChanges);
                    const hx = ["keydown", "click", "visibilitychange"],
                      Jx = xx => {
                        if (xx.isTrusted && !Ox) {
                          const xx = cx.id;
                          ar((() => {
                            if (!Ox) {
                              if (!rx) {
                                ix.disconnect();
                                for (const xx of hx) removeEventListener(xx, Jx, {
                                  capture: !0
                                })
                              }
                              xx === cx.id && (Ox = !0, Kx(!0))
                            }
                          }))
                        }
                      };
                    for (const xx of hx) addEventListener(xx, Jx, {
                      capture: !0
                    });
                    BO((rx => {
                      tx("back-forward-cache", cx.navigationId, cx.navigationInteractionId, cx.navigationURL, wO()), Kx = ZO(xx, cx, Yr, Hx.reportAllChanges), gO((() => {
                        cx.value = performance.now() - rx.timeStamp, Ox = !0, Kx(!0)
                      }))
                    }))
                  }
                }))
              }((Hx => {
                xx((xx => {
                  let Hx = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: xx.value
                  };
                  if (xx.entries.length) {
                    const Kx = xx.entries.at(-1),
                      hx = xx => xx.name === Kx.url && (xx.requestStart || xx.startTime) <= Kx.startTime,
                      cx = Kx.url && (ur.findLast(hx) || performance.getEntriesByType("resource").findLast(hx));
                    let Jx;
                    Hx.target = rx.get(Kx), Hx.lcpEntry = Kx, Kx.url && (Hx.url = Kx.url), cx && (Hx.lcpResourceEntry = cx);
                    let tx = 0,
                      Sx = 0;
                    if ("soft-navigation" !== xx.navigationType ? (Jx = pO(), tx = Jx?.activationStart ?? 0, Sx = Jx?.responseStart ?? 0) : (tx = xx.navigationStartTime || 0, Jx = Ox.u?.get(xx.navigationId)), Jx) {
                      const Ox = Math.max(0, Sx - tx),
                        rx = Math.max(Ox, cx ? (cx.requestStart || cx.startTime) - tx : 0),
                        Kx = Math.min(xx.value, Math.max(rx, cx ? cx.responseEnd - tx : 0));
                      Hx = {
                        ...Hx,
                        timeToFirstByte: Ox,
                        resourceLoadDelay: rx - Ox,
                        resourceLoadDuration: Kx - rx,
                        elementRenderDelay: xx.value - Kx,
                        navigationEntry: Jx
                      }
                    }
                  }
                  return Object.assign(xx, {
                    attribution: Hx
                  })
                })(Hx))
              }), Hx)
          }((xx => {
            var Hx;
            const {
              elementRenderDelay: Ox,
              resourceLoadDelay: rx,
              resourceLoadDuration: Kx,
              timeToFirstByte: hx,
              target: cx,
              url: Jx,
              lcpResourceEntry: tx
            } = xx.attribution, Sx = this.buildInitialValues(xx);
            this.addIfPresent(Sx, "element_render_delay", Ox), this.addIfPresent(Sx, "resource_load_delay", rx), this.addIfPresent(Sx, "resource_load_duration", Kx), this.addIfPresent(Sx, Mr, hx);
            const Dx = this.buildInitialContext(xx);
            this.addIfPresent(Dx, "element", cx), (null === (Hx = this.webVitalConfig) || void 0 === Hx ? void 0 : Hx.trackAttributionSources) && (this.addIfPresent(Dx, "resource_url", Jx), this.addIfPresent(Dx, "resource_delivery_type", null === tx || void 0 === tx ? void 0 : tx.deliveryType), this.addIfPresent(Dx, "resource_initiator_type", null === tx || void 0 === tx ? void 0 : tx.initiatorType)), this.pushMeasurement(Sx, Dx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureTTFB() {
          var xx;
          ! function(xx) {
            ! function(xx) {
              let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Ox = Kr(Hx);
              let rx = Or("TTFB"),
                Kx = ZO(xx, rx, dr, Hx.reportAllChanges);
              Gr((() => {
                const hx = pO();
                if (hx) {
                  const cx = hx.responseStart;
                  rx.value = Math.max(cx - CO(), 0), rx.entries = [hx], Kx(!0), BO((() => {
                    rx = Or("TTFB", 0, "back-forward-cache", rx.navigationId, rx.navigationInteractionId, rx.navigationURL, wO()), Kx = ZO(xx, rx, dr, Hx.reportAllChanges), Kx(!0)
                  })), Ox && rr(["soft-navigation"], (Ox => {
                    Ox.forEach((Ox => {
                      Ox.navigationId && (rx = Or("TTFB", 0, "soft-navigation", Ox.navigationId, Ox.interactionId, Ox.name, Ox.startTime), rx.entries = [Ox], Kx = ZO(xx, rx, dr, Hx.reportAllChanges), Kx(!0))
                    }))
                  }), Hx)
                }
              }))
            }((Hx => {
              xx((xx => {
                const Hx = xx.entries[0];
                let Ox = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Hx
                };
                if (xx.entries.length && Hx instanceof PerformanceNavigationTiming) {
                  const rx = Hx.activationStart || 0,
                    Kx = Math.max((Hx.workerStart || Hx.fetchStart || 0) - rx, 0),
                    hx = Math.max(Hx.domainLookupStart - rx, 0),
                    cx = Math.max(Hx.connectStart - rx, 0),
                    Jx = Math.max(Hx.connectEnd - rx, 0);
                  Ox = {
                    waitingDuration: Kx,
                    cacheDuration: hx - Kx,
                    dnsDuration: cx - hx,
                    connectionDuration: Jx - cx,
                    requestDuration: xx.value - Jx,
                    navigationEntry: Hx
                  }
                }
                return Object.assign(xx, {
                  attribution: Ox
                })
              })(Hx))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((xx => {
            const {
              dnsDuration: Hx,
              connectionDuration: Ox,
              requestDuration: rx,
              waitingDuration: Kx,
              cacheDuration: hx
            } = xx.attribution, cx = this.buildInitialValues(xx);
            this.addIfPresent(cx, "dns_duration", Hx), this.addIfPresent(cx, "connection_duration", Ox), this.addIfPresent(cx, "request_duration", rx), this.addIfPresent(cx, "waiting_duration", Kx), this.addIfPresent(cx, "cache_duration", hx);
            const Jx = this.buildInitialContext(xx);
            this.pushMeasurement(cx, Jx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        buildInitialValues(xx) {
          return {
            [xx.name.toLowerCase()]: xx.value,
            delta: xx.delta
          }
        }
        buildInitialContext(xx) {
          var Hx;
          const Ox = null !== (Hx = xH("com.grafana.faro.lastNavigationId", kx)) && void 0 !== Hx ? Hx : nO;
          return {
            id: xx.id,
            rating: xx.rating,
            navigation_type: xx.navigationType,
            navigation_entry_id: Ox
          }
        }
        pushMeasurement(xx, Hx) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: xx
          }, {
            context: Hx
          })
        }
        addIfPresent(xx, Hx, Ox) {
          Ox && (xx[Hx] = Ox)
        }
        addNumberIfDefined(xx, Hx, Ox) {
          void 0 !== Ox && (xx[Hx] = Ox)
        }
      },
      mr = class extends HO {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = OO
        }
        initialize() {
          this.logDebug("Initializing"), new Qr(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const sr = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function nr() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Hx of xx)
        if ("traceparent" === Hx.name) {
          if (!sr.test(Hx.description)) continue;
          const [, xx, Ox] = Hx.description.split("-");
          if (null != xx && null != Ox) return {
            traceId: xx,
            spanId: Ox
          };
          break
        }
    }

    function lr(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Ox,
        monoNow: rx
      } = Hx;
      return Math.min(Ox, Ox - (rx - xx))
    }

    function er(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Ox, rx] of Object.entries(Hx)) {
        const Hx = xx[Ox];
        return null != Hx && (bx(rx) ? rx.includes(Hx) : Hx === rx)
      }
      return !0
    }

    function pr(xx) {
      const {
        connectEnd: Hx,
        connectStart: Ox,
        decodedBodySize: rx,
        domainLookupEnd: Kx,
        domainLookupStart: hx,
        duration: cx,
        encodedBodySize: Jx,
        fetchStart: tx,
        initiatorType: Sx,
        name: Dx,
        nextHopProtocol: ox,
        redirectEnd: ix,
        redirectStart: Xx,
        renderBlockingStatus: Ix,
        requestStart: jx,
        responseEnd: Nx,
        responseStart: Ax,
        responseStatus: fx,
        secureConnectionStart: Tx,
        transferSize: ax,
        workerStart: Px
      } = xx;
      return {
        name: Dx,
        httpHost: Rr(Dx),
        duration: Ur(cx),
        tcpHandshakeTime: Ur(Hx - Ox),
        dnsLookupTime: Ur(Kx - hx),
        tlsNegotiationTime: Ur(Hx - Tx),
        responseStatus: Ur(fx),
        redirectTime: Ur(ix - Xx),
        requestTime: Ur(Ax - jx),
        responseTime: Ur(Nx - Ax),
        fetchTime: Ur(Nx - tx),
        serviceWorkerTime: Ur(Px > 0 ? tx - Px : 0),
        decodedBodySize: Ur(rx),
        encodedBodySize: Ur(Jx),
        cacheHitStatus: function() {
          let xx = "fullLoad";
          0 === ax ? rx > 0 && (xx = "cache") : null != fx ? 304 === fx && (xx = "conditionalFetch") : Jx > 0 && ax < Jx && (xx = "conditionalFetch");
          return xx
        }(),
        renderBlockingStatus: Ur(Ix),
        protocol: ox,
        initiatorType: Sx,
        visibilityState: document.visibilityState,
        ttfb: Ur(Ax - jx),
        transferSize: Ur(ax)
      }
    }

    function Er(xx) {
      const {
        activationStart: Hx,
        domComplete: Ox,
        domContentLoadedEventEnd: rx,
        domContentLoadedEventStart: Kx,
        domInteractive: hx,
        fetchStart: cx,
        loadEventEnd: Jx,
        loadEventStart: tx,
        responseStart: Sx,
        type: Dx
      } = xx, ox = function() {
        var xx;
        return null != (null === (xx = performance.timing) || void 0 === xx ? void 0 : xx.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return DH(DH({}, pr(xx)), {}, {
        pageLoadTime: Ur(Ox - cx),
        documentParsingTime: Ur(ox ? hx - ox : null),
        domProcessingTime: Ur(Ox - hx),
        domContentLoadHandlerTime: Ur(rx - Kx),
        onLoadTime: Ur(Jx - tx),
        ttfb: Ur(Math.max(Sx - (null !== Hx && void 0 !== Hx ? Hx : 0), 0)),
        type: Dx
      })
    }

    function Rr(xx) {
      try {
        return new URL(xx).host || nO
      } catch (Hx) {
        return nO
      }
    }

    function Ur(xx) {
      return null == xx ? nO : "number" === typeof xx ? Math.round(xx > 0 ? xx : 0).toString() : xx.toString()
    }
    const qr = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function Lr(xx, Hx, Ox, rx, Kx, hx, cx) {
      try {
        var Jx = xx[hx](cx),
          tx = Jx.value
      } catch (xx) {
        return void Ox(xx)
      }
      Jx.done ? Hx(tx) : Promise.resolve(tx).then(rx, Kx)
    }

    function Vr(xx) {
      return function() {
        var Hx = this,
          Ox = arguments;
        return new Promise((function(rx, Kx) {
          var hx = xx.apply(Hx, Ox);

          function cx(xx) {
            Lr(hx, rx, Kx, cx, Jx, "next", xx)
          }

          function Jx(xx) {
            Lr(hx, rx, Kx, cx, Jx, "throw", xx)
          }
          cx(void 0)
        }))
      }
    }
    const wr = new fO;
    var Br = class extends HO {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = OO
      }
      initialize() {
        var xx = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Hx = !1;
        const Ox = () => {
          ! function(xx) {
            if ("complete" === document.readyState) xx();
            else {
              const Hx = () => {
                "complete" === document.readyState && (xx(), document.removeEventListener("readystatechange", Hx))
              };
              document.addEventListener("readystatechange", Hx)
            }
          }(Vr((function*() {
            if (Hx) return;
            const Ox = xx.api.pushEvent,
              {
                faroNavigationId: rx
              } = yield function(xx) {
                let Hx;
                const Ox = new Promise((xx => {
                  Hx = xx
                }));
                return new PerformanceObserver((Ox => {
                  var rx;
                  const [Kx] = Ox.getEntries();
                  if (null == Kx || gx(Kx.name)) return;
                  const hx = Kx.toJSON();
                  let cx = nr(null === hx || void 0 === hx ? void 0 : hx.serverTiming);
                  const Jx = null !== (rx = xH("com.grafana.faro.lastNavigationId", kx)) && void 0 !== rx ? rx : nO,
                    tx = DH(DH({}, Er(hx)), {}, {
                      faroNavigationId: AH(),
                      faroPreviousNavigationId: Jx
                    });
                  HH("com.grafana.faro.lastNavigationId", tx.faroNavigationId, kx), xx("faro.performance.navigation", tx, void 0, {
                    spanContext: cx,
                    timestampOverwriteMs: lr(hx.startTime)
                  }), Hx(tx)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Ox
              }(Ox);
            Hx || null == rx || function(xx, Hx, Ox, rx) {
              const Kx = rx.trackResources;
              new PerformanceObserver((rx => {
                const hx = rx.getEntries(),
                  cx = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Jx of hx) {
                  if (gx(Jx.name)) continue;
                  null === Ox || void 0 === Ox || Ox.notify({
                    type: "resource"
                  });
                  const rx = Jx.toJSON();
                  let hx = nr(null === rx || void 0 === rx ? void 0 : rx.serverTiming);
                  (null == Kx && er(rx, qr) || Kx) && Hx("faro.performance.resource", DH(DH({}, pr(rx)), {}, {
                    faroNavigationId: xx,
                    faroResourceId: AH()
                  }), void 0, {
                    spanContext: hx,
                    timestampOverwriteMs: lr(rx.startTime, cx)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(rx, Ox, wr, xx.config)
          })))
        };
        this.cancelInitialization = () => {
          Hx = !0, document.removeEventListener("prerenderingchange", Ox)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Ox, {
          once: !0
        }) : Ox()
      }
      destroy() {
        var xx;
        null === (xx = this.cancelInitialization) || void 0 === xx || xx.call(this), this.cancelInitialization = void 0
      }
    };
    const Zr = "data-faro-user-action-name",
      gr = Zr.replace(/-name$/, "-timeout"),
      Cr = 1e3;

    function kr(xx) {
      return `data-${(xx.startsWith("data-")?xx.slice(5):xx).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function yr(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : LH;
      if (void 0 === xx) return Hx;
      let rx = NaN;
      try {
        rx = "string" === typeof xx && "" === xx.trim() ? NaN : Number(xx)
      } catch (Kx) {}
      return !Number.isFinite(rx) || rx <= 0 ? (Ox(`initialActivityTimeout must be a finite number greater than zero; using ${Hx} ms`), Hx) : rx > 1e3 ? (Ox(`initialActivityTimeout cannot exceed ${Cr} ms; clamping to the maximum`), Cr) : rx
    }

    function vr(xx, Hx, Ox) {
      return void 0 !== xx && window.clearTimeout(xx), window.setTimeout((() => {
        Hx()
      }), Ox)
    }

    function xK(xx) {
      return xx.type === AO
    }
    let HK, OK;

    function rK() {
      return HK || (HK = new fO), OK || (OK = new MutationObserver(((xx, Hx) => {
        HK.notify({
          type: "dom-mutation"
        })
      })), OK.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), HK
    }
    const KK = "fetch",
      hK = "xhr";
    let cK, JK, tK, SK, DK = !1;

    function oK() {
      if (cK) return cK;

      function xx(xx) {
        cK.notify({
          type: NO,
          request: xx
        })
      }

      function Hx(xx) {
        cK.notify({
          type: AO,
          request: xx
        })
      }
      return cK = new fO, DK || (! function(xx) {
        let {
          onRequestEnd: Hx,
          onRequestStart: Ox
        } = xx;
        tK || (tK = window.fetch);
        window.fetch = function() {
          var xx, rx;
          const Kx = null !== (xx = Cx(arguments[0])) && void 0 !== xx ? xx : "",
            hx = gx(Kx),
            cx = (null !== (rx = arguments[1]) && void 0 !== rx ? rx : {}).method,
            Jx = AH();
          return hx || Ox({
            url: Kx,
            method: cx,
            requestId: Jx,
            apiType: KK
          }), tK.apply(this, arguments).then((xx => (hx || Hx({
            url: Kx,
            method: cx,
            requestId: Jx,
            apiType: KK
          }), xx))).catch((xx => {
            throw hx || Hx({
              url: Kx,
              method: cx,
              requestId: Jx,
              apiType: KK
            }), xx
          }))
        }
      }({
        onRequestStart: xx,
        onRequestEnd: Hx
      }), function(xx) {
        let {
          onRequestStart: Hx,
          onRequestEnd: Ox
        } = xx;
        JK || (JK = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const xx = arguments[1],
            rx = gx(xx),
            Kx = arguments[0],
            hx = AH();
          this.addEventListener("loadstart", (function() {
            rx || Hx({
              url: xx,
              method: Kx,
              requestId: hx,
              apiType: hK
            })
          })), this.addEventListener("load", (function() {
            rx || Ox({
              url: xx,
              method: Kx,
              requestId: hx,
              apiType: hK
            })
          })), this.addEventListener("error", (function() {
            rx || Ox({
              url: xx,
              method: Kx,
              requestId: hx,
              apiType: hK
            })
          })), this.addEventListener("abort", (function() {
            rx || Ox({
              url: xx,
              method: Kx,
              requestId: hx,
              apiType: hK
            })
          })), JK.apply(this, arguments)
        }
      }({
        onRequestStart: xx,
        onRequestEnd: Hx
      }), DK = !0), cK
    }
    let iK, XK = !1;
    let IK = function(xx) {
      return xx[xx.Started = 0] = "Started", xx[xx.Halted = 1] = "Halted", xx[xx.Cancelled = 2] = "Cancelled", xx[xx.Ended = 3] = "Ended", xx
    }({});
    var jK = class {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = xx, this.logDebug = Hx, this.initialActivityTimeout = Ox, this.http = oK(), this.dom = rK(), this.perf = (SK || (SK = new fO), XK || (iK = wr.subscribe((xx => {
          "resource" === xx.type && SK.notify({
            type: "resource-entry"
          })
        })), XK = !0), SK), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new fO).merge(this.http, this.dom, this.perf).takeWhile((() => [IK.Started, IK.Halted].includes(this.userAction.getState()))).filter((xx => !!(this.userAction.getState() !== IK.Halted || xK(xx) && this.runningRequests.has(xx.request.requestId)))).subscribe((xx => {
          (function(xx) {
            return xx.type === NO
          })(xx) && this.runningRequests.set(xx.request.requestId, xx.request), xK(xx) && this.runningRequests.delete(xx.request.requestId), xK(xx) ? this.userAction.getState() === IK.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((xx => [IK.Ended, IK.Cancelled].includes(xx))).first().subscribe((() => this.cleanup())), this.startupTid = vr(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === IK.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === IK.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = vr(this.haltTid, (() => {
          this.userAction.getState() === IK.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var xx, Hx;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (xx = this.allMonitorsSub) || void 0 === xx || xx.unsubscribe(), null === (Hx = this.stateSub) || void 0 === Hx || Hx.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(xx) {
        void 0 !== xx && window.clearTimeout(xx)
      }
    };

    function NK(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LH;
      var Ox;
      const {
        api: rx,
        config: Kx,
        internalLogger: hx
      } = xx, cx = yr(null === (Ox = Kx.userActionsInstrumentation) || void 0 === Ox ? void 0 : Ox.initialActivityTimeout, 100, Hx);
      return {
        processUserEvent: function(xx) {
          var Hx, Ox;
          const hx = null !== (Hx = null === (Ox = Kx.userActionsInstrumentation) || void 0 === Ox ? void 0 : Ox.dataAttributeName) && void 0 !== Hx ? Hx : Zr,
            cx = xx.target;
          if (!(cx instanceof Element)) return;
          const Jx = function(xx, Hx) {
              let Ox = xx;
              for (; Ox;) {
                if (Ox.hasAttribute(Hx)) return Ox;
                Ox = Ox.parentElement
              }
              return null
            }(cx, kr(hx)),
            tx = function(xx, Hx) {
              if (!xx) return;
              const Ox = function(xx) {
                  return kr(xx).slice(5).replace(/-(.)/g, ((xx, Hx) => Hx.toUpperCase()))
                }(Hx),
                rx = xx.dataset;
              for (const Kx in rx)
                if (Kx === Ox) return rx[Kx]
            }(Jx, hx);
          if (!Jx || !tx) return;
          const Sx = function(xx, Hx) {
            const Ox = xx.getAttribute(function(xx) {
              const Hx = kr(xx);
              return Hx.endsWith("-name") ? `${Hx.slice(0,-5)}-timeout` : `${Hx}-timeout`
            }(Hx));
            return null === Ox ? void 0 : Number(Ox)
          }(Jx, hx);
          rx.startUserAction(tx, {}, {
            triggerName: xx.type,
            initialActivityTimeout: Sx
          })
        },
        processUserActionStarted: function(xx, Ox) {
          const rx = xx,
            Kx = yr(Ox, cx, Hx);
          new jK(rx, hx.debug, Kx).attach()
        }
      }
    }
    const AK = "user_action_start",
      fK = {
        Normal: "normal",
        Critical: "critical"
      };
    var TK = class {
        constructor() {
          this.buffer = []
        }
        addItem(xx) {
          this.buffer.push(xx)
        }
        flushBuffer(xx) {
          if (Gx(xx))
            for (const Hx of this.buffer) xx(Hx);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      aK = class extends fO {
        constructor(xx) {
          let {
            name: Hx,
            parentId: Ox,
            trigger: rx,
            transports: Kx,
            attributes: hx,
            trackUserActionsExcludeItem: cx,
            importance: Jx = fK.Normal,
            pushEvent: tx
          } = xx;
          super(), this.name = Hx, this.attributes = hx, this.id = AH(), this.trigger = rx, this.parentId = null !== Ox && void 0 !== Ox ? Ox : this.id, this.trackUserActionsExcludeItem = cx, this.importance = Jx, this._pushEvent = tx, this._itemBuffer = new TK, this._transports = Kx, this._state = 0, this._start()
        }
        addItem(xx) {
          return 0 === this._state && (this._itemBuffer.addItem(xx), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = iH(), this._startTimeMono = XH())
        }
        halt() {
          0 === this._state && (this._state = 1, this.notify(this._state))
        }
        cancel() {
          0 === this._state && this._itemBuffer.flushBuffer((xx => {
            this._transports.execute(xx)
          })), this._state = 2, this.notify(this._state)
        }
        end() {
          if (2 === this._state) return;
          const xx = iH(),
            Hx = XH() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((xx => {
            if (function(xx, Hx) {
                return (null === Hx || void 0 === Hx ? void 0 : Hx(xx)) || "measurement" === xx.type && "web-vitals" === xx.payload.type
              }(xx, this.trackUserActionsExcludeItem)) return void this._transports.execute(xx);
            const Hx = yH(yH({}, xx), {}, {
              payload: yH(yH({}, xx.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Hx)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", yH({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: xx.toString(),
            userActionDuration: Hx.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, lH(this.attributes)), void 0, {
            timestampOverwriteMs: this.startTime,
            customPayloadTransformer: xx => (xx.action = {
              id: this.id,
              name: this.name
            }, xx)
          })
        }
        getState() {
          return this._state
        }
      };
    const PK = new fO;

    function zK(xx, Hx) {
      return !!xx && (0 === (null === xx || void 0 === xx ? void 0 : xx.getState()) && (xx.addItem(Hx), !0))
    }
    var WK = class extends HO {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = OO
        }
        initialize() {
          const {
            processUserEvent: xx,
            processUserActionStarted: Hx
          } = NK(jx, (xx => this.logWarn(xx)));
          this._processUserEvent = xx, this._processKeydown = Hx => {
            [" ", "Enter"].includes(Hx.key) && xx(Hx)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = PK.subscribe((xx => {
            let {
              type: Ox,
              userAction: rx,
              initialActivityTimeout: Kx
            } = xx;
            "user_action_start" === Ox && Hx(rx, Kx)
          }))
        }
        destroy() {
          var xx;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (xx = this._userActionSub) || void 0 === xx || xx.unsubscribe()
        }
      },
      YK = class extends HO {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = OO, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(xx) {
          const Hx = {
            blockedURI: xx.blockedURI,
            columnNumber: xx.columnNumber,
            disposition: xx.disposition,
            documentURI: xx.documentURI,
            effectiveDirective: xx.effectiveDirective,
            lineNumber: xx.lineNumber,
            originalPolicy: xx.originalPolicy,
            referrer: xx.referrer,
            sample: xx.sample,
            sourceFile: xx.sourceFile,
            statusCode: xx.statusCode,
            violatedDirective: xx.violatedDirective
          };
          this.api.pushEvent("securitypolicyviolation", lH(Hx))
        }
      };
    var FK = class extends fO {
      constructor(xx, Hx) {
        var Ox, rx, Kx, hx;
        super(), this._tracking = !1, this.eventsObservable = xx, this._options = {
          inactivityMs: null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.inactivityMs) && void 0 !== Ox ? Ox : 100,
          drainTimeoutMs: null !== (rx = null === Hx || void 0 === Hx ? void 0 : Hx.drainTimeoutMs) && void 0 !== rx ? rx : 1e4,
          isOperationStart: null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.isOperationStart) && void 0 !== Kx ? Kx : () => {},
          isOperationEnd: null !== (hx = null === Hx || void 0 === Hx ? void 0 : Hx.isOperationEnd) && void 0 !== hx ? hx : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((xx => {
          var Hx;
          this._lastEventTime = XH(), null === (Hx = this._currentEvents) || void 0 === Hx || Hx.push(xx);
          const Ox = this._options.isOperationStart(xx);
          var rx;
          Ox && (null === (rx = this._activeOperations) || void 0 === rx || rx.set(Ox, !0));
          const Kx = this._options.isOperationEnd(xx);
          var hx;
          Kx && (null === (hx = this._activeOperations) || void 0 === hx || hx.delete(Kx));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = XH(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let xx;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), xx = this.hasActiveOperations() ? XH() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: xx
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = uK(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = uK(this._drainTid, (() => {
          this.stopTracking()
        }), this._options.drainTimeoutMs)
      }
      hasActiveOperations() {
        return !!this._activeOperations && this._activeOperations.size > 0
      }
      _clearTimer(xx) {
        xx && clearTimeout(xx)
      }
    };

    function uK(xx, Hx, Ox) {
      return xx && clearTimeout(xx), xx = setTimeout((() => {
        Hx()
      }), Ox)
    }
    let dK;
    const GK = new Set,
      bK = new Map;
    let MK, QK, mK, sK, nK, lK, eK, pK, EK = !1;
    var RK = class extends HO {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = OO
      }
      initialize() {
        const xx = oK(),
          Hx = rK(),
          Ox = function() {
            function xx(xx, Hx) {
              const Ox = null !== Hx && void 0 !== Hx ? Hx : location.href;
              Ox !== QK && (MK.notify({
                type: "url-change",
                from: QK,
                to: Ox,
                trigger: xx
              }), QK = Ox)
            }
            if (MK || (MK = new fO, QK = location.href), !EK)
              if ("navigation" in window && "NavigateEvent" in window) {
                eK = Hx => {
                  try {
                    const Ox = null === Hx || void 0 === Hx ? void 0 : Hx.destination;
                    (null === Ox || void 0 === Ox ? void 0 : Ox.sameDocument) && "string" === typeof Ox.url && xx("navigate", Ox.url)
                  } catch (Ox) {}
                }, window.navigation.addEventListener("navigate", eK);
                const Hx = window.NavigateEvent;
                Hx && Hx.prototype && "function" === typeof Hx.prototype.intercept && (pK || (pK = Hx.prototype.intercept), Hx.prototype.intercept = function(Hx) {
                  try {
                    const Hx = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Ox = null === this || void 0 === this ? void 0 : this.destination;
                    Hx && Ox && !1 === Ox.sameDocument && "string" === typeof Ox.url && xx("navigate-intercept", Ox.url)
                  } catch (Ox) {}
                  return pK.call(this, Hx)
                }), EK = !0
              } else mK || (mK = window.history.pushState), window.history.pushState = function() {
                for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
                const Kx = mK.apply(window.history, Ox);
                return xx("pushState"), Kx
              }, sK || (sK = window.history.replaceState), window.history.replaceState = function() {
                for (var Hx = arguments.length, Ox = new Array(Hx), rx = 0; rx < Hx; rx++) Ox[rx] = arguments[rx];
                const Kx = sK.apply(window.history, Ox);
                return xx("replaceState"), Kx
              }, nK = () => xx("popstate"), lK = () => xx("hashchange"), window.addEventListener("popstate", nK), window.addEventListener("hashchange", lK), EK = !0;
            return MK
          }(),
          rx = (Kx = ["pointerdown", "keydown"], dK || (dK = new fO), Kx.forEach((xx => {
            if (!GK.has(xx)) {
              const Hx = () => {
                dK.notify({
                  type: "interaction",
                  name: xx
                })
              };
              window.addEventListener(xx, Hx), GK.add(xx), bK.set(xx, Hx)
            }
          })), dK);
        var Kx;
        const hx = new FK((new fO).merge(xx, Hx, Ox), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: xx => function(xx) {
            return xx.type === NO
          }(xx) ? xx.request.requestId : void 0,
          isOperationEnd: xx => function(xx) {
            return xx.type === AO
          }(xx) ? xx.request.requestId : void 0
        });
        hx.filter((xx => "tracking-ended" === xx.message)).subscribe((xx => {
          var Hx, Ox;
          if ((null === (Hx = xx.events) || void 0 === Hx ? void 0 : Hx.some((xx => "url-change" === xx.type))) && (null === (Ox = xx.events) || void 0 === Ox ? void 0 : Ox.some((xx => "dom-mutation" === xx.type)))) {
            var rx;
            const Hx = null === (rx = xx.events) || void 0 === rx ? void 0 : rx.find((xx => "url-change" === xx.type));
            jx.api.pushEvent("faro.navigation", {
              fromUrl: null === Hx || void 0 === Hx ? void 0 : Hx.from,
              toUrl: null === Hx || void 0 === Hx ? void 0 : Hx.to,
              sameDocument: String(!0),
              duration: xx.duration
            })
          }
        })), rx.subscribe((() => {
          hx.startTracking()
        }))
      }
    };

    function UK() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Hx = [new WK, new sO, new mr, new rO, new lO, new RK];
      return !1 !== xx.enablePerformanceInstrumentation && Hx.unshift(new Br), !1 !== xx.enableContentSecurityPolicyInstrumentation && Hx.push(new YK), !1 !== xx.captureConsole && Hx.push(new QO), Hx
    }
    var qK = Ox(8017);
    let LK, VK;

    function wK() {
      const xx = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return LK === xx && VK || (VK = new qK.UAParser(xx).getResult(), LK = xx), VK
    }
    const BK = () => {
        const {
          browser: xx,
          os: Hx,
          ua: Ox
        } = wK(), {
          name: rx,
          version: Kx
        } = xx, {
          name: hx,
          version: cx
        } = Hx, Jx = navigator.language, tx = Ox.includes("Mobi"), Sx = function() {
          if (!rx || !Kx) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== rx && void 0 !== rx ? rx : nO,
            version: null !== Kx && void 0 !== Kx ? Kx : nO,
            os: `${null!==hx&&void 0!==hx?hx:nO} ${null!==cx&&void 0!==cx?cx:nO}`,
            userAgent: null !== Ox && void 0 !== Ox ? Ox : nO,
            language: null !== Jx && void 0 !== Jx ? Jx : nO,
            mobile: tx,
            brands: null !== Sx && void 0 !== Sx ? Sx : nO,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      ZK = () => {
        const {
          name: xx,
          version: Hx
        } = wK().os;
        if (!xx && !Hx) return {};
        const Ox = {};
        return xx && (Ox.name = xx), Hx && (Ox.version = Hx), {
          os: Ox
        }
      };

    function gK(xx) {
      var Hx, Ox, rx;
      return {
        id: null !== (Hx = null === (Ox = jx.config) || void 0 === Ox || null === (Ox = Ox.sessionTracking) || void 0 === Ox || null === (rx = Ox.generateSessionId) || void 0 === rx ? void 0 : rx.call(Ox)) && void 0 !== Hx ? Hx : AH(),
        attributes: xx
      }
    }
    const CK = () => ({
      sdk: {
        name: "faro-web",
        version: OO
      }
    });
    var kK = class extends xO {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let yK = function(xx) {
      return xx.EXCEPTION = "exception", xx.LOG = "log", xx.MEASUREMENT = "measurement", xx.TRACE = "trace", xx.EVENT = "event", xx
    }({});
    const vK = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function xh(xx, Hx) {
      var Ox, rx;
      if (void 0 === Hx) return xx;
      if (void 0 === xx) return {
        resourceSpans: Hx
      };
      const Kx = null === (Ox = xx.resourceSpans) || void 0 === Ox ? void 0 : Ox[0];
      if (void 0 === Kx) return xx;
      const hx = (null === Kx || void 0 === Kx ? void 0 : Kx.scopeSpans) || [],
        cx = (null === Hx || void 0 === Hx || null === (rx = Hx[0]) || void 0 === rx ? void 0 : rx.scopeSpans) || [];
      return yH(yH({}, xx), {}, {
        resourceSpans: [yH(yH({}, Kx), {}, {
          scopeSpans: [...hx, ...cx]
        })]
      })
    }

    function Hh(xx) {
      let Hx = {
        meta: {}
      };
      return void 0 !== xx[0] && (Hx.meta = xx[0].meta), xx.forEach((xx => {
        switch (xx.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Ox = vK[xx.type],
              rx = Hx[Ox];
            Hx = yH(yH({}, Hx), {}, {
              [Ox]: void 0 === rx ? [xx.payload] : [...rx, xx.payload]
            });
            break
          }
          case "trace":
            Hx = yH(yH({}, Hx), {}, {
              traces: xh(Hx.traces, xx.payload.resourceSpans)
            })
        }
      })), Hx
    }
    var Oh = class extends kK {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = xx, this.name = "@grafana/faro-web-sdk:transport-console", this.version = OO
      }
      send(xx) {
        var Hx;
        return this.unpatchedConsole[null !== (Hx = this.options.level) && void 0 !== Hx ? Hx : TO.DEBUG]("New event", Hh([xx]))
      }
    };
    const rh = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      Kh = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      hh = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      ch = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      Jh = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      th = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function Sh(xx) {
      let {
        weekday: Hx,
        day: Ox,
        month: rx,
        year: Kx,
        hour: hx,
        minute: cx,
        second: Jx
      } = xx;
      if (Kx < 1900 || Ox < 1 || hx > 23 || cx > 59 || Jx > 60) return;
      const tx = 60 === Jx,
        Sx = new Date(0);
      return Sx.setUTCFullYear(Kx, rx, Ox), Sx.setUTCHours(hx, cx, tx ? 59 : Jx, 0), Sx.getUTCDay() === Hx && Sx.getUTCDate() === Ox && Sx.getUTCMonth() === rx && Sx.getUTCFullYear() === Kx && Sx.getUTCHours() === hx && Sx.getUTCMinutes() === cx && Sx.getUTCSeconds() === (tx ? 59 : Jx) ? Sx.getTime() + (tx ? 1e3 : 0) : void 0
    }
    var Dh = class {
      constructor(xx) {
        this.options = xx, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var xx = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Hx = this.sequence++;
        let Ox = !1;
        return {
          deliver: function() {
            var Ox = Vr((function*(Ox) {
              const rx = xx.options.getNow();
              let Kx, hx = 0;
              for (;;) {
                var cx, Jx, tx;
                const Sx = xx.options.retry.maxAttempts - hx,
                  Dx = yield xx.runAttempt((() => Ox(Sx, xx.unloading)), hx > 0);
                if (hx += Dx.attemptsMade, "success" === Dx.kind) return {
                  kind: "success",
                  attempts: hx,
                  elapsedTimeMs: xx.options.getNow() - rx
                };
                if (Kx = Dx.failure, "terminal" === Dx.kind || xx.unloading) return {
                  kind: "terminal",
                  attempts: hx,
                  elapsedTimeMs: xx.options.getNow() - rx,
                  failure: Kx
                };
                if (hx >= xx.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: hx,
                  elapsedTimeMs: xx.options.getNow() - rx,
                  failure: Kx,
                  reason: "retries-exhausted"
                };
                if (null != Dx.retryAfterMs && Dx.retryAfterMs > xx.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: hx,
                  elapsedTimeMs: xx.options.getNow() - rx,
                  failure: Kx,
                  reason: "retry-after-too-long"
                };
                const ox = Math.min(null !== (cx = Dx.retryAfterMs) && void 0 !== cx ? cx : xx.options.retry.initialBackoffMs * Math.pow(xx.options.retry.backoffMultiplier, hx - 1), xx.options.retry.maxBackoffMs);
                if (null === (Jx = (tx = xx.options).onRetry) || void 0 === Jx || Jx.call(tx, ox, hx + 1), yield xx.waitForTurn(Hx, ox)) {
                  const Hx = xx.options.retry.maxAttempts - hx,
                    Kx = yield xx.runAttempt((() => Ox(Hx, !0)));
                  return hx += Kx.attemptsMade, {
                    kind: "success" === Kx.kind ? "success" : "terminal",
                    attempts: hx,
                    elapsedTimeMs: xx.options.getNow() - rx,
                    failure: "success" === Kx.kind ? void 0 : Kx.failure
                  }
                }
              }
            }));
            return function(xx) {
              return Ox.apply(this, arguments)
            }
          }(),
          release: () => {
            Ox || (Ox = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const xx = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Hx of xx) Hx.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Ox, rx) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Hx = () => {
                this.inProgress--, this.runNextAttempt()
              };
              xx().then((xx => {
                Hx(), Ox(xx)
              }), (xx => {
                Hx(), rx(xx)
              }))
            },
            isRedelivery: Hx
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const xx = this.options.getNow(),
            Hx = this.attemptQueue.findIndex((Hx => {
              let {
                isRedelivery: Ox
              } = Hx;
              return this.unloading || !Ox || xx >= this.nextSendAt
            }));
          if (Hx < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - xx)));
          const [Ox] = this.attemptQueue.splice(Hx, 1);
          Ox.isRedelivery && !this.unloading && (this.nextSendAt = xx + 1), Ox.run()
        }
      }
      waitForTurn(xx, Hx) {
        const Ox = Math.min(Hx * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Hx => {
          this.waiting.push({
            sequence: xx,
            readyAt: this.options.getNow() + Ox,
            resolve: Hx
          }), this.waiting.sort(((xx, Hx) => xx.readyAt === Hx.readyAt ? xx.sequence - Hx.sequence : xx.readyAt - Hx.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const xx = this.waiting[0],
          Hx = xx.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Hx = this.waiting.indexOf(xx);
          Hx >= 0 && this.waiting.splice(Hx, 1), xx.resolve(!1), this.scheduleNext()
        }), Math.max(0, Hx - this.options.getNow()))
      }
    };

    function oh(xx, Hx) {
      if (null == xx) return {};
      var Ox, rx, Kx = function(xx, Hx) {
        if (null == xx) return {};
        var Ox = {};
        for (var rx in xx)
          if ({}.hasOwnProperty.call(xx, rx)) {
            if (Hx.includes(rx)) continue;
            Ox[rx] = xx[rx]
          } return Ox
      }(xx, Hx);
      if (Object.getOwnPropertySymbols) {
        var hx = Object.getOwnPropertySymbols(xx);
        for (rx = 0; rx < hx.length; rx++) Ox = hx[rx], Hx.includes(Ox) || {}.propertyIsEnumerable.call(xx, Ox) && (Kx[Ox] = xx[Ox])
      }
      return Kx
    }

    function ih(xx) {
      const {
        size: Hx,
        concurrency: Ox
      } = xx, rx = [];
      let Kx = 0;
      const hx = () => {
        if (Kx < Ox && rx.length) {
          const {
            producer: xx,
            resolve: Hx,
            reject: Ox
          } = rx.shift();
          Kx++, xx().then((xx => {
            Kx--, hx(), Hx(xx)
          }), (xx => {
            Kx--, hx(), Ox(xx)
          }))
        }
      };
      return {
        add: xx => {
          if (rx.length + Kx >= Hx) throw new Error("Task buffer full");
          return new Promise(((Hx, Ox) => {
            rx.push({
              producer: xx,
              resolve: Hx,
              reject: Ox
            }), hx()
          }))
        }
      }
    }
    const Xh = ["headers"],
      Ih = ["keepalive", "signal"],
      jh = new Set([408, 425, 429, 500, 502, 503, 504]),
      Nh = new Set([429, 503]);
    let Ah = 0,
      fh = 0;
    var Th = class extends Error {};
    var ah = class extends kK {
      constructor(xx) {
        var Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx, Ax;
        super(), this.options = xx, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = OO, this.pendingCustomSends = 0, this.getNow = null !== (Hx = xx.getNow) && void 0 !== Hx ? Hx : Date.now, this.requestTimeoutMs = null !== (Ox = xx.requestTimeoutMs) && void 0 !== Ox ? Ox : 1e4, this.compressionEnabled = null !== (rx = xx.requestCompression) && void 0 !== rx && rx && "undefined" !== typeof CompressionStream, xx.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new Dh({
          bufferSize: null !== (Kx = xx.bufferSize) && void 0 !== Kx ? Kx : 30,
          concurrency: null !== (hx = xx.concurrency) && void 0 !== hx ? hx : 5,
          retry: {
            maxAttempts: null !== (cx = null === (Jx = xx.retry) || void 0 === Jx ? void 0 : Jx.maxAttempts) && void 0 !== cx ? cx : 3,
            initialBackoffMs: null !== (tx = null !== (Sx = null === (Dx = xx.retry) || void 0 === Dx ? void 0 : Dx.initialBackoffMs) && void 0 !== Sx ? Sx : xx.defaultRateLimitBackoffMs) && void 0 !== tx ? tx : 1e3,
            maxBackoffMs: null !== (ox = null === (ix = xx.retry) || void 0 === ix ? void 0 : ix.maxBackoffMs) && void 0 !== ox ? ox : 3e4,
            backoffMultiplier: null !== (Xx = null === (Ix = xx.retry) || void 0 === Ix ? void 0 : Ix.backoffMultiplier) && void 0 !== Xx ? Xx : 2
          },
          getNow: this.getNow,
          getRandom: null !== (jx = xx.getRandom) && void 0 !== jx ? jx : Math.random,
          onRetry: (xx, Hx) => {
            this.logDebug(`Retrying failed request after ${xx}ms. Attempt ${Hx}.`)
          }
        }), this.customPromiseBuffer = ih({
          size: null !== (Nx = xx.bufferSize) && void 0 !== Nx ? Nx : 30,
          concurrency: null !== (Ax = xx.concurrency) && void 0 !== Ax ? Ax : 5
        }), this.defaultPromiseBuffer = {
          add: xx => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(xx);
            const Hx = this.deliveryQueue.reserve();
            if (!Hx) throw new Error("Task buffer full");
            return this.runBufferedTask(Hx, xx)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (xx => {
          xx.persisted && this.deliveryQueue.resume()
        })))
      }
      send(xx) {
        var Hx = this;
        return Vr((function*() {
          const Ox = Hx.promiseBuffer;
          if (Ox !== Hx.defaultPromiseBuffer || Ox.add !== Hx.defaultBufferAdd) {
            Hx.pendingCustomSends++;
            try {
              yield Ox.add((() => Hx.deliver(xx)))
            } catch (rx) {
              Hx.logError("Permanent delivery failure", {
                error: rx,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Hx.pendingCustomSends--
            }
          } else yield Hx.deliver(xx)
        }))()
      }
      runBufferedTask(xx, Hx) {
        return Vr((function*() {
          let Ox;
          try {
            return yield xx.deliver(Vr((function*() {
              return Ox = yield Hx(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Ox
          } finally {
            xx.release()
          }
        }))()
      }
      deliver(xx) {
        var Hx = this;
        return Vr((function*() {
          const Ox = Hx.deliveryQueue.reserve();
          if (Ox) try {
            const rx = yield Hx.prepareRequest(xx), Kx = yield Ox.deliver(((xx, Ox) => Hx.performAttempt(rx, xx, Ox)));
            "terminal" === Kx.kind && Hx.logError("retries-exhausted" === Kx.reason ? "Delivery retries exhausted" : "Permanent delivery failure", DH(DH({}, Kx.failure), {}, {
              reason: Kx.reason,
              attempts: Kx.attempts,
              elapsedTimeMs: Kx.elapsedTimeMs
            }))
          } catch (rx) {
            Hx.logError("Permanent delivery failure", {
              error: rx,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Ox.release()
          } else Hx.logError("Permanent delivery failure", {
            error: "Reliable delivery queue is full",
            attempts: 0,
            elapsedTimeMs: 0
          })
        }))()
      }
      getIgnoreUrls() {
        var xx;
        return [this.options.url].concat(null !== (xx = this.config.ignoreUrls) && void 0 !== xx ? xx : [])
      }
      isBatched() {
        return !0
      }
      prepareRequest(xx) {
        var Hx = this;
        return Vr((function*() {
          var Ox, rx;
          const Kx = Hh(xx),
            hx = null === (Ox = Kx.meta.session) || void 0 === Ox ? void 0 : Ox.id,
            cx = JSON.stringify(Kx),
            Jx = null !== (rx = Hx.options.requestOptions) && void 0 !== rx ? rx : {},
            {
              headers: tx = {}
            } = Jx,
            Sx = oh(Jx, Xh),
            {
              keepalive: Dx,
              signal: ox
            } = Sx,
            ix = oh(Sx, Ih),
            Xx = {};
          for (const [xx, Hx] of Object.entries(tx)) Xx[xx] = "function" === typeof Hx ? yield Hx(): Hx;
          let Ix = cx,
            jx = function(xx) {
              return "undefined" === typeof TextEncoder ? xx.length : (new TextEncoder).encode(xx).byteLength
            }(cx);
          const Nx = {};
          return Hx.compressionEnabled && (Ix = yield Hx.compress(cx), jx = Ix.size, Nx["Content-Encoding"] = "gzip"), {
            bodySize: jx,
            sessionId: hx,
            requestInit: DH({
              method: "POST",
              headers: DH(DH(DH(DH(DH({
                "Content-Type": "application/json"
              }, Nx), Xx), Hx.options.apiKey ? {
                "x-api-key": Hx.options.apiKey
              } : {}), hx ? {
                "x-faro-session-id": hx
              } : {}), {}, {
                "Idempotency-Key": AH(20)
              }),
              body: Ix
            }, ix)
          }
        }))()
      }
      performAttempt(xx, Hx, Ox) {
        var rx = this;
        return Vr((function*() {
          var Kx;
          const hx = null === (Kx = rx.options.requestOptions) || void 0 === Kx ? void 0 : Kx.signal;
          if (null === hx || void 0 === hx ? void 0 : hx.aborted) return {
            kind: "terminal",
            failure: {
              error: hx.reason
            },
            attemptsMade: 0
          };
          let cx = 0;
          try {
            var Jx;
            const Kx = yield rx.fetchWithKeepaliveFallback(xx.requestInit, xx.bodySize, !!Ox || (null === (Jx = rx.options.requestOptions) || void 0 === Jx ? void 0 : Jx.keepalive), Hx, (() => cx++));
            if (rx.handleResponse(Kx, xx.sessionId), Kx.status >= 200 && Kx.status < 300) return {
              kind: "success",
              attemptsMade: cx
            };
            const hx = {
              status: Kx.status
            };
            return !jh.has(Kx.status) || Ox ? {
              kind: "terminal",
              failure: hx,
              attemptsMade: cx
            } : {
              kind: "retry",
              failure: hx,
              attemptsMade: cx,
              retryAfterMs: Nh.has(Kx.status) ? rx.getRetryAfterDelayMs(Kx) : void 0
            }
          } catch (tx) {
            const xx = {
              error: tx
            };
            return (null === hx || void 0 === hx ? void 0 : hx.aborted) || !rx.isFetchNetworkError(tx) || Ox ? {
              kind: "terminal",
              failure: xx,
              attemptsMade: cx
            } : {
              kind: "retry",
              failure: xx,
              attemptsMade: cx
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(xx, Hx, Ox, rx, Kx) {
        var hx = this;
        return Vr((function*() {
          const cx = hx.getNow(),
            Jx = hx.reserveKeepalive(Hx, Ox);
          try {
            return yield hx.fetchWithTimeout(DH(DH({}, xx), {}, {
              keepalive: Jx.keepalive
            }), hx.requestTimeoutMs, Kx)
          } catch (Sx) {
            var tx;
            if (Jx.keepalive && rx > 1 && hx.isFetchNetworkError(Sx) && !(Sx instanceof Th) && !(null === (tx = hx.options.requestOptions) || void 0 === tx || null === (tx = tx.signal) || void 0 === tx ? void 0 : tx.aborted)) {
              hx.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Hx = hx.requestTimeoutMs - (hx.getNow() - cx);
              return hx.fetchWithTimeout(DH(DH({}, xx), {}, {
                keepalive: !1
              }), Hx, Kx)
            }
            throw Sx
          } finally {
            Jx.release()
          }
        }))()
      }
      fetchWithTimeout(xx, Hx, Ox) {
        var rx = this;
        return Vr((function*() {
          var Kx;
          const hx = null === (Kx = rx.options.requestOptions) || void 0 === Kx ? void 0 : Kx.signal;
          if (rx.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Ox(), fetch(rx.options.url, DH(DH({}, xx), {}, {
            signal: hx
          }));
          if (Hx <= 0) throw new Th("Request timed out");
          const cx = new AbortController,
            Jx = () => cx.abort(null === hx || void 0 === hx ? void 0 : hx.reason);
          null === hx || void 0 === hx || hx.addEventListener("abort", Jx, {
            once: !0
          });
          let tx = !1;
          const Sx = setTimeout((() => {
            tx = !0, cx.abort()
          }), Hx);
          try {
            return Ox(), yield fetch(rx.options.url, DH(DH({}, xx), {}, {
              signal: cx.signal
            }))
          } catch (Dx) {
            if (tx && !(null === hx || void 0 === hx ? void 0 : hx.aborted)) throw new Th("Request timed out");
            throw Dx
          } finally {
            clearTimeout(Sx), null === hx || void 0 === hx || hx.removeEventListener("abort", Jx)
          }
        }))()
      }
      getRetryAfterDelayMs(xx) {
        const Hx = xx.headers.get("Retry-After");
        if (!Hx) return;
        if (/^\d+$/.test(Hx)) {
          const xx = 1e3 * Number(Hx);
          return Number.isFinite(xx) ? xx : Number.POSITIVE_INFINITY
        }
        const Ox = this.getNow(),
          rx = function(xx, Hx) {
            const Ox = rh.exec(xx);
            if (Ox) {
              const [, xx, Hx, rx, Kx, hx, cx, Jx] = Ox;
              return Sh({
                weekday: ch.indexOf(xx),
                day: Number(Hx),
                month: th.indexOf(rx),
                year: Number(Kx),
                hour: Number(hx),
                minute: Number(cx),
                second: Number(Jx)
              })
            }
            const rx = Kh.exec(xx);
            if (rx) {
              const [, xx, Ox, cx, Jx, tx, Sx, Dx] = rx, ox = new Date(Hx);
              if (Number.isNaN(ox.getTime())) return;
              const ix = ox.getUTCFullYear();
              let Xx = 100 * Math.floor(ix / 100) + Number(Jx);
              Xx < ix && (Xx += 100);
              const Ix = th.indexOf(cx),
                jx = {
                  month: Ix,
                  day: Number(Ox),
                  hour: Number(tx),
                  minute: Number(Sx),
                  second: Number(Dx),
                  millisecond: 0
                },
                Nx = {
                  month: ox.getUTCMonth(),
                  day: ox.getUTCDate(),
                  hour: ox.getUTCHours(),
                  minute: ox.getUTCMinutes(),
                  second: ox.getUTCSeconds(),
                  millisecond: ox.getUTCMilliseconds()
                };
              return (Xx > ix + 50 || Xx === ix + 50 && (hx = Nx, ((Kx = jx).month - hx.month || Kx.day - hx.day || Kx.hour - hx.hour || Kx.minute - hx.minute || Kx.second - hx.second || Kx.millisecond - hx.millisecond) > 0)) && (Xx -= 100), Sh({
                weekday: Jh.indexOf(xx),
                day: Number(Ox),
                month: Ix,
                year: Xx,
                hour: Number(tx),
                minute: Number(Sx),
                second: Number(Dx)
              })
            }
            var Kx, hx;
            const cx = hh.exec(xx);
            if (!cx) return;
            const [, Jx, tx, Sx, Dx, ox, ix, Xx, Ix] = cx;
            return Sh({
              weekday: ch.indexOf(Jx),
              day: Number(null !== Sx && void 0 !== Sx ? Sx : Dx),
              month: th.indexOf(tx),
              year: Number(Ix),
              hour: Number(ox),
              minute: Number(ix),
              second: Number(Xx)
            })
          }(Hx, Ox);
        return null == rx ? void 0 : Math.max(0, rx - Ox)
      }
      reserveKeepalive(xx, Hx) {
        if (!1 === Hx || xx > 6e4 || Ah + xx > 6e4 || fh >= 9) return {
          keepalive: !1,
          release: LH
        };
        Ah += xx, fh++;
        let Ox = !1;
        return {
          keepalive: !0,
          release: () => {
            Ox || (Ox = !0, Ah -= xx, fh--)
          }
        }
      }
      handleResponse(xx, Hx) {
        202 === xx.status && "invalid" === xx.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Hx), xx.text().catch(LH)
      }
      isFetchNetworkError(xx) {
        return xx instanceof TypeError || xx instanceof Th || xx instanceof DOMException && "AbortError" === xx.name
      }
      compress(xx) {
        return Vr((function*() {
          const Hx = [],
            Ox = new ReadableStream({
              start(Hx) {
                Hx.enqueue((new TextEncoder).encode(xx)), Hx.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: xx,
              value: rx
            } = yield Ox.read();
            if (xx) return new Blob(Hx);
            Hx.push(rx)
          }
        }))()
      }
      extendFaroSession(xx, Hx, Ox) {
        var rx, Kx;
        const hx = xx.sessionTracking;
        if (!(null === hx || void 0 === hx ? void 0 : hx.enabled)) return void Hx("Session expired.");
        const {
          fetchUserSession: cx,
          storeUserSession: Jx
        } = qH(hx), tx = null === (rx = this.metas.value.session) || void 0 === rx ? void 0 : rx.id, Sx = null === (Kx = cx()) || void 0 === Kx ? void 0 : Kx.sessionId;
        Ox && Ox === tx && Ox === Sx ? (bH({
          fetchUserSession: cx,
          storeUserSession: Jx
        })({
          forceSessionExtend: !0
        }), Hx("Session expired; created new session.")) : Hx("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const Ph = () => {
      const xx = window.k6;
      return {
        k6: DH({
          isK6Browser: !0
        }, (null === xx || void 0 === xx ? void 0 : xx.testRunId) && {
          testRunId: null === xx || void 0 === xx ? void 0 : xx.testRunId
        })
      }
    };
    let zh, Wh;

    function Yh() {
      let {
        generatePageId: xx,
        initialPageMeta: Hx
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Ox = location.href;
        return Gx(xx) && zh !== Ox && (zh = Ox, Wh = xx(location)), {
          page: DH(DH({
            url: Ox
          }, Wh ? {
            id: Wh
          } : {}), Hx)
        }
      }
    }

    function Fh() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vH,
        Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Ox = wH;
      return Hx > 0 && (Ox.error = Hx >= 1 ? function() {
        for (var Hx = arguments.length, rx = new Array(Hx), Kx = 0; Kx < Hx; Kx++) rx[Kx] = arguments[Kx];
        xx.error(`${Ox.prefix}\n`, ...rx)
      } : LH, Ox.warn = Hx >= 2 ? function() {
        for (var Hx = arguments.length, rx = new Array(Hx), Kx = 0; Kx < Hx; Kx++) rx[Kx] = arguments[Kx];
        xx.warn(`${Ox.prefix}\n`, ...rx)
      } : LH, Ox.info = Hx >= 3 ? function() {
        for (var Hx = arguments.length, rx = new Array(Hx), Kx = 0; Kx < Hx; Kx++) rx[Kx] = arguments[Kx];
        xx.info(`${Ox.prefix}\n`, ...rx)
      } : LH, Ox.debug = Hx >= 4 ? function() {
        for (var Hx = arguments.length, rx = new Array(Hx), Kx = 0; Kx < Hx; Kx++) rx[Kx] = arguments[Kx];
        xx.debug(`${Ox.prefix}\n`, ...rx)
      } : LH), Ox
    }
    const uh = "faro",
      dh = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      Gh = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function bh(xx) {
      var Hx, Ox, Kx, hx, cx, Jx;
      const tx = [],
        Dx = Fh(xx.unpatchedConsole, xx.internalLoggerLevel);
      xx.transports ? ((xx.url || xx.apiKey) && Dx.error('if "transports" is defined, "url" and "apiKey" should not be defined'), tx.push(...xx.transports)) : xx.url ? tx.push(new ah({
        url: xx.url,
        apiKey: xx.apiKey,
        requestCompression: xx.requestCompression
      })) : Dx.error('either "url" or "transports" must be defined');
      const {
        dedupe: ox = !0,
        eventDomain: ix = rx,
        globalObjectKey: Xx = uh,
        instrumentations: Ix = UK(),
        internalLoggerLevel: jx = BH,
        isolate: Nx = !1,
        logArgsSerializer: Ax = MO,
        metas: fx = Qh(xx),
        paused: Tx = !1,
        preventGlobalExposure: ax = !1,
        unpatchedConsole: Px = vH,
        url: zx,
        experimental: Wx
      } = xx, Yx = oh(xx, Gh), Fx = null !== (Hx = null === Wx || void 0 === Wx ? void 0 : Wx.trackNavigation) && void 0 !== Hx && Hx, ux = {
        dataAttributeName: kr(null !== (Ox = null === (Kx = xx.userActionsInstrumentation) || void 0 === Kx ? void 0 : Kx.dataAttributeName) && void 0 !== Ox ? Ox : Zr),
        excludeItem: null === (hx = xx.userActionsInstrumentation) || void 0 === hx ? void 0 : hx.excludeItem,
        initialActivityTimeout: yr(null === (cx = xx.userActionsInstrumentation) || void 0 === cx ? void 0 : cx.initialActivityTimeout, 100, (xx => Dx.warn(xx)))
      };
      return DH(DH({}, Yx), {}, {
        batching: DH(DH({}, dh), xx.batching),
        dedupe: ox,
        globalObjectKey: Xx,
        instrumentations: Mh(Ix, xx),
        internalLoggerLevel: jx,
        isolate: Nx,
        logArgsSerializer: Ax,
        metas: fx,
        parseStacktrace: jO,
        paused: Tx,
        preventGlobalExposure: ax,
        transports: tx,
        unpatchedConsole: Px,
        eventDomain: ix,
        ignoreUrls: [...null !== (Jx = xx.ignoreUrls) && void 0 !== Jx ? Jx : [], ...zx ? [zx] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: DH(DH(DH({}, Sx), xx.sessionTracking), mh({
          trackGeolocation: xx.trackGeolocation,
          sessionTracking: xx.sessionTracking
        })),
        userActionsInstrumentation: ux,
        experimental: {
          trackNavigation: Fx
        }
      })
    }

    function Mh(xx, Hx) {
      let {
        experimental: Ox
      } = Hx;
      var rx;
      const Kx = null !== (rx = null === Ox || void 0 === Ox ? void 0 : Ox.trackNavigation) && void 0 !== rx && rx;
      return xx.filter((xx => !("@grafana/faro-web-sdk:instrumentation-navigation" === xx.name && !Kx)))
    }

    function Qh(xx) {
      var Hx, Ox, rx;
      const {
        page: Kx,
        generatePageId: hx
      } = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.pageTracking) && void 0 !== Hx ? Hx : {}, cx = [BK, ZK, Yh({
        generatePageId: hx,
        initialPageMeta: Kx
      }), ...null !== (Ox = xx.metas) && void 0 !== Ox ? Ox : [], CK];
      return dx(null === (rx = window) || void 0 === rx ? void 0 : rx.k6) ? [...cx, Ph] : cx
    }

    function mh(xx) {
      let {
        trackGeolocation: Hx,
        sessionTracking: Ox
      } = xx;
      var rx;
      const Kx = {};
      return Fx(Hx) && (Kx.geoLocationTrackingEnabled = Hx), Bx(Kx) ? {} : {
        session: DH(DH({}, null !== (rx = null === Ox || void 0 === Ox ? void 0 : Ox.session) && void 0 !== rx ? rx : {}), {}, {
          overrides: Kx
        })
      }
    }
    const sh = new WeakSet;

    function nh(xx) {
      return sh.add(xx), xx
    }

    function lh(xx, Hx) {
      if (xx.capture) return nh(xx.capture(Hx));
      const Ox = nh(xx.value);
      return null === Hx || void 0 === Hx || Hx(), Ox
    }

    function eh(xx) {
      const Hx = `__faroBundleId_${xx}`,
        Ox = null === Dx || void 0 === Dx ? void 0 : Dx[Hx];
      if ("string" === typeof Ox && "" !== Ox) return Ox;
      const rx = "undefined" !== typeof window ? window[Hx] : void 0;
      return "string" === typeof rx && "" !== rx ? rx : void 0
    }

    function ph(xx) {
      var Hx, Ox;
      const rx = xx.config.app.name,
        Kx = rx ? function(xx) {
          return null === Dx || void 0 === Dx ? void 0 : Dx[`__faroGitHash_${xx}`]
        }(rx) : void 0,
        hx = {
          sdk: {
            version: OO,
            name: "faro"
          },
          app: yH({
            bundleId: rx && eh(rx)
          }, void 0 !== Kx ? {
            gitHash: Kx
          } : {})
        },
        cx = null === (Hx = xx.config.sessionTracking) || void 0 === Hx ? void 0 : Hx.session;
      cx && xx.api.setSession(cx), xx.config.app && (hx.app = yH(yH({}, xx.config.app), hx.app)), xx.config.user && (hx.user = xx.config.user), xx.config.view && (hx.view = xx.config.view), xx.metas.add(hx, ...null !== (Ox = xx.config.metas) && void 0 !== Ox ? Ox : [])
    }
    var Eh = class {
      constructor(xx, Hx) {
        var Ox, rx;
        this.signalBuffer = [], this.itemLimit = null !== (Ox = null === Hx || void 0 === Hx ? void 0 : Hx.itemLimit) && void 0 !== Ox ? Ox : 50, this.sendTimeout = null !== (rx = null === Hx || void 0 === Hx ? void 0 : Hx.sendTimeout) && void 0 !== rx ? rx : 250, this.paused = (null === Hx || void 0 === Hx ? void 0 : Hx.paused) || !1, this.sendFn = xx, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && this.flush()
        }))
      }
      addItem(xx) {
        this.paused || (this.signalBuffer.push(xx), this.signalBuffer.length >= this.itemLimit && this.flush())
      }
      start() {
        this.paused = !1, this.sendTimeout > 0 && (this.flushInterval = setInterval((() => this.flush()), this.sendTimeout))
      }
      pause() {
        this.paused = !0, clearInterval(this.flushInterval)
      }
      groupItems(xx) {
        const Hx = new Map;
        return xx.forEach((xx => {
          const Ox = JSON.stringify(xx.meta);
          let rx = Hx.get(Ox);
          rx = void 0 === rx ? [xx] : [...rx, xx], Hx.set(Ox, rx)
        })), Array.from(Hx.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const xx = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(xx).forEach(this.sendFn)
        } catch (Hx) {
          throw this.signalBuffer = [...xx, ...this.signalBuffer], this.trimBufferToLimit(), Hx
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function Rh(xx, Hx, Ox, rx) {
      var Kx;
      Hx.debug("Initializing transports");
      const hx = [];
      let cx = [];
      const Jx = xx => {
        let Hx = xx;
        for (const rx of cx) {
          const xx = Hx.map(rx).filter(Boolean);
          if (0 === xx.length) return [];
          Hx = Uh(xx, Ox)
        }
        return Hx
      };
      let tx;
      (null === (Kx = Ox.batching) || void 0 === Kx ? void 0 : Kx.enabled) && (tx = new Eh((xx => {
        const Ox = Jx(xx);
        if (0 !== Ox.length)
          for (const rx of hx) Hx.debug(`Transporting item using ${rx.name}\n`, Ox), rx.isBatched() && rx.send(Ox)
      }), {
        sendTimeout: Ox.batching.sendTimeout,
        itemLimit: Ox.batching.itemLimit,
        paused: Ox.paused
      }));
      return {
        add: function() {
          Hx.debug("Adding transports");
          for (var Kx = arguments.length, cx = new Array(Kx), Jx = 0; Jx < Kx; Jx++) cx[Jx] = arguments[Jx];
          cx.forEach((Kx => {
            Hx.debug(`Adding "${Kx.name}" transport`), hx.some((xx => xx === Kx)) ? Hx.warn(`Transport ${Kx.name} is already added`) : (Kx.unpatchedConsole = xx, Kx.internalLogger = Hx, Kx.config = Ox, Kx.metas = rx, hx.push(Kx))
          }))
        },
        addBeforeSendHooks: function() {
          Hx.debug("Adding beforeSendHooks\n", cx);
          for (var xx = arguments.length, Ox = new Array(xx), rx = 0; rx < xx; rx++) Ox[rx] = arguments[rx];
          Ox.forEach((xx => {
            xx && cx.push(xx)
          }))
        },
        getBeforeSendHooks: () => [...cx],
        execute: xx => {
          var Kx;
          if (!Ox.paused && RH(rx).shouldCapture()) {
            if (ox = xx.meta, !sh.has(ox)) {
              var cx, Sx, Dx;
              const Hx = null === (cx = rx.value.session) || void 0 === cx ? void 0 : cx.id,
                Kx = lh(rx);
              if (Ox.paused) return;
              const hx = yH({}, xx.meta);
              (null === (Sx = hx.session) || void 0 === Sx ? void 0 : Sx.id) === Hx && (null === (Dx = Kx.session) || void 0 === Dx ? void 0 : Dx.id) !== Hx && (void 0 === Kx.session ? delete hx.session : hx.session = Kx.session), xx = yH(yH({}, xx), {}, {
                meta: nh(hx)
              })
            }
            var ox;
            (null === (Kx = Ox.batching) || void 0 === Kx ? void 0 : Kx.enabled) && (null === tx || void 0 === tx || tx.addItem(xx)), (xx => {
              var rx;
              if ((null === (rx = Ox.batching) || void 0 === rx ? void 0 : rx.enabled) && hx.every((xx => xx.isBatched()))) return;
              const [Kx] = Jx([xx]);
              if (void 0 !== Kx)
                for (const Jx of hx) {
                  var cx;
                  Hx.debug(`Transporting item using ${Jx.name}\n`, Kx), Jx.isBatched() ? (null === (cx = Ox.batching) || void 0 === cx ? void 0 : cx.enabled) || Jx.send([Kx]) : Jx.send(Kx)
                }
            })(xx)
          }
        },
        isPaused: () => Ox.paused,
        pause: () => {
          Hx.debug("Pausing transports"), null === tx || void 0 === tx || tx.pause(), Ox.paused = !0
        },
        remove: function() {
          Hx.debug("Removing transports");
          for (var xx = arguments.length, Ox = new Array(xx), rx = 0; rx < xx; rx++) Ox[rx] = arguments[rx];
          Ox.forEach((xx => {
            Hx.debug(`Removing "${xx.name}" transport`);
            const Ox = hx.indexOf(xx); - 1 !== Ox ? hx.splice(Ox, 1) : Hx.warn(`Transport "${xx.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var xx = arguments.length, Ox = new Array(xx), rx = 0; rx < xx; rx++) Ox[rx] = arguments[rx];
          Hx.debug("Removing beforeSendHooks"), cx = cx.filter((xx => !Ox.includes(xx)))
        },
        get transports() {
          return [...hx]
        },
        unpause: () => {
          Hx.debug("Unpausing transports"), null === tx || void 0 === tx || tx.start(), Ox.paused = !1
        }
      }
    }

    function Uh(xx, Hx) {
      if (Hx.preserveOriginalError)
        for (const Ox of xx) "exception" === Ox.type && delete Ox.payload.originalError;
      return xx
    }
    let qh = vH;

    function Lh(xx) {
      var Hx;
      return qh = null !== (Hx = xx.unpatchedConsole) && void 0 !== Hx ? Hx : qh, qh
    }
    let Vh, wh = wH;

    function Bh(xx, Hx) {
      return wh = Fh(xx, Hx.internalLoggerLevel), wh
    }

    function Zh(xx) {
      let {
        internalLogger: Hx,
        config: Ox,
        metas: rx,
        transports: Kx,
        tracesApi: hx,
        userActionsApi: cx
      } = xx;
      var Jx;
      Hx.debug("Initializing exceptions API");
      let tx = null;
      Vh = null !== (Jx = Ox.parseStacktrace) && void 0 !== Jx ? Jx : Vh;
      const Sx = xx => {
          Hx.debug("Changing stacktrace parser"), Vh = null !== xx && void 0 !== xx ? xx : Vh
        },
        {
          ignoreErrors: Dx = [],
          preserveOriginalError: ox
        } = Ox;
      return Sx(Ox.parseStacktrace), {
        changeStacktraceParser: Sx,
        getStacktraceParser: () => Vh,
        pushError: function(xx) {
          let {
            skipDedupe: Jx,
            stackFrames: Sx,
            type: ix,
            context: Xx,
            spanContext: Ix,
            timestampOverwriteMs: jx,
            originalError: Nx,
            fingerprint: Ax,
            fatal: fx
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(xx, Hx) {
              const {
                message: Ox,
                name: rx,
                stack: Kx
              } = Hx;
              return hx = xx, cx = Ox + " " + rx + " " + Kx, hx.some((xx => zx(xx) ? cx.includes(xx) : !!cx.match(xx)));
              var hx, cx
            }(Dx, null !== Nx && void 0 !== Nx ? Nx : xx)) try {
            var Tx, ax;
            if (!RH(rx).shouldCapture()) return;
            const Dx = lH(yH(yH({}, function(xx) {
                let Hx = xx.cause;
                ex(Hx) ? Hx = xx.cause.toString() : null !== Hx && (dx(xx.cause) || bx(xx.cause)) ? Hx = nH(xx.cause) : null != Hx && (Hx = xx.cause.toString());
                return null == Hx ? {} : {
                  cause: Hx
                }
              }(null !== Nx && void 0 !== Nx ? Nx : xx)), null !== Xx && void 0 !== Xx ? Xx : {})),
              zx = yH(yH(yH(yH({
                type: ix || xx.name || "Error",
                value: xx.message,
                timestamp: jx ? jH(jx) : IH(),
                trace: Ix ? {
                  trace_id: Ix.traceId,
                  span_id: Ix.spanId
                } : hx.getTraceContext()
              }, Bx(Dx) ? {} : {
                context: Dx
              }), ox ? {
                originalError: Nx
              } : {}), Ax ? {
                fingerprint: Ax
              } : {}), void 0 !== fx ? {
                fatal: fx
              } : {});
            Sx = null !== (Tx = Sx) && void 0 !== Tx ? Tx : xx.stack ? null === Vh || void 0 === Vh ? void 0 : Vh(xx).frames : void 0, (null === Sx || void 0 === Sx ? void 0 : Sx.length) && (zx.stacktrace = {
              frames: Sx
            });
            const Wx = {
              type: zx.type,
              value: zx.value,
              stacktrace: zx.stacktrace,
              context: zx.context,
              fingerprint: zx.fingerprint,
              fatal: null !== (ax = zx.fatal) && void 0 !== ax && ax
            };
            if (!Jx && Ox.dedupe && !Px(tx) && fH(Wx, tx)) return void Hx.debug("Skipping error push because it is the same as the last one\n", zx);
            const Yx = tx,
              Fx = lh(rx);
            if (tx !== Yx && !Jx && Ox.dedupe && fH(Wx, tx)) return;
            tx = Wx;
            const ux = {
              meta: Fx,
              payload: zx,
              type: "exception"
            };
            Hx.debug("Pushing exception\n", ux), zK(cx.getActiveUserAction(), ux) || Kx.execute(ux)
          } catch (Wx) {
            Hx.error("Error pushing event", Wx)
          }
        }
      }
    }

    function gh(xx, Hx, Ox, rx, Kx) {
      Hx.debug("Initializing API");
      let hx = null;
      const cx = function(xx) {
          let {
            transports: Hx,
            internalLogger: Ox,
            config: rx,
            pushEvent: Kx
          } = xx;
          var hx;
          const cx = null === (hx = rx.userActionsInstrumentation) || void 0 === hx ? void 0 : hx.excludeItem;
          let Jx;
          const tx = () => Jx;
          return {
            startUserAction: (xx, rx, hx) => {
              if (void 0 === tx()) {
                const Ox = new aK({
                  name: xx,
                  transports: Hx,
                  attributes: rx,
                  trigger: (null === hx || void 0 === hx ? void 0 : hx.triggerName) || "faroApiCall",
                  importance: (null === hx || void 0 === hx ? void 0 : hx.importance) || fK.Normal,
                  trackUserActionsExcludeItem: cx,
                  pushEvent: Kx
                });
                return Ox.filter((xx => [3, 2].includes(xx))).first().subscribe((() => {
                  Jx = void 0
                })), PK.notify({
                  type: AK,
                  userAction: Ox,
                  initialActivityTimeout: null === hx || void 0 === hx ? void 0 : hx.initialActivityTimeout
                }), Jx = Ox, Jx
              }
              Ox.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: tx
          }
        }({
          transports: Kx,
          config: Ox,
          internalLogger: Hx,
          pushEvent: (xx, Ox, rx, Kx) => {
            hx ? hx(xx, Ox, rx, Kx) : Hx.warn("pushEventImpl is not initialized. Event dropped:", {
              name: xx,
              attributes: Ox,
              domain: rx,
              options: Kx
            })
          }
        }),
        Jx = function(xx, Hx, Ox, rx, Kx) {
          let hx;
          return Hx.debug("Initializing traces API"), {
            getOTEL: () => hx,
            getTraceContext: () => {
              const xx = null === hx || void 0 === hx ? void 0 : hx.trace.getSpanContext(hx.context.active());
              return xx ? {
                trace_id: xx.traceId,
                span_id: xx.spanId
              } : void 0
            },
            initOTEL: (xx, Ox) => {
              Hx.debug("Initializing OpenTelemetry"), hx = {
                trace: xx,
                context: Ox
              }
            },
            isOTELInitialized: () => !!hx,
            pushTraces: xx => {
              try {
                if (!RH(rx).shouldCapture()) return;
                const Ox = {
                  type: "trace",
                  payload: xx,
                  meta: lh(rx)
                };
                Hx.debug("Pushing trace\n", Ox), Kx.execute(Ox)
              } catch (Ox) {
                Hx.error("Error pushing trace\n", Ox)
              }
            }
          }
        }(0, Hx, 0, rx, Kx),
        tx = {
          unpatchedConsole: xx,
          internalLogger: Hx,
          userActionsApi: cx,
          config: Ox,
          metas: rx,
          transports: Kx,
          tracesApi: Jx
        },
        Sx = function(xx) {
          let {
            internalLogger: Hx,
            config: Ox,
            metas: rx,
            transports: Kx,
            tracesApi: hx,
            userActionsApi: cx
          } = xx, Jx = null;
          return {
            pushEvent: function(xx, tx, Sx) {
              let {
                skipDedupe: Dx,
                spanContext: ox,
                timestampOverwriteMs: ix,
                customPayloadTransformer: Xx = xx => xx
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!RH(rx).shouldCapture()) return;
                const Ix = lH(tx),
                  jx = Xx({
                    name: xx,
                    domain: null !== Sx && void 0 !== Sx ? Sx : Ox.eventDomain,
                    attributes: Bx(Ix) ? void 0 : Ix,
                    timestamp: ix ? jH(ix) : IH(),
                    trace: ox ? {
                      trace_id: ox.traceId,
                      span_id: ox.spanId
                    } : hx.getTraceContext()
                  }),
                  Nx = {
                    name: jx.name,
                    attributes: jx.attributes,
                    domain: jx.domain
                  };
                if (!Dx && Ox.dedupe && !Px(Jx) && fH(Nx, Jx)) return void Hx.debug("Skipping event push because it is the same as the last one\n", jx);
                const Ax = Jx,
                  fx = lh(rx);
                if (Jx !== Ax && !Dx && Ox.dedupe && fH(Nx, Jx)) return;
                Jx = Nx;
                const Tx = {
                  meta: fx,
                  payload: jx,
                  type: "event"
                };
                Hx.debug("Pushing event\n", Tx), zK(cx.getActiveUserAction(), Tx) || Kx.execute(Tx)
              } catch (Ix) {
                Hx.error("Error pushing event", Ix)
              }
            }
          }
        }(tx);
      return hx = Sx.pushEvent, yH(yH(yH(yH(yH(yH(yH({}, Jx), Zh(tx)), function(xx) {
        let Hx, Ox, rx, Kx, {
          internalLogger: hx,
          metas: cx
        } = xx;
        hx.debug("Initializing meta API");
        const Jx = xx => {
            Ox && cx.remove(Ox), Ox = {
              user: xx
            }, cx.add(Ox)
          },
          tx = (xx, Ox) => {
            var rx;
            const Kx = null === Ox || void 0 === Ox ? void 0 : Ox.overrides,
              hx = Kx ? {
                overrides: yH(yH({}, null === Hx || void 0 === Hx || null === (rx = Hx.session) || void 0 === rx ? void 0 : rx.overrides), Kx)
              } : {};
            Hx && cx.remove(Hx), Hx = {
              session: yH(yH({}, Bx(xx) ? void 0 : xx), hx)
            }, cx.add(Hx)
          },
          Sx = (xx, Hx) => {
            RH(cx).notifySessionUpdate({
              type: "replace",
              session: xx,
              overrides: null === Hx || void 0 === Hx ? void 0 : Hx.overrides
            }), tx(xx, Hx)
          },
          Dx = () => cx.value.session,
          ox = () => cx.value.page;
        return {
          setUser: Jx,
          resetUser: Jx,
          setSession: Sx,
          resetSession: Sx,
          getSession: Dx,
          setView: (xx, Hx) => {
            var Ox;
            if ((null === Hx || void 0 === Hx ? void 0 : Hx.overrides) && (RH(cx).notifySessionUpdate({
                type: "overrides",
                overrides: Hx.overrides
              }), tx(Dx(), {
                overrides: Hx.overrides
              })), (null === rx || void 0 === rx || null === (Ox = rx.view) || void 0 === Ox ? void 0 : Ox.name) === (null === xx || void 0 === xx ? void 0 : xx.name)) return;
            const Kx = rx;
            rx = {
              view: xx
            }, cx.add(rx), Kx && cx.remove(Kx)
          },
          getView: () => cx.value.view,
          setPage: xx => {
            var Hx;
            const Ox = zx(xx) ? yH(yH({}, null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.page) && void 0 !== Hx ? Hx : ox()), {}, {
              id: xx
            }) : xx;
            Kx && cx.remove(Kx), Kx = {
              page: Ox
            }, cx.add(Kx)
          },
          getPage: ox
        }
      }(tx)), function(xx) {
        let {
          internalLogger: Hx,
          config: Ox,
          metas: rx,
          transports: Kx,
          tracesApi: hx,
          userActionsApi: cx
        } = xx;
        var Jx;
        Hx.debug("Initializing logs API");
        let tx = null;
        const Sx = null !== (Jx = Ox.logArgsSerializer) && void 0 !== Jx ? Jx : MO;
        return {
          pushLog: function(xx) {
            let {
              context: Jx,
              level: Dx,
              skipDedupe: ox,
              spanContext: ix,
              timestampOverwriteMs: Xx
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!RH(rx).shouldCapture()) return;
              const Ix = lH(Jx),
                jx = {
                  message: Sx(xx),
                  level: null !== Dx && void 0 !== Dx ? Dx : "log",
                  context: Bx(Ix) ? void 0 : Ix,
                  timestamp: Xx ? jH(Xx) : IH(),
                  trace: ix ? {
                    trace_id: ix.traceId,
                    span_id: ix.spanId
                  } : hx.getTraceContext()
                },
                Nx = {
                  message: jx.message,
                  level: jx.level,
                  context: jx.context
                };
              if (!ox && Ox.dedupe && !Px(tx) && fH(Nx, tx)) return void Hx.debug("Skipping log push because it is the same as the last one\n", jx);
              const Ax = tx,
                fx = lh(rx);
              if (tx !== Ax && !ox && Ox.dedupe && fH(Nx, tx)) return;
              tx = Nx;
              const Tx = {
                type: "log",
                payload: jx,
                meta: fx
              };
              Hx.debug("Pushing log\n", Tx), zK(cx.getActiveUserAction(), Tx) || Kx.execute(Tx)
            } catch (Ix) {
              Hx.error("Error pushing log\n", Ix)
            }
          }
        }
      }(tx)), function(xx) {
        let {
          internalLogger: Hx,
          config: Ox,
          metas: rx,
          transports: Kx,
          tracesApi: hx,
          userActionsApi: cx
        } = xx;
        Hx.debug("Initializing measurements API");
        let Jx = null;
        return {
          pushMeasurement: function(xx) {
            let {
              skipDedupe: tx,
              context: Sx,
              spanContext: Dx,
              timestampOverwriteMs: ox
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!RH(rx).shouldCapture()) return;
              const ix = lH(Sx),
                Xx = yH(yH({}, xx), {}, {
                  trace: Dx ? {
                    trace_id: Dx.traceId,
                    span_id: Dx.spanId
                  } : hx.getTraceContext(),
                  timestamp: ox ? jH(ox) : IH(),
                  context: Bx(ix) ? void 0 : ix
                }),
                Ix = {
                  type: Xx.type,
                  values: Xx.values,
                  context: Xx.context
                };
              if (!tx && Ox.dedupe && !Px(Jx) && fH(Ix, Jx)) return void Hx.debug("Skipping measurement push because it is the same as the last one\n", Xx);
              const jx = Jx,
                Nx = lh(rx);
              if (Jx !== jx && !tx && Ox.dedupe && fH(Ix, Jx)) return;
              Jx = Ix;
              const Ax = {
                type: "measurement",
                payload: Xx,
                meta: Nx
              };
              Hx.debug("Pushing measurement\n", Ax), zK(cx.getActiveUserAction(), Ax) || Kx.execute(Ax)
            } catch (ix) {
              Hx.error("Error pushing measurement\n", ix)
            }
          }
        }
      }(tx)), Sx), cx)
    }

    function Ch(xx) {
      const Hx = Lh(xx),
        Ox = Bh(Hx, xx);
      if (Ix() && !xx.isolate) return void Ox.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Ox.debug("Initializing");
      const rx = function(xx, Hx) {
          let Ox, rx = [],
            Kx = [],
            hx = [],
            cx = 0,
            Jx = 0;
          const tx = () => rx.reduce(((xx, Hx) => Object.assign(xx, Gx(Hx) ? Hx() : Hx)), {}),
            Sx = () => {
              if (Kx.length) {
                const xx = tx();
                Kx.forEach((Hx => Hx(xx)))
              }
            };
          return {
            add: function() {
              for (var xx = arguments.length, Ox = new Array(xx), Kx = 0; Kx < xx; Kx++) Ox[Kx] = arguments[Kx];
              Hx.debug("Adding metas\n", Ox), rx.push(...Ox), Sx()
            },
            remove: function() {
              for (var xx = arguments.length, Ox = new Array(xx), Kx = 0; Kx < xx; Kx++) Ox[Kx] = arguments[Kx];
              Hx.debug("Removing metas\n", Ox), rx = rx.filter((xx => !Ox.includes(xx))), Sx()
            },
            addListener: xx => {
              Hx.debug("Adding metas listener\n", xx), Kx.push(xx)
            },
            removeListener: xx => {
              Hx.debug("Removing metas listener\n", xx), Kx = Kx.filter((Hx => Hx !== xx))
            },
            capture: xx => {
              var Hx;
              const rx = void 0 !== Ox,
                Kx = null !== (Hx = Ox) && void 0 !== Hx ? Hx : hx;
              rx || (Ox = Kx, cx = 0, Jx = Kx.length);
              try {
                for (; cx < Jx;) {
                  const xx = Kx[cx++];
                  null === xx || void 0 === xx || xx()
                }
                const Hx = nh(tx());
                return null === xx || void 0 === xx || xx(), Hx
              } finally {
                rx || (Ox = void 0)
              }
            },
            addCaptureListener: xx => {
              hx.push(xx)
            },
            removeCaptureListener: xx => {
              hx = hx.filter((Hx => Hx !== xx))
            },
            get value() {
              return tx()
            }
          }
        }(0, Ox),
        Kx = Rh(Hx, Ox, xx, rx),
        hx = gh(Hx, Ox, xx, rx, Kx),
        cx = function(xx, Hx, Ox, rx, Kx, hx) {
          Hx.debug("Initializing instrumentations");
          const cx = [];
          return {
            add: function() {
              Hx.debug("Adding instrumentations");
              for (var Jx = arguments.length, tx = new Array(Jx), Sx = 0; Sx < Jx; Sx++) tx[Sx] = arguments[Sx];
              tx.forEach((Jx => {
                Hx.debug(`Adding "${Jx.name}" instrumentation`), cx.some((xx => xx.name === Jx.name)) ? Hx.warn(`Instrumentation ${Jx.name} is already added`) : (Jx.unpatchedConsole = xx, Jx.internalLogger = Hx, Jx.config = Ox, Jx.metas = rx, Jx.transports = Kx, Jx.api = hx, cx.push(Jx), Jx.initialize())
              }))
            },
            get instrumentations() {
              return [...cx]
            },
            remove: function() {
              Hx.debug("Removing instrumentations");
              for (var xx = arguments.length, Ox = new Array(xx), rx = 0; rx < xx; rx++) Ox[rx] = arguments[rx];
              Ox.forEach((xx => {
                var Ox, rx;
                Hx.debug(`Removing "${xx.name}" instrumentation`);
                const Kx = cx.reduce(((Hx, Ox, rx) => null === Hx && Ox.name === xx.name ? rx : null), null);
                null !== Kx ? (null === (Ox = (rx = cx[Kx]).destroy) || void 0 === Ox || Ox.call(rx), cx.splice(Kx, 1)) : Hx.warn(`Instrumentation "${xx.name}" is not added`)
              }))
            }
          }
        }(Hx, Ox, xx, rx, Kx, hx),
        Jx = Nx(Hx, Ox, xx, rx, Kx, hx, cx);
      return ph(Jx),
        function(xx) {
          xx.transports.add(...xx.config.transports), xx.transports.addBeforeSendHooks(xx.config.beforeSend)
        }(Jx),
        function(xx) {
          xx.instrumentations.add(...xx.config.instrumentations)
        }(Jx), Jx
    }

    function kh(xx) {
      const Hx = bh(xx);
      if (Hx) return Ch(Hx)
    }
  },
  8017: function(xx, Hx, Ox) {
    var rx;
    ! function(Kx, hx) {
      var cx = "function",
        Jx = "undefined",
        tx = "object",
        Sx = "string",
        Dx = "major",
        ox = "model",
        ix = "name",
        Xx = "type",
        Ix = "vendor",
        jx = "version",
        Nx = "architecture",
        Ax = "console",
        fx = "mobile",
        Tx = "tablet",
        ax = "smarttv",
        Px = "wearable",
        zx = "embedded",
        Wx = "Amazon",
        Yx = "Apple",
        Fx = "ASUS",
        ux = "BlackBerry",
        dx = "Browser",
        Gx = "Chrome",
        bx = "Firefox",
        Mx = "Google",
        Qx = "Honor",
        mx = "Huawei",
        sx = "LG",
        nx = "Microsoft",
        lx = "Motorola",
        ex = "Nvidia",
        px = "OnePlus",
        Ex = "Opera",
        Rx = "OPPO",
        Ux = "Samsung",
        qx = "Sharp",
        Lx = "Sony",
        Vx = "Xiaomi",
        wx = "Zebra",
        Bx = "Facebook",
        Zx = "Chromium OS",
        gx = "Mac OS",
        Cx = " Browser",
        kx = function(xx) {
          for (var Hx = {}, Ox = 0; Ox < xx.length; Ox++) Hx[xx[Ox].toUpperCase()] = xx[Ox];
          return Hx
        },
        yx = function(xx, Hx) {
          return typeof xx === Sx && -1 !== vx(Hx).indexOf(vx(xx))
        },
        vx = function(xx) {
          return xx.toLowerCase()
        },
        xH = function(xx, Hx) {
          if (typeof xx === Sx) return xx = xx.replace(/^\s\s*/, ""), typeof Hx === Jx ? xx : xx.substring(0, 500)
        },
        HH = function(xx, Hx) {
          for (var Ox, rx, Kx, Jx, Sx, Dx, ox = 0; ox < Hx.length && !Sx;) {
            var ix = Hx[ox],
              Xx = Hx[ox + 1];
            for (Ox = rx = 0; Ox < ix.length && !Sx && ix[Ox];)
              if (Sx = ix[Ox++].exec(xx))
                for (Kx = 0; Kx < Xx.length; Kx++) Dx = Sx[++rx], typeof(Jx = Xx[Kx]) === tx && Jx.length > 0 ? 2 === Jx.length ? typeof Jx[1] == cx ? this[Jx[0]] = Jx[1].call(this, Dx) : this[Jx[0]] = Jx[1] : 3 === Jx.length ? typeof Jx[1] !== cx || Jx[1].exec && Jx[1].test ? this[Jx[0]] = Dx ? Dx.replace(Jx[1], Jx[2]) : hx : this[Jx[0]] = Dx ? Jx[1].call(this, Dx, Jx[2]) : hx : 4 === Jx.length && (this[Jx[0]] = Dx ? Jx[3].call(this, Dx.replace(Jx[1], Jx[2])) : hx) : this[Jx] = Dx || hx;
            ox += 2
          }
        },
        OH = function(xx, Hx) {
          for (var Ox in Hx)
            if (typeof Hx[Ox] === tx && Hx[Ox].length > 0) {
              for (var rx = 0; rx < Hx[Ox].length; rx++)
                if (yx(Hx[Ox][rx], xx)) return "?" === Ox ? hx : Ox
            } else if (yx(Hx[Ox], xx)) return "?" === Ox ? hx : Ox;
          return Hx.hasOwnProperty("*") ? Hx["*"] : xx
        },
        rH = {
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
        KH = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [jx, [ix, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [jx, [ix, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [ix, jx],
            [/opios[\/ ]+([\w\.]+)/i],
            [jx, [ix, Ex + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [jx, [ix, Ex + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [jx, [ix, Ex]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [jx, [ix, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [jx, [ix, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [ix, jx],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [jx, [ix, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [jx, [ix, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [jx, [ix, "UC" + dx]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [jx, [ix, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [jx, [ix, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [jx, [ix, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [jx, [ix, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [jx, [ix, "Smart Lenovo " + dx]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [ix, /(.+)/, "$1 Secure " + dx], jx
            ],
            [/\bfocus\/([\w\.]+)/i],
            [jx, [ix, bx + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [jx, [ix, Ex + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [jx, [ix, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [jx, [ix, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [jx, [ix, Ex + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [jx, [ix, "MIUI" + Cx]],
            [/fxios\/([\w\.-]+)/i],
            [jx, [ix, bx]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [jx, [ix, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [ix, /(.+)/, "$1Browser"], jx
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [ix, /(.+)/, "$1" + Cx], jx
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [jx, [ix, Ux + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [jx, [ix, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [ix, "Sogou Mobile"], jx
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [ix, jx],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [ix],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [jx, ix],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [ix, Bx], jx
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [ix, jx],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [jx, [ix, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [jx, [ix, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [jx, [ix, Gx + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [ix, Gx + " WebView"], jx
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [jx, [ix, "Android " + dx]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [ix, jx],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [jx, [ix, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [jx, ix],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [ix, [jx, OH, {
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
            [ix, jx],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [ix, "Netscape"], jx
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [ix, jx],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [jx, [ix, bx + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [ix, [jx, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [ix, [jx, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Nx, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Nx, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Nx, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Nx, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Nx, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Nx, /ower/, "", vx]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Nx, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Nx, vx]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [ox, [Ix, Ux],
              [Xx, Tx]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [ox, [Ix, Ux],
              [Xx, fx]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [ox, [Ix, Yx],
              [Xx, fx]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [ox, [Ix, Yx],
              [Xx, Tx]
            ],
            [/(macintosh);/i],
            [ox, [Ix, Yx]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [ox, [Ix, qx],
              [Xx, fx]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [ox, [Ix, Qx],
              [Xx, Tx]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [ox, [Ix, Qx],
              [Xx, fx]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [ox, [Ix, mx],
              [Xx, Tx]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [ox, [Ix, mx],
              [Xx, fx]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [ox, /_/g, " "],
              [Ix, Vx],
              [Xx, Tx]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [ox, /_/g, " "],
              [Ix, Vx],
              [Xx, fx]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [ox, [Ix, Rx],
              [Xx, fx]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [ox, [Ix, OH, {
                OnePlus: ["304", "403", "203"],
                "*": Rx
              }],
              [Xx, Tx]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [ox, [Ix, "Vivo"],
              [Xx, fx]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [ox, [Ix, "Realme"],
              [Xx, fx]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [ox, [Ix, lx],
              [Xx, fx]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [ox, [Ix, lx],
              [Xx, Tx]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [ox, [Ix, sx],
              [Xx, Tx]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [ox, [Ix, sx],
              [Xx, fx]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [ox, [Ix, "Lenovo"],
              [Xx, Tx]
            ],
            [/(nokia) (t[12][01])/i],
            [Ix, ox, [Xx, Tx]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [ox, /_/g, " "],
              [Xx, fx],
              [Ix, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [ox, [Ix, Mx],
              [Xx, Tx]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [ox, [Ix, Mx],
              [Xx, fx]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [ox, [Ix, Lx],
              [Xx, fx]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [ox, "Xperia Tablet"],
              [Ix, Lx],
              [Xx, Tx]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [ox, [Ix, px],
              [Xx, fx]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [ox, [Ix, Wx],
              [Xx, Tx]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [ox, /(.+)/g, "Fire Phone $1"],
              [Ix, Wx],
              [Xx, fx]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [ox, Ix, [Xx, Tx]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [ox, [Ix, ux],
              [Xx, fx]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [ox, [Ix, Fx],
              [Xx, Tx]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [ox, [Ix, Fx],
              [Xx, fx]
            ],
            [/(nexus 9)/i],
            [ox, [Ix, "HTC"],
              [Xx, Tx]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Ix, [ox, /_/g, " "],
              [Xx, fx]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [ox, [Ix, "TCL"],
              [Xx, Tx]
            ],
            [/(itel) ((\w+))/i],
            [
              [Ix, vx], ox, [Xx, OH, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [ox, [Ix, "Acer"],
              [Xx, Tx]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [ox, [Ix, "Meizu"],
              [Xx, fx]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [ox, [Ix, "Ulefone"],
              [Xx, fx]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [ox, [Ix, "Energizer"],
              [Xx, fx]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [ox, [Ix, "Cat"],
              [Xx, fx]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [ox, [Ix, "Smartfren"],
              [Xx, fx]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [ox, [Ix, "Nothing"],
              [Xx, fx]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [ox, [Ix, "Archos"],
              [Xx, Tx]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [ox, [Ix, "Archos"],
              [Xx, fx]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Ix, ox, [Xx, Tx]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Ix, ox, [Xx, fx]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Ix, ox, [Xx, Tx]],
            [/(surface duo)/i],
            [ox, [Ix, nx],
              [Xx, Tx]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [ox, [Ix, "Fairphone"],
              [Xx, fx]
            ],
            [/(u304aa)/i],
            [ox, [Ix, "AT&T"],
              [Xx, fx]
            ],
            [/\bsie-(\w*)/i],
            [ox, [Ix, "Siemens"],
              [Xx, fx]
            ],
            [/\b(rct\w+) b/i],
            [ox, [Ix, "RCA"],
              [Xx, Tx]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [ox, [Ix, "Dell"],
              [Xx, Tx]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [ox, [Ix, "Verizon"],
              [Xx, Tx]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [ox, [Ix, "Barnes & Noble"],
              [Xx, Tx]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [ox, [Ix, "NuVision"],
              [Xx, Tx]
            ],
            [/\b(k88) b/i],
            [ox, [Ix, "ZTE"],
              [Xx, Tx]
            ],
            [/\b(nx\d{3}j) b/i],
            [ox, [Ix, "ZTE"],
              [Xx, fx]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [ox, [Ix, "Swiss"],
              [Xx, fx]
            ],
            [/\b(zur\d{3}) b/i],
            [ox, [Ix, "Swiss"],
              [Xx, Tx]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [ox, [Ix, "Zeki"],
              [Xx, Tx]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Ix, "Dragon Touch"], ox, [Xx, Tx]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [ox, [Ix, "Insignia"],
              [Xx, Tx]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [ox, [Ix, "NextBook"],
              [Xx, Tx]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Ix, "Voice"], ox, [Xx, fx]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Ix, "LvTel"], ox, [Xx, fx]
            ],
            [/\b(ph-1) /i],
            [ox, [Ix, "Essential"],
              [Xx, fx]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [ox, [Ix, "Envizen"],
              [Xx, Tx]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [ox, [Ix, "MachSpeed"],
              [Xx, Tx]
            ],
            [/\btu_(1491) b/i],
            [ox, [Ix, "Rotor"],
              [Xx, Tx]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [ox, [Ix, ex],
              [Xx, Tx]
            ],
            [/(sprint) (\w+)/i],
            [Ix, ox, [Xx, fx]],
            [/(kin\.[onetw]{3})/i],
            [
              [ox, /\./g, " "],
              [Ix, nx],
              [Xx, fx]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [ox, [Ix, wx],
              [Xx, Tx]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [ox, [Ix, wx],
              [Xx, fx]
            ],
            [/smart-tv.+(samsung)/i],
            [Ix, [Xx, ax]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [ox, /^/, "SmartTV"],
              [Ix, Ux],
              [Xx, ax]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Ix, sx],
              [Xx, ax]
            ],
            [/(apple) ?tv/i],
            [Ix, [ox, Yx + " TV"],
              [Xx, ax]
            ],
            [/crkey/i],
            [
              [ox, Gx + "cast"],
              [Ix, Mx],
              [Xx, ax]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [ox, [Ix, Wx],
              [Xx, ax]
            ],
            [/(shield \w+ tv)/i],
            [ox, [Ix, ex],
              [Xx, ax]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [ox, [Ix, qx],
              [Xx, ax]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [ox, [Ix, Lx],
              [Xx, ax]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [ox, [Ix, Vx],
              [Xx, ax]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Ix, ox, [Xx, ax]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Ix, xH],
              [ox, xH],
              [Xx, ax]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [ox, [Xx, ax]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Xx, ax]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Ix, ox, [Xx, Ax]],
            [/droid.+; (shield)( bui|\))/i],
            [ox, [Ix, ex],
              [Xx, Ax]
            ],
            [/(playstation \w+)/i],
            [ox, [Ix, Lx],
              [Xx, Ax]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [ox, [Ix, nx],
              [Xx, Ax]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [ox, [Ix, Ux],
              [Xx, Px]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Ix, ox, [Xx, Px]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [ox, [Ix, Rx],
              [Xx, Px]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [ox, [Ix, Yx],
              [Xx, Px]
            ],
            [/(opwwe\d{3})/i],
            [ox, [Ix, px],
              [Xx, Px]
            ],
            [/(moto 360)/i],
            [ox, [Ix, lx],
              [Xx, Px]
            ],
            [/(smartwatch 3)/i],
            [ox, [Ix, Lx],
              [Xx, Px]
            ],
            [/(g watch r)/i],
            [ox, [Ix, sx],
              [Xx, Px]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [ox, [Ix, wx],
              [Xx, Px]
            ],
            [/droid.+; (glass) \d/i],
            [ox, [Ix, Mx],
              [Xx, Px]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Ix, ox, [Xx, Px]],
            [/; (quest( \d| pro)?)/i],
            [ox, [Ix, Bx],
              [Xx, Px]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Ix, [Xx, zx]],
            [/(aeobc)\b/i],
            [ox, [Ix, Wx],
              [Xx, zx]
            ],
            [/(homepod).+mac os/i],
            [ox, [Ix, Yx],
              [Xx, zx]
            ],
            [/windows iot/i],
            [
              [Xx, zx]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [ox, [Xx, fx]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [ox, [Xx, Tx]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Xx, Tx]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Xx, fx]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [ox, [Ix, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [jx, [ix, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [ix, jx],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [jx, [ix, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [ix, jx],
            [/ladybird\//i],
            [
              [ix, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [jx, ix]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [ix, jx],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [ix, [jx, OH, rH]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [jx, OH, rH],
              [ix, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [jx, /_/g, "."],
              [ix, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [ix, gx],
              [jx, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [jx, ix],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [ix, /(.+)/, "$1 Touch"], jx
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [ix, jx],
            [/\(bb(10);/i],
            [jx, [ix, ux]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [jx, [ix, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [jx, [ix, bx + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [jx, [ix, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [jx, [ix, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [jx, [ix, Gx + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [ix, Zx], jx
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [ix, jx],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [ix, "Solaris"], jx
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [ix, jx]
          ]
        },
        hH = function(xx, Hx) {
          if (typeof xx === tx && (Hx = xx, xx = hx), !(this instanceof hH)) return new hH(xx, Hx).getResult();
          var Ox = typeof Kx !== Jx && Kx.navigator ? Kx.navigator : hx,
            rx = xx || (Ox && Ox.userAgent ? Ox.userAgent : ""),
            Ax = Ox && Ox.userAgentData ? Ox.userAgentData : hx,
            ax = Hx ? function(xx, Hx) {
              var Ox = {};
              for (var rx in xx) Hx[rx] && Hx[rx].length % 2 === 0 ? Ox[rx] = Hx[rx].concat(xx[rx]) : Ox[rx] = xx[rx];
              return Ox
            }(KH, Hx) : KH,
            Px = Ox && Ox.userAgent == rx;
          return this.getBrowser = function() {
            var xx, Hx = {};
            return Hx[ix] = hx, Hx[jx] = hx, HH.call(Hx, rx, ax.browser), Hx[Dx] = typeof(xx = Hx[jx]) === Sx ? xx.replace(/[^\d\.]/g, "").split(".")[0] : hx, Px && Ox && Ox.brave && typeof Ox.brave.isBrave == cx && (Hx[ix] = "Brave"), Hx
          }, this.getCPU = function() {
            var xx = {};
            return xx[Nx] = hx, HH.call(xx, rx, ax.cpu), xx
          }, this.getDevice = function() {
            var xx = {};
            return xx[Ix] = hx, xx[ox] = hx, xx[Xx] = hx, HH.call(xx, rx, ax.device), Px && !xx[Xx] && Ax && Ax.mobile && (xx[Xx] = fx), Px && "Macintosh" == xx[ox] && Ox && typeof Ox.standalone !== Jx && Ox.maxTouchPoints && Ox.maxTouchPoints > 2 && (xx[ox] = "iPad", xx[Xx] = Tx), xx
          }, this.rj = function() {
            var xx = {};
            return xx[ix] = hx, xx[jx] = hx, HH.call(xx, rx, ax.engine), xx
          }, this.getOS = function() {
            var xx = {};
            return xx[ix] = hx, xx[jx] = hx, HH.call(xx, rx, ax.os), Px && !xx[ix] && Ax && Ax.platform && "Unknown" != Ax.platform && (xx[ix] = Ax.platform.replace(/chrome os/i, Zx).replace(/macos/i, gx)), xx
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.rj(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return rx
          }, this.setUA = function(xx) {
            return rx = typeof xx === Sx && xx.length > 500 ? xH(xx, 500) : xx, this
          }, this.setUA(rx), this
        };
      hH.VERSION = "1.0.41", hH.BROWSER = kx([ix, jx, Dx]), hH.CPU = kx([Nx]), hH.DEVICE = kx([ox, Ix, Xx, Ax, fx, ax, Tx, Px, zx]), hH.ENGINE = hH.OS = kx([ix, jx]), typeof Hx !== Jx ? (xx.exports && (Hx = xx.exports = hH), Hx.UAParser = hH) : Ox.amdO ? (rx = function() {
        return hH
      }.call(Hx, Ox, Hx, xx)) === hx || (xx.exports = rx) : typeof Kx !== Jx && (Kx.UAParser = hH);
      var cH = typeof Kx !== Jx && (Kx.jQuery || Kx.Zepto);
      if (cH && !cH.ua) {
        var JH = new hH;
        cH.ua = JH.getResult(), cH.ua.get = function() {
          return JH.getUA()
        }, cH.ua.set = function(xx) {
          JH.setUA(xx);
          var Hx = JH.getResult();
          for (var Ox in Hx) cH.ua[Ox] = Hx[Ox]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);