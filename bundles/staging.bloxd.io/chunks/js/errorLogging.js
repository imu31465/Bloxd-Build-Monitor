export const id = 42;
export const ids = [42];
export const modules = {
  9142: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      BaseExtension: () => xH,
      BaseInstrumentation: () => EH,
      BaseTransport: () => Nr,
      CSPInstrumentation: () => Ar,
      ConsoleInstrumentation: () => XH,
      ConsoleTransport: () => Hv,
      EVENT_CLICK: () => GE,
      EVENT_NAVIGATION: () => uE,
      EVENT_ROUTE_CHANGE: () => QE,
      EVENT_SESSION_EXTEND: () => AE,
      EVENT_SESSION_RESUME: () => tE,
      EVENT_SESSION_START: () => RE,
      EVENT_VIEW_CHANGED: () => aE,
      ErrorsInstrumentation: () => gH,
      FetchTransport: () => uv,
      InternalLoggerLevel: () => mE,
      LogLevel: () => GH,
      MAX_SESSION_PERSISTENCE_TIME: () => fx,
      NavigationInstrumentation: () => kr,
      Observable: () => dH,
      PerformanceInstrumentation: () => OK,
      PersistentSessionsManager: () => lE,
      SESSION_EXPIRATION_TIME: () => vx,
      SESSION_INACTIVITY_TIME: () => Bx,
      STORAGE_KEY: () => rx,
      SessionInstrumentation: () => KH,
      TransportItemType: () => Cr,
      UserActionInstrumentation: () => tr,
      UserActionState: () => Zr,
      VERSION: () => HH,
      ViewInstrumentation: () => IH,
      VolatileSessionsManager: () => yE,
      WebVitalsInstrumentation: () => qK,
      allLogLevels: () => aH,
      browserMeta: () => Or,
      buildStackFrame: () => rH,
      captureMetas: () => Iv,
      createInternalLogger: () => bv,
      createPromiseBuffer: () => hv,
      createSession: () => ir,
      deepEqual: () => dE,
      defaultEventDomain: () => Kx,
      defaultExceptionType: () => bH,
      defaultGlobalObjectKey: () => Qv,
      defaultInternalLoggerLevel: () => OE,
      defaultLogLevel: () => uH,
      faro: () => jx,
      genShortID: () => SE,
      getCurrentTimestamp: () => ZE,
      getDataFromSafariExtensions: () => hH,
      getIgnoreUrls: () => Wx,
      getInternalFaroFromGlobalObject: () => hx,
      getStackFramesFromError: () => ZH,
      getTransportBody: () => Ev,
      getUrlFromResource: () => zx,
      getWebInstrumentations: () => Mr,
      globalObject: () => Tx,
      initializeFaro: () => Nv,
      internalGlobalObjectKey: () => px,
      isArray: () => Dx,
      isBoolean: () => bx,
      isDomError: () => Ux,
      isDomException: () => kx,
      isElement: () => Jx,
      isElementDefined: () => Mx,
      kp: () => Ox,
      isError: () => lx,
      isErrorDefined: () => Ix,
      isErrorEvent: () => yx,
      isEvent: () => Vx,
      isEventDefined: () => gx,
      isFunction: () => wx,
      isInstanceOf: () => Gx,
      isInt: () => Ax,
      isInternalFaroOnGlobalObject: () => Zx,
      isMap: () => mx,
      isMapDefined: () => ex,
      isNull: () => ax,
      isNumber: () => tx,
      isObject: () => nx,
      isPrimitive: () => qx,
      isRegExp: () => Fx,
      isString: () => Rx,
      isSymbol: () => Qx,
      isSyntheticEvent: () => Lx,
      isThenable: () => Xx,
      isToString: () => dx,
      isTypeof: () => Sx,
      isUndefined: () => ux,
      makeCoreConfig: () => Dv,
      noop: () => eE,
      osMeta: () => Wr,
      parseStacktrace: () => jH,
      sdkMeta: () => zr,
      setInternalFaroOnGlobalObject: () => Px,
      transportItemTypeToBodyKey: () => sr,
      unknownString: () => VH,
      userActionDataAttribute: () => WK,
      userActionTimeoutDataAttribute: () => iK
    });
    const Kx = "browser",
      rx = "com.grafana.faro.session",
      vx = 144e5,
      Bx = 9e5,
      ox = 1e3,
      fx = Bx,
      cx = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: fx
      };
    const Tx = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof Hx.g ? Hx.g : "undefined" !== typeof self ? self : void 0;
    const px = "_faroInternal";

    function hx() {
      return Tx[px]
    }

    function Px(xx) {
      xx.config.isolate ? xx.internalLogger.debug("Skipping registering internal Faro instance on global object") : (xx.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(Tx, px, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: xx
      }))
    }

    function Zx() {
      return px in Tx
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

    function Yx(xx, Ex, Hx, Kx, rx, vx, Bx) {
      return Ex.debug("Initializing Faro"), jx = {
          api: vx,
          config: Hx,
          instrumentations: Bx,
          internalLogger: Ex,
          metas: Kx,
          pause: rx.pause,
          transports: rx,
          unpatchedConsole: xx,
          unpause: rx.unpause
        }, Px(jx),
        function(xx) {
          if (xx.config.preventGlobalExposure) xx.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (xx.internalLogger.debug(`Registering public faro reference in the global scope using "${xx.config.globalObjectKey}" key`), xx.config.globalObjectKey in Tx) return void xx.internalLogger.warn(`Skipping global registration due to key "${xx.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(Tx, xx.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: xx
            })
          }
        }(jx), jx
    }

    function Sx(xx, Ex) {
      return typeof xx === Ex
    }

    function dx(xx, Ex) {
      return Object.prototype.toString.call(xx) === `[object ${Ex}]`
    }

    function Gx(xx, Ex) {
      try {
        return xx instanceof Ex
      } catch (Hx) {
        return !1
      }
    }
    const ux = xx => Sx(xx, "undefined"),
      ax = xx => Sx(xx, "null"),
      Rx = xx => Sx(xx, "string"),
      tx = xx => Sx(xx, "number") && !isNaN(xx) || Sx(xx, "bigint"),
      Ax = xx => tx(xx) && Number.isInteger(xx),
      bx = xx => Sx(xx, "boolean"),
      Qx = xx => Sx(xx, "symbol"),
      nx = xx => !ax(xx) && Sx(xx, "object"),
      wx = xx => Sx(xx, "function"),
      Dx = xx => dx(xx, "Array"),
      Fx = xx => dx(xx, "RegExp"),
      Xx = xx => wx(null === xx || void 0 === xx ? void 0 : xx.then),
      qx = xx => !nx(xx) && !wx(xx),
      gx = "undefined" !== typeof Event,
      Vx = xx => gx && Gx(xx, Event),
      Ix = "undefined" !== typeof Error,
      lx = xx => Ix && Gx(xx, Error),
      yx = xx => dx(xx, "ErrorEvent"),
      Ux = xx => dx(xx, "DOMError"),
      kx = xx => dx(xx, "DOMException"),
      Mx = "undefined" !== typeof Element,
      Jx = xx => Mx && Gx(xx, Element),
      ex = "undefined" !== typeof Map,
      mx = xx => ex && Gx(xx, Map),
      Lx = xx => nx(xx) && "nativeEvent" in xx && "preventDefault" in xx && "stopPropagation" in xx;

    function Ox(xx) {
      return null == xx || (Dx(xx) || Rx(xx) ? 0 === xx.length : !!nx(xx) && 0 === Object.keys(xx).length)
    }

    function Wx() {
      return jx.transports.transports.flatMap((xx => xx.getIgnoreUrls()))
    }

    function ix() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return Wx().some((Ex => xx && null != xx.match(Ex)))
    }

    function zx(xx) {
      return Rx(xx) ? xx : xx instanceof URL ? xx.href : !Ox(xx) && wx(null === xx || void 0 === xx ? void 0 : xx.toString) ? xx.toString() : void 0
    }
    const Nx = "sessionStorage",
      Cx = "localStorage";

    function sx(xx) {
      try {
        let Ex;
        Ex = window[xx];
        const Hx = "__faro_storage_test__";
        return Ex.setItem(Hx, Hx), Ex.removeItem(Hx), !0
      } catch (Hx) {
        var Ex;
        return null === (Ex = jx.internalLogger) || void 0 === Ex || Ex.info(`Web storage of type ${xx} is not available. Reason: ${Hx}`), !1
      }
    }

    function xE(xx, Ex) {
      return vE(Ex) ? window[Ex].getItem(xx) : null
    }

    function EE(xx, Ex, Hx) {
      if (vE(Hx)) try {
        window[Hx].setItem(xx, Ex)
      } catch (Kx) {}
    }

    function HE(xx, Ex) {
      vE(Ex) && window[Ex].removeItem(xx)
    }
    const KE = sx(Cx),
      rE = sx(Nx);

    function vE(xx) {
      return xx === Cx ? KE : xx === Nx && rE
    }

    function BE(xx) {
      return BE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, BE(xx)
    }

    function oE(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != BE(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != BE(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == BE(Ex) ? Ex : Ex + ""
    }

    function fE(xx, Ex, Hx) {
      return (Ex = oE(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function cE(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function TE(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? cE(Object(Hx), !0).forEach((function(Ex) {
          fE(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : cE(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }

    function pE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jx;
      var Ex, Hx, Kx;
      const rx = xx.config.sessionTracking,
        vx = null !== (Ex = null !== (Hx = null === rx || void 0 === rx || null === (Kx = rx.sampler) || void 0 === Kx ? void 0 : Kx.call(rx, {
          metas: xx.metas.value
        })) && void 0 !== Hx ? Hx : null === rx || void 0 === rx ? void 0 : rx.samplingRate) && void 0 !== Ex ? Ex : 1,
        Bx = "number" === typeof vx ? function(xx) {
          return Math.min(1, Math.max(0, xx))
        }(vx) : 0;
      if (!(Bx > 0)) return !1;
      if (1 === Bx) return !0;
      try {
        const xx = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === xx || void 0 === xx ? void 0 : xx.getRandomValues)) {
          const Ex = new Uint32Array(1);
          return xx.getRandomValues(Ex), Ex[0] / Math.pow(2, 32) < Bx
        }
      } catch (ox) {}
      return Math.random() < Bx
    }

    function hE() {
      return Date.now()
    }

    function PE() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function ZE() {
      return (new Date).toISOString()
    }

    function jE(xx) {
      return new Date(xx).toISOString()
    }
    const YE = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function SE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const Ex = new Uint32Array(xx),
        Hx = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === Hx || void 0 === Hx ? void 0 : Hx.getRandomValues) Hx.getRandomValues(Ex);
      else
        for (let rx = 0; rx < xx; rx++) Ex[rx] = Math.floor(4294967296 * Math.random());
      let Kx = "";
      for (let rx = 0; rx < xx; rx++) Kx += YE[Ex[rx] % 59];
      return Kx
    }

    function dE(xx, Ex) {
      if (xx === Ex) return !0;
      if (Sx(xx, "number") && isNaN(xx)) return Sx(Ex, "number") && isNaN(Ex);
      const Hx = Dx(xx),
        Kx = Dx(Ex);
      if (Hx !== Kx) return !1;
      if (Hx && Kx) {
        const Hx = xx.length;
        if (Hx !== Ex.length) return !1;
        for (let Kx = Hx; 0 !== Kx--;)
          if (!dE(xx[Kx], Ex[Kx])) return !1;
        return !0
      }
      const rx = nx(xx),
        vx = nx(Ex);
      if (rx !== vx) return !1;
      if (xx && Ex && rx && vx) {
        const Hx = Object.keys(xx),
          Kx = Object.keys(Ex);
        if (Hx.length !== Kx.length) return !1;
        for (let xx of Hx)
          if (!Kx.includes(xx)) return !1;
        for (let rx of Hx)
          if (!dE(xx[rx], Ex[rx])) return !1;
        return !0
      }
      return !1
    }
    const GE = "click",
      uE = "navigation",
      aE = "view_changed",
      RE = "session_start",
      tE = "session_resume",
      AE = "session_extend",
      bE = "service_name_override",
      QE = "route_change";

    function nE() {
      let {
        sessionId: xx,
        started: Ex,
        lastActivity: Hx,
        isSampled: Kx = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, rx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jx;
      var vx;
      const Bx = hE(),
        ox = null === (vx = rx.config) || void 0 === vx || null === (vx = vx.sessionTracking) || void 0 === vx ? void 0 : vx.generateSessionId;
      return null == xx && (xx = "function" === typeof ox ? ox() : SE()), {
        sessionId: xx,
        lastActivity: null !== Hx && void 0 !== Hx ? Hx : Bx,
        started: null !== Ex && void 0 !== Ex ? Ex : Bx,
        isSampled: Kx
      }
    }

    function wE(xx) {
      if (null == xx) return !1;
      const Ex = hE();
      return Ex - xx.started < 144e5 && Ex - xx.lastActivity < Bx
    }

    function DE(xx) {
      let {
        fetchUserSession: Ex,
        storeUserSession: Hx,
        adoptSession: Kx,
        updateInterval: rx = 0
      } = xx, ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jx, fx = 0;
      return function() {
        let {
          forceSessionExtend: xx = !1,
          refreshActivity: cx = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var Tx, px;
        if (!Ex || !Hx) return;
        const hx = hE();
        if (!xx && hx < fx && fx - hx <= rx) return;
        const Px = ox.config.sessionTracking,
          Zx = null === Px || void 0 === Px ? void 0 : Px.persistent;
        if (Zx && !KE || !Zx && !rE) return;
        const jx = Ex();
        if (fx = Math.min(hx + rx, (null !== (Tx = null === jx || void 0 === jx ? void 0 : jx.started) && void 0 !== Tx ? Tx : hx) + vx, (null !== (px = null === jx || void 0 === jx ? void 0 : jx.lastActivity) && void 0 !== px ? px : hx) + Bx), !1 === xx && wE(jx)) {
          var Yx;
          cx && Hx(TE(TE({}, jx), {}, {
            lastActivity: hx
          }));
          const xx = null === (Yx = ox.metas.value.session) || void 0 === Yx ? void 0 : Yx.id;
          null != Kx && null != jx.sessionMeta && jx.sessionId !== xx && Kx(jx.sessionMeta)
        } else {
          var Sx, dx, Gx;
          let xx = XE(nE({
            isSampled: pE(ox)
          }, ox), jx, ox);
          fx = hx + rx, Hx(xx), null === (Sx = ox.api) || void 0 === Sx || Sx.setSession(xx.sessionMeta), null === Px || void 0 === Px || null === (dx = Px.onSessionChange) || void 0 === dx || dx.call(Px, null !== (Gx = null === jx || void 0 === jx ? void 0 : jx.sessionMeta) && void 0 !== Gx ? Gx : null, xx.sessionMeta)
        }
      }
    }

    function FE(xx) {
      let Ex, {
          fetchUserSession: Hx,
          storeUserSession: Kx,
          updateInterval: rx = 0
        } = xx,
        vx = 0;
      return xx => {
        const Bx = hE();
        if (xx === Ex && Bx < vx && vx - Bx <= rx) return;
        Ex = xx, vx = Bx + rx;
        const ox = Hx();
        (null === ox || void 0 === ox ? void 0 : ox.sessionId) === xx && wE(ox) && Kx(TE(TE({}, ox), {}, {
          lastActivity: Bx
        }))
      }
    }

    function XE(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : jx;
      var Kx, rx, vx, Bx, ox, fx;
      const cx = TE(TE({}, xx), {}, {
          sessionMeta: {
            id: xx.sessionId,
            attributes: gE(TE(TE(TE({}, null === (Kx = Hx.config.sessionTracking) || void 0 === Kx || null === (Kx = Kx.session) || void 0 === Kx ? void 0 : Kx.attributes), null !== (rx = null === (vx = Hx.metas.value.session) || void 0 === vx ? void 0 : vx.attributes) && void 0 !== rx ? rx : {}), {}, {
              isSampled: xx.isSampled.toString()
            }))
          }
        }),
        Tx = null !== (Bx = null === (ox = Hx.metas.value.session) || void 0 === ox ? void 0 : ox.overrides) && void 0 !== Bx ? Bx : null === Ex || void 0 === Ex || null === (fx = Ex.sessionMeta) || void 0 === fx ? void 0 : fx.overrides;
      Ox(Tx) || (cx.sessionMeta.overrides = Tx);
      const px = null === Ex || void 0 === Ex ? void 0 : Ex.sessionId;
      return null != px && (cx.sessionMeta.attributes.previousSession = px), cx
    }

    function qE(xx) {
      let {
        fetchUserSession: Ex,
        storeUserSession: Hx
      } = xx, Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jx, rx = !1;
      return function(xx) {
        if (rx) return;
        const vx = xx.session,
          Bx = Ex();
        let ox = null === vx || void 0 === vx ? void 0 : vx.id;
        const fx = null === vx || void 0 === vx ? void 0 : vx.attributes,
          cx = null === vx || void 0 === vx ? void 0 : vx.overrides,
          Tx = null === Bx || void 0 === Bx ? void 0 : Bx.sessionMeta,
          px = null === Tx || void 0 === Tx ? void 0 : Tx.overrides,
          hx = !!cx && !dE(cx, px),
          Px = !!fx && !dE(fx, null === Tx || void 0 === Tx ? void 0 : Tx.attributes);
        if (vx && ox !== (null === Bx || void 0 === Bx ? void 0 : Bx.sessionId) || Px || hx) {
          var Zx, jx;
          const xx = null != Bx && ox === Bx.sessionId,
            Ex = XE(xx ? Bx : nE({
              sessionId: ox,
              isSampled: pE(Kx)
            }, Kx), Bx, Kx),
            vx = null === Bx || void 0 === Bx || null === (Zx = Bx.sessionMeta) || void 0 === Zx || null === (Zx = Zx.attributes) || void 0 === Zx ? void 0 : Zx.previousSession;
          xx && null != vx && vx !== Ex.sessionId && (Ex.sessionMeta.attributes.previousSession = vx), (null === (jx = Ex.sessionMeta.attributes) || void 0 === jx ? void 0 : jx.previousSession) === Ex.sessionId && delete Ex.sessionMeta.attributes.previousSession, Hx(Ex),
            function(xx, Ex) {
              let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var rx, vx, Bx;
              if (!Ex) return;
              const ox = Hx.serviceName,
                fx = null !== (rx = null !== (vx = Kx.serviceName) && void 0 !== vx ? vx : null === (Bx = xx.metas.value.app) || void 0 === Bx ? void 0 : Bx.name) && void 0 !== rx ? rx : "";
              ox && ox !== fx && xx.api.pushEvent(bE, {
                serviceName: ox,
                previousServiceName: fx
              })
            }(Kx, hx, cx, px), rx = !0;
          try {
            Kx.api.setSession(Ex.sessionMeta)
          } finally {
            rx = !1
          }
        }
      }
    }

    function gE(xx) {
      const Ex = {};
      for (const Hx of Object.keys(xx)) {
        const Kx = xx[Hx];
        void 0 !== Kx && (Ex[Hx] = Kx)
      }
      return Ex
    }

    function VE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== xx && void 0 !== xx ? xx : {}, function() {
        const xx = new WeakSet;
        return function(Ex, Hx) {
          if (nx(Hx) && null !== Hx) {
            if (xx.has(Hx)) return null;
            xx.add(Hx)
          }
          return Hx
        }
      }())
    }

    function IE() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Ex = {};
      for (const [Hx, Kx] of Object.entries(xx)) Ex[Hx] = nx(Kx) && null !== Kx ? VE(Kx) : String(Kx);
      return Ex
    }
    var lE = class xx {
      constructor() {
        var Ex = this;
        let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jx;
        this.context = Hx, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = xx => {
          this.adopting = !0;
          try {
            var Ex;
            null === (Ex = this.context.api) || void 0 === Ex || Ex.setSession(xx)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: xx = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Ex.updateUserSession({
            refreshActivity: xx
          })
        }, this.recordActivity = FE({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          updateInterval: ox
        }), this.updateUserSession = DE({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: ox
        }, Hx), this.init()
      }
      static removeUserSession() {
        HE(rx, xx.storageTypeLocal)
      }
      static storeUserSession(Ex) {
        EE(rx, VE(Ex), xx.storageTypeLocal)
      }
      static fetchUserSession() {
        const Ex = xE(rx, xx.storageTypeLocal);
        return Ex ? JSON.parse(Ex) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var xx;
            this.updateSession({
              refreshActivity: !1
            });
            const Ex = null === (xx = this.context.api) || void 0 === xx || null === (xx = xx.getSession()) || void 0 === xx ? void 0 : xx.id;
            Ex && this.recordActivity(Ex)
          }
        })), this.context.metas.addListener(qE({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession
        }, this.context))
      }
    };
    lE.storageTypeLocal = Cx;
    var yE = class xx {
      constructor() {
        var Ex = this;
        let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jx;
        this.context = Hx, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: xx = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return Ex.updateUserSession({
            refreshActivity: xx
          })
        }, this.recordActivity = FE({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          updateInterval: ox
        }), this.updateUserSession = DE({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          updateInterval: ox
        }, Hx), this.init()
      }
      static removeUserSession() {
        HE(rx, xx.storageTypeSession)
      }
      static storeUserSession(Ex) {
        EE(rx, VE(Ex), xx.storageTypeSession)
      }
      static fetchUserSession() {
        const Ex = xE(rx, xx.storageTypeSession);
        return Ex ? JSON.parse(Ex) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var xx;
            this.updateSession({
              refreshActivity: !1
            });
            const Ex = null === (xx = this.context.api) || void 0 === xx || null === (xx = xx.getSession()) || void 0 === xx ? void 0 : xx.id;
            Ex && this.recordActivity(Ex)
          }
        })), this.context.metas.addListener(qE({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession
        }, this.context))
      }
    };
    yE.storageTypeSession = Nx;
    const UE = new WeakMap;

    function kE(xx) {
      let Ex = UE.get(xx);
      if (!Ex) {
        let Hx = [],
          Kx = [];
        Ex = {
          addSessionUpdateListener: xx => {
            Hx.push(xx)
          },
          removeSessionUpdateListener: xx => {
            Hx = Hx.filter((Ex => Ex !== xx))
          },
          notifySessionUpdate: xx => {
            Hx.forEach((Ex => Ex(xx)))
          },
          shouldCapture: () => Kx.every((xx => xx())),
          addCaptureFilter: xx => {
            Kx.push(xx)
          },
          removeCaptureFilter: xx => {
            Kx = Kx.filter((Ex => Ex !== xx))
          }
        }, UE.set(xx, Ex)
      }
      return Ex
    }
    var ME = class {
      constructor(xx, Ex, Hx) {
        this.metas = xx, this.transports = Ex, this.onActivate = Hx, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = xx => {
          var Ex, Hx, Kx;
          const rx = this.pending;
          var vx, Bx;
          if ("overrides" === xx.type) return void(this.pending = {
            reset: null !== (vx = null === rx || void 0 === rx ? void 0 : rx.reset) && void 0 !== vx && vx,
            inheritOverrides: null === (Bx = null === rx || void 0 === rx ? void 0 : rx.inheritOverrides) || void 0 === Bx || Bx,
            session: TE(TE({}, null === rx || void 0 === rx ? void 0 : rx.session), {}, {
              overrides: TE(TE({}, null === rx || void 0 === rx ? void 0 : rx.session.overrides), xx.overrides)
            })
          });
          const ox = xx.session,
            fx = Ox(ox) || null != ox && "id" in ox && !ox.id,
            cx = null !== (Ex = null === ox || void 0 === ox ? void 0 : ox.overrides) && void 0 !== Ex ? Ex : null === rx || void 0 === rx ? void 0 : rx.session.overrides;
          this.pending = {
            reset: fx || !(null === ox || void 0 === ox ? void 0 : ox.id) && null !== (Hx = null === rx || void 0 === rx ? void 0 : rx.reset) && void 0 !== Hx && Hx,
            inheritOverrides: !(!xx.overrides && void 0 !== (null === ox || void 0 === ox ? void 0 : ox.overrides)) && (null === (Kx = null === rx || void 0 === rx ? void 0 : rx.inheritOverrides) || void 0 === Kx || Kx),
            session: {
              id: null === ox || void 0 === ox ? void 0 : ox.id,
              attributes: (null === ox || void 0 === ox ? void 0 : ox.attributes) && TE({}, ox.attributes),
              overrides: xx.overrides ? TE(TE({}, null === rx || void 0 === rx ? void 0 : rx.session.overrides), xx.overrides) : cx && TE({}, cx)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var xx, Ex;
        this.waiting = !0, kE(this.metas).addSessionUpdateListener(this.recordUpdate), kE(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (xx = (Ex = this.metas).addCaptureListener) || void 0 === xx || xx.call(Ex, this.activate), this.activate()
      }
      destroy() {
        var xx, Ex;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), kE(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (xx = (Ex = this.metas).removeCaptureListener) || void 0 === xx || xx.call(Ex, this.activate), kE(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function JE(xx) {
      return (null === xx || void 0 === xx ? void 0 : xx.persistent) ? lE : yE
    }

    function eE() {}
    let mE = function(xx) {
      return xx[xx.OFF = 0] = "OFF", xx[xx.ERROR = 1] = "ERROR", xx[xx.WARN = 2] = "WARN", xx[xx.INFO = 3] = "INFO", xx[xx.VERBOSE = 4] = "VERBOSE", xx
    }({});
    const LE = {
        debug: eE,
        error: eE,
        info: eE,
        prefix: "Faro",
        warn: eE
      },
      OE = 1;

    function WE(xx) {
      return WE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, WE(xx)
    }

    function iE(xx) {
      var Ex = function(xx, Ex) {
        if ("object" != WE(xx) || !xx) return xx;
        var Hx = xx[Symbol.toPrimitive];
        if (void 0 !== Hx) {
          var Kx = Hx.call(xx, Ex || "default");
          if ("object" != WE(Kx)) return Kx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === Ex ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == WE(Ex) ? Ex : Ex + ""
    }

    function zE(xx, Ex, Hx) {
      return (Ex = iE(Ex)) in xx ? Object.defineProperty(xx, Ex, {
        value: Hx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[Ex] = Hx, xx
    }

    function NE(xx, Ex) {
      var Hx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Kx = Object.getOwnPropertySymbols(xx);
        Ex && (Kx = Kx.filter((function(Ex) {
          return Object.getOwnPropertyDescriptor(xx, Ex).enumerable
        }))), Hx.push.apply(Hx, Kx)
      }
      return Hx
    }

    function CE(xx) {
      for (var Ex = 1; Ex < arguments.length; Ex++) {
        var Hx = null != arguments[Ex] ? arguments[Ex] : {};
        Ex % 2 ? NE(Object(Hx), !0).forEach((function(Ex) {
          zE(xx, Ex, Hx[Ex])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(Hx)) : NE(Object(Hx)).forEach((function(Ex) {
          Object.defineProperty(xx, Ex, Object.getOwnPropertyDescriptor(Hx, Ex))
        }))
      }
      return xx
    }
    const sE = CE({}, console);
    var xH = class {
        constructor() {
          this.unpatchedConsole = sE, this.internalLogger = LE, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
          this.internalLogger.debug(`${this.name}\n`, ...Ex)
        }
        logInfo() {
          for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
          this.internalLogger.info(`${this.name}\n`, ...Ex)
        }
        logWarn() {
          for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
          this.internalLogger.warn(`${this.name}\n`, ...Ex)
        }
        logError() {
          for (var xx = arguments.length, Ex = new Array(xx), Hx = 0; Hx < xx; Hx++) Ex[Hx] = arguments[Hx];
          this.internalLogger.error(`${this.name}\n`, ...Ex)
        }
      },
      EH = class extends xH {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const HH = "2.12.1";
    var KH = class extends EH {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = HH, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(xx) {
        var Ex;
        const Hx = xx.session;
        if (Hx && Hx.id !== (null === (Ex = this.notifiedSession) || void 0 === Ex ? void 0 : Ex.id)) {
          var Kx;
          if (this.isAdoptingSession()) return void(this.notifiedSession = Hx);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Kx = Hx.attributes) || void 0 === Kx ? void 0 : Kx.previousSession)) return this.api.pushEvent(AE, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = Hx);
          this.notifiedSession = Hx, this.api.pushEvent(RE, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(xx, Ex, Hx) {
        const Kx = null === Hx || void 0 === Hx ? void 0 : Hx.session;
        let rx, vx, Bx = xx.fetchUserSession();
        if (Ex.persistent && Ex.maxSessionPersistenceTime && Bx) {
          const xx = hE();
          Bx.lastActivity < xx - Ex.maxSessionPersistenceTime && (lE.removeUserSession(), Bx = null)
        }
        const ox = wE(Bx);
        if ((null === Hx || void 0 === Hx ? void 0 : Hx.reset) || !ox || (null === Kx || void 0 === Kx ? void 0 : Kx.id) && Kx.id !== (null === Bx || void 0 === Bx ? void 0 : Bx.sessionId)) {
          var fx, cx, Tx, px, hx, Px;
          vx = nE({
            sessionId: (null === Hx || void 0 === Hx ? void 0 : Hx.reset) ? void 0 : null !== (fx = null === Kx || void 0 === Kx ? void 0 : Kx.id) && void 0 !== fx ? fx : null === (cx = Ex.session) || void 0 === cx ? void 0 : cx.id,
            isSampled: pE(this)
          }, this);
          const xx = vx.sessionId,
            Zx = Hx && ox ? null === Bx || void 0 === Bx || null === (Tx = Bx.sessionMeta) || void 0 === Tx ? void 0 : Tx.overrides : void 0,
            jx = Zx ? TE(TE({}, null === (px = Ex.session) || void 0 === px ? void 0 : px.overrides), Zx) : null === (hx = Ex.session) || void 0 === hx ? void 0 : hx.overrides;
          vx.sessionMeta = TE({
            id: xx,
            attributes: TE({
              isSampled: vx.isSampled.toString()
            }, null === (Px = Ex.session) || void 0 === Px ? void 0 : Px.attributes)
          }, jx ? {
            overrides: jx
          } : {}), rx = RE
        } else {
          var Zx, jx;
          const xx = null === Bx || void 0 === Bx ? void 0 : Bx.sessionId;
          vx = nE({
            sessionId: xx,
            isSampled: Bx.isSampled || !1,
            started: null === Bx || void 0 === Bx ? void 0 : Bx.started
          }, this);
          const Hx = null === Bx || void 0 === Bx ? void 0 : Bx.sessionMeta,
            Kx = TE(TE({}, null === (Zx = Ex.session) || void 0 === Zx ? void 0 : Zx.overrides), null === Hx || void 0 === Hx ? void 0 : Hx.overrides);
          vx.sessionMeta = TE(TE({}, Ex.session), {}, {
            id: xx,
            attributes: TE(TE(TE({}, null === (jx = Ex.session) || void 0 === jx ? void 0 : jx.attributes), null === Hx || void 0 === Hx ? void 0 : Hx.attributes), {}, {
              isSampled: vx.isSampled.toString()
            }),
            overrides: Kx
          }), rx = tE
        }
        var Yx;
        if (Kx && (vx.sessionMeta = TE(TE({}, vx.sessionMeta), {}, {
            attributes: TE(TE(TE({}, null === (Yx = vx.sessionMeta) || void 0 === Yx ? void 0 : Yx.attributes), Kx.attributes), {}, {
              isSampled: vx.isSampled.toString()
            })
          }), Kx.overrides)) {
          const xx = (null === Hx || void 0 === Hx ? void 0 : Hx.inheritOverrides) ? TE(TE({}, vx.sessionMeta.overrides), Kx.overrides) : Kx.overrides;
          Object.keys(xx).length > 0 ? vx.sessionMeta.overrides = xx : delete vx.sessionMeta.overrides
        }
        return {
          initialSession: vx,
          lifecycleType: rx
        }
      }
      registerBeforeSendHook(xx) {
        var Ex;
        this.beforeSendHook = Ex => {
          var Hx, Kx;
          const rx = null === (Hx = Ex.meta.session) || void 0 === Hx ? void 0 : Hx.id;
          rx && !this.transports.isPaused() && xx(rx);
          const vx = null === (Kx = Ex.meta.session) || void 0 === Kx ? void 0 : Kx.attributes;
          if (vx && "true" === (null === vx || void 0 === vx ? void 0 : vx.isSampled)) {
            var Bx;
            let xx = JSON.parse(JSON.stringify(Ex));
            const Hx = null === (Bx = xx.meta.session) || void 0 === Bx ? void 0 : Bx.attributes;
            var ox;
            if (null === Hx || void 0 === Hx || delete Hx.isSampled, 0 === Object.keys(null !== Hx && void 0 !== Hx ? Hx : {}).length) null === (ox = xx.meta.session) || void 0 === ox || delete ox.attributes;
            return xx
          }
          return null
        }, null === (Ex = this.transports) || void 0 === Ex || Ex.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var xx;
        this.logDebug("init session instrumentation");
        const Ex = document.prerendering;
        var Hx;
        if ((null === (xx = this.config.sessionTracking) || void 0 === xx ? void 0 : xx.enabled) && (Ex || this.prerenderSession)) return null !== (Hx = this.prerenderSession) && void 0 !== Hx || (this.prerenderSession = new ME(this.metas, this.transports, (xx => {
          this.prerenderSession = void 0, this.initializeSession(xx)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(xx) {
        const Ex = this.config.sessionTracking;
        if (null === Ex || void 0 === Ex ? void 0 : Ex.enabled) {
          var Hx, Kx;
          const rx = JE(Ex),
            vx = new rx(this);
          this.isAdoptingSession = vx.isAdopting, this.registerBeforeSendHook(vx.recordActivity);
          const {
            initialSession: Bx,
            lifecycleType: ox
          } = this.createInitialSession(rx, Ex, xx);
          rx.storeUserSession(Bx);
          const fx = Bx.sessionMeta;
          this.notifiedSession = fx, this.api.setSession(fx), this.captureListener = () => {
            this.transports.isPaused() || vx.updateSession({
              refreshActivity: !1
            })
          }, null === (Hx = (Kx = this.metas).addCaptureListener) || void 0 === Hx || Hx.call(Kx, this.captureListener), ox === RE && this.api.pushEvent(RE, {}, void 0, {
            skipDedupe: !0
          }), ox === tE && this.api.pushEvent(tE, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var xx, Ex, Hx;
        (null === (xx = this.prerenderSession) || void 0 === xx || xx.destroy(), this.captureListener) && (null === (Ex = (Hx = this.metas).removeCaptureListener) || void 0 === Ex || Ex.call(Hx, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function rH(xx, Ex, Hx, Kx) {
      const rx = {
        filename: xx || document.location.href,
        function: Ex || "?"
      };
      return void 0 !== Hx && (rx.lineno = Hx), void 0 !== Kx && (rx.colno = Kx), rx
    }
    const vH = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      BH = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      oH = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      fH = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      cH = "safari-extension",
      TH = "safari-web-extension",
      pH = /Minified React error #\d+;/i;

    function hH(xx, Ex) {
      const Hx = null === xx || void 0 === xx ? void 0 : xx.includes(cH),
        Kx = !Hx && (null === xx || void 0 === xx ? void 0 : xx.includes("safari-web-extension"));
      return Hx || Kx ? [(null === xx || void 0 === xx ? void 0 : xx.includes("@")) ? xx.split("@")[0] : xx, Hx ? `${cH}:${Ex}` : `${TH}:${Ex}`] : [xx, Ex]
    }
    const PH = 1024;

    function ZH(xx) {
      let Ex = [];
      xx.stacktrace ? Ex = xx.stacktrace.split("\n").filter(((xx, Ex) => Ex % 2 === 0)) : xx.stack && (Ex = xx.stack.split("\n"));
      const Hx = Ex.reduce(((Ex, Hx, Kx) => {
        if (Hx.length > PH) return Ex;
        let rx, vx, Bx, ox, fx;
        if (rx = vH.exec(Hx)) {
          if (vx = rx[1], Bx = rx[2], ox = rx[3], fx = rx[4], null === Bx || void 0 === Bx ? void 0 : Bx.startsWith("eval")) {
            const xx = BH.exec(Bx);
            xx && (Bx = xx[1], ox = xx[2], fx = xx[3])
          }
          Bx = (null === Bx || void 0 === Bx ? void 0 : Bx.startsWith("address at ")) ? Bx.substring(11) : Bx, [vx, Bx] = hH(vx, Bx)
        } else if (rx = oH.exec(Hx)) {
          if (vx = rx[1], Bx = rx[3], ox = rx[4], fx = rx[5], Bx && Bx.includes(" > eval")) {
            const xx = fH.exec(Bx);
            xx && (vx = vx || "eval", Bx = xx[1], ox = xx[2])
          } else 0 === Kx && !fx && tx(xx.columnNumber) && (fx = String(xx.columnNumber + 1));
          [vx, Bx] = hH(vx, Bx)
        }
        return (Bx || vx) && Ex.push(rH(Bx, vx, ox ? Number(ox) : void 0, fx ? Number(fx) : void 0)), Ex
      }), []);
      return pH.test(xx.message) ? Hx.slice(1) : Hx
    }

    function jH(xx) {
      return {
        frames: ZH(xx)
      }
    }
    const YH = "http-request-start",
      SH = "http-request-end";
    var dH = class xx {
      constructor() {
        this.subscribers = []
      }
      subscribe(xx) {
        return this.subscribers.push(xx), {
          unsubscribe: () => this.unsubscribe(xx)
        }
      }
      unsubscribe(xx) {
        this.subscribers = this.subscribers.filter((Ex => Ex !== xx))
      }
      notify(xx) {
        this.subscribers.forEach((Ex => Ex(xx)))
      }
      first() {
        const Ex = new xx,
          Hx = xx => {
            Ex.notify(xx), Kx.unsubscribe()
          },
          Kx = this.subscribe(Hx),
          rx = Ex.unsubscribe.bind(Ex);
        return this.withUnsubscribeOverride(Ex, rx, Hx)
      }
      takeWhile(Ex) {
        const Hx = new xx,
          Kx = xx => {
            Ex(xx) ? Hx.notify(xx) : Hx.unsubscribe(Kx)
          };
        this.subscribe(Kx);
        const rx = Hx.unsubscribe.bind(Hx);
        return this.withUnsubscribeOverride(Hx, rx, Kx)
      }
      filter(Ex) {
        const Hx = new xx,
          Kx = xx => {
            Ex(xx) && Hx.notify(xx)
          };
        this.subscribe(Kx);
        const rx = Hx.unsubscribe.bind(Hx);
        return this.withUnsubscribeOverride(Hx, rx, Kx)
      }
      merge() {
        const Ex = new xx,
          Hx = [];
        for (var Kx = arguments.length, rx = new Array(Kx), vx = 0; vx < Kx; vx++) rx[vx] = arguments[vx];
        rx.forEach((xx => {
          const Kx = xx.subscribe((xx => {
            Ex.notify(xx)
          }));
          Hx.push(Kx)
        }));
        const Bx = Ex.unsubscribeAll.bind(Ex);
        return Ex.unsubscribe = () => {
          Hx.forEach((xx => xx.unsubscribe())), Bx()
        }, Ex
      }
      withUnsubscribeOverride(xx, Ex, Hx) {
        return xx.unsubscribe = xx => {
          Ex(xx), this.unsubscribe(Hx)
        }, xx
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let GH = function(xx) {
      return xx.TRACE = "trace", xx.DEBUG = "debug", xx.INFO = "info", xx.LOG = "log", xx.WARN = "warn", xx.ERROR = "error", xx
    }({});
    const uH = "log",
      aH = ["trace", "debug", "info", "log", "warn", "error"];
    let RH, tH = !1;
    const AH = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      bH = "Error",
      QH = xx => xx.map((xx => nx(xx) ? VE(xx) : String(xx))).join(" ");

    function nH(xx) {
      let Ex, Hx, Kx, rx, vx = [];
      if (yx(xx) && xx.error) Ex = xx.error.message, Hx = xx.error.name, vx = ZH(xx.error);
      else if ((Kx = Ux(xx)) || kx(xx)) {
        const {
          name: rx,
          message: vx
        } = xx;
        Hx = null !== rx && void 0 !== rx ? rx : Kx ? "DOMError" : "DOMException", Ex = vx ? `${Hx}: ${vx}` : Hx
      } else lx(xx) ? (Hx = xx.name, Ex = xx.message, vx = ZH(xx)) : (nx(xx) || (rx = Vx(xx))) && (Hx = rx ? xx.constructor.name : void 0, Ex = `Non-Error exception captured with keys: ${Object.keys(xx)}`);
      return [Ex, Hx, vx]
    }

    function wH(xx) {
      const [Ex, Hx, Kx, rx, vx] = xx;
      let Bx, ox, fx = [];
      const cx = Rx(Ex),
        Tx = rH(Hx, "?", Kx, rx);
      return vx || !cx ? ([Bx, ox, fx] = nH(null !== vx && void 0 !== vx ? vx : Ex), 0 === fx.length && (fx = [Tx])) : cx && ([Bx, ox] = function(xx) {
        var Ex, Hx;
        const Kx = xx.match(AH),
          rx = null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx[1]) && void 0 !== Ex ? Ex : bH;
        return [null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx[2]) && void 0 !== Hx ? Hx : xx, rx]
      }(Ex), fx = [Tx]), {
        value: Bx,
        type: ox,
        stackFrames: fx
      }
    }

    function DH(xx, Ex) {
      return lx(xx[0]) ? wH(xx) : {
        value: Ex(xx)
      }
    }
    const FH = xx => xx.map((xx => {
      try {
        return String(xx)
      } catch (Ex) {
        return ""
      }
    })).join(" ");
    var XH = class xx extends EH {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = HH, this.errorSerializer = FH
      }
      initialize() {
        var Ex, Hx;
        const Kx = this.config.consoleInstrumentation,
          rx = (null === Kx || void 0 === Kx ? void 0 : Kx.serializeErrors) || !!(null === Kx || void 0 === Kx ? void 0 : Kx.errorSerializer);
        this.errorSerializer = rx ? null !== (Ex = null === Kx || void 0 === Kx ? void 0 : Kx.errorSerializer) && void 0 !== Ex ? Ex : QH : FH;
        const vx = null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx.disabledLevels) && void 0 !== Hx ? Hx : xx.defaultDisabledLevels,
          Bx = function(xx) {
            if (RH || (RH = new dH), !tH) {
              const Ex = null !== xx && void 0 !== xx ? xx : sE;
              aH.forEach((xx => {
                console[xx] = function() {
                  for (var Hx, Kx = arguments.length, rx = new Array(Kx), vx = 0; vx < Kx; vx++) rx[vx] = arguments[vx];
                  RH.notify({
                    type: "console",
                    level: xx,
                    args: rx
                  }), null === (Hx = Ex[xx]) || void 0 === Hx || Hx.apply(console, rx)
                }
              })), tH = !0
            }
            return RH
          }(this.unpatchedConsole);
        this.subscription = Bx.subscribe((Ex => {
          let {
            level: Hx,
            args: rx
          } = Ex;
          if (!vx.includes(Hx)) try {
            if (Hx !== GH.ERROR || (null === Kx || void 0 === Kx ? void 0 : Kx.consoleErrorAsLog))
              if (Hx === GH.ERROR && (null === Kx || void 0 === Kx ? void 0 : Kx.consoleErrorAsLog)) {
                const {
                  value: Ex,
                  type: Kx,
                  stackFrames: vx
                } = DH(rx, this.errorSerializer);
                this.api.pushLog(Ex ? [xx.consoleErrorPrefix + Ex] : rx, {
                  level: Hx,
                  context: {
                    value: null !== Ex && void 0 !== Ex ? Ex : "",
                    type: null !== Kx && void 0 !== Kx ? Kx : "",
                    stackFrames: (null === vx || void 0 === vx ? void 0 : vx.length) ? QH(vx) : ""
                  }
                })
              } else this.api.pushLog(rx, {
                level: Hx
              });
            else {
              const {
                value: Ex,
                type: Hx,
                stackFrames: Kx
              } = DH(rx, this.errorSerializer);
              if (Ex && !Hx && !Kx) return void this.api.pushError(new Error(xx.consoleErrorPrefix + Ex));
              this.api.pushError(new Error(xx.consoleErrorPrefix + Ex), {
                type: Hx,
                stackFrames: Kx
              })
            }
          } catch (Bx) {
            this.logError(Bx)
          }
        }))
      }
      destroy() {
        var xx;
        null === (xx = this.subscription) || void 0 === xx || xx.unsubscribe(), this.subscription = void 0
      }
    };
    XH.defaultDisabledLevels = [GH.DEBUG, GH.TRACE, GH.LOG], XH.consoleErrorPrefix = "console.error: ";
    const qH = [];
    var gH = class extends EH {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = HH
      }
      initialize() {
        this.logDebug("Initializing"),
          function(xx) {
            const Ex = window.onerror;
            window.onerror = function() {
              for (var Hx = arguments.length, Kx = new Array(Hx), rx = 0; rx < Hx; rx++) Kx[rx] = arguments[rx];
              try {
                const {
                  value: Ex,
                  type: Hx,
                  stackFrames: rx
                } = wH(Kx), vx = Kx[4];
                if (Ex) {
                  const Kx = {
                    type: Hx,
                    stackFrames: rx
                  };
                  null != vx && (Kx.originalError = vx), xx.pushError(new Error(Ex), Kx)
                }
              } finally {
                null === Ex || void 0 === Ex || Ex.apply(window, Kx)
              }
            }
          }(this.api),
          function(xx) {
            const Ex = Ex => {
              var Hx;
              let Kx, rx, vx = Ex;
              if (vx.reason) vx = Ex.reason;
              else if (null === (Hx = Ex.detail) || void 0 === Hx ? void 0 : Hx.reason) {
                var Bx;
                vx = null === (Bx = Ex.detail) || void 0 === Bx ? void 0 : Bx.reason
              }
              let ox = [];
              qx(vx) ? (Kx = `Non-Error promise rejection captured with value: ${String(vx)}`, rx = "UnhandledRejection") : [Kx, rx, ox] = nH(vx), Kx && xx.pushError(new Error(Kx), {
                type: rx,
                stackFrames: ox
              })
            };
            window.addEventListener("unhandledrejection", Ex), qH.push(Ex)
          }(this.api)
      }
    };
    const VH = "unknown";
    var IH = class extends EH {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = HH, this.waitingForActivation = !1, this.sendViewChangedEvent = xx => {
          var Ex;
          if (this.waitingForActivation || document.prerendering) return;
          const Hx = xx.view;
          if (Hx && Hx.name !== (null === (Ex = this.notifiedView) || void 0 === Ex ? void 0 : Ex.name)) {
            var Kx, rx, vx;
            const xx = null !== (Kx = null === (rx = this.notifiedView) || void 0 === rx ? void 0 : rx.name) && void 0 !== Kx ? Kx : VH;
            this.notifiedView = Hx, this.api.pushEvent(aE, {
              fromView: xx,
              toView: null !== (vx = Hx.name) && void 0 !== vx ? vx : VH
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
    class lH {
      t;
      o = 0;
      i = [];
      l(xx) {
        if (xx.hadRecentInput) return;
        const Ex = this.i[0],
          Hx = this.i.at(-1);
        this.o && Ex && Hx && xx.startTime - Hx.startTime < 1e3 && xx.startTime - Ex.startTime < 5e3 ? (this.o += xx.value, this.i.push(xx)) : (this.o = xx.value, this.i = [xx]), this.t?.(xx)
      }
    }
    const yH = () => {
        const xx = performance.getEntriesByType("navigation")[0];
        if (xx && xx.responseStart > 0 && xx.responseStart < performance.now()) return xx
      },
      UH = xx => {
        if ("loading" === document.readyState) return "loading";
        const Ex = yH();
        if (Ex) {
          if (xx < Ex.domInteractive) return "loading";
          if (0 === Ex.domContentLoadedEventStart || xx < Ex.domContentLoadedEventStart) return "dom-interactive";
          if (0 === Ex.domComplete || xx < Ex.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      kH = xx => {
        const Ex = xx.nodeName;
        return 1 === xx.nodeType ? Ex.toLowerCase() : Ex.toUpperCase().replace(/^#/, "")
      },
      MH = xx => {
        let Ex = "";
        try {
          for (; 9 !== xx?.nodeType;) {
            const Hx = xx,
              Kx = Hx.id ? "#" + Hx.id : [kH(Hx), ...Array.from(Hx.classList ?? []).sort()].join(".");
            if (Ex.length + Kx.length > 99) return Ex || Kx;
            if (Ex = Ex ? Kx + ">" + Ex : Kx, Hx.id) break;
            xx = Hx.parentNode
          }
        } catch {}
        return Ex
      },
      JH = new WeakMap;

    function eH(xx, Ex) {
      let Hx = JH.get(Ex);
      return Hx || (Hx = new WeakMap, JH.set(Ex, Hx)), Hx.get(xx) || Hx.set(xx, new Ex), Hx.get(xx)
    }
    let mH = -1;
    const LH = () => mH,
      OH = xx => {
        addEventListener("pageshow", (Ex => {
          Ex.persisted && (mH = Ex.timeStamp, xx(Ex))
        }), !0)
      },
      WH = (xx, Ex, Hx, Kx) => {
        let rx, vx;
        return Bx => {
          Ex.value >= 0 && (Bx || Kx) && (vx = Ex.value - (rx ?? 0), (vx || void 0 === rx) && (rx = Ex.value, Ex.delta = vx, Ex.rating = ((xx, Ex) => xx > Ex[1] ? "poor" : xx > Ex[0] ? "needs-improvement" : "good")(Ex.value, Hx), xx(Ex)))
        }
      },
      iH = xx => {
        requestAnimationFrame((() => requestAnimationFrame((() => xx()))))
      },
      zH = () => yH()?.activationStart ?? 0;
    let NH = -1;
    const CH = new Set,
      sH = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      xK = xx => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === xx.type)
            for (const xx of CH) xx();
          isFinite(NH) || (NH = "visibilitychange" === xx.type ? xx.timeStamp : 0, removeEventListener("prerenderingchange", xK, !0))
        }
      },
      EK = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (NH = 1 / 0), NH < 0) {
          const xx = zH(),
            Ex = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((Ex => "hidden" === Ex.name && Ex.startTime >= xx))?.startTime;
          NH = Ex ?? sH(), addEventListener("visibilitychange", xK, !0), addEventListener("prerenderingchange", xK, !0), OH((() => {
            setTimeout((() => {
              NH = sH()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return NH
          },
          onHidden(xx) {
            CH.add(xx)
          }
        }
      },
      HK = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Hx = arguments.length > 2 ? arguments[2] : void 0,
          Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          rx = arguments.length > 4 ? arguments[4] : void 0,
          vx = arguments.length > 5 ? arguments[5] : void 0,
          Bx = arguments.length > 6 ? arguments[6] : void 0;
        const ox = yH(),
          fx = ox?.navigationId || 0;
        let cx = "navigate";
        return Hx ? cx = Hx : LH() >= 0 ? cx = "back-forward-cache" : ox && (document.prerendering || zH() > 0 ? cx = "prerender" : document.wasDiscarded ? cx = "restore" : ox.type && (cx = ox.type.replace(/_/g, "-"))), {
          name: xx,
          value: Ex,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: cx,
          navigationId: Kx || fx,
          navigationInteractionId: rx,
          navigationURL: vx || ox?.name,
          navigationStartTime: Bx || 0
        }
      },
      KK = function(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Kx = xx.filter((xx => PerformanceObserver.supportedEntryTypes.includes(xx)));
          if (Kx.length > 0) {
            const xx = new PerformanceObserver((xx => {
              queueMicrotask((() => {
                const Hx = xx.getEntries();
                Kx.length > 1 && Hx.sort(((xx, Ex) => xx.startTime + xx.duration - (Ex.startTime + Ex.duration))), Ex(Hx)
              }))
            }));
            for (const Ex of Kx) xx.observe({
              type: Ex,
              buffered: !0,
              ...Hx
            });
            return xx
          }
        } catch {}
      },
      rK = xx => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && xx && xx.reportSoftNavs,
      vK = (xx, Ex) => {
        if (xx.set(Ex.navigationId, Ex), xx.size > 2) {
          const Ex = xx.keys().next().value;
          void 0 !== Ex && xx.delete(Ex)
        }
      },
      BK = xx => {
        let Ex = !1;
        return () => {
          Ex || (xx(), Ex = !0)
        }
      };
    class oK {
      u
    }
    const fK = xx => {
        document.prerendering ? addEventListener("prerenderingchange", xx, !0) : xx()
      },
      cK = [1800, 3e3],
      TK = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Hx = rK(Ex);
        fK((() => {
          const Kx = eH(Ex, oK),
            rx = EK();
          let vx, Bx = HK("FCP");
          const ox = KK(["paint"], (xx => {
            for (const Ex of xx) "first-contentful-paint" === Ex.name && (ox.disconnect(), Ex.startTime < rx.firstHiddenTime && (Bx.value = Math.max(Ex.startTime - zH(), 0), Bx.entries.push(Ex), Bx.navigationId = Ex.navigationId || Bx.navigationId, vx(!0)))
          }));
          ox && (vx = WH(xx, Bx, cK, Ex.reportAllChanges), OH((Hx => {
            Bx = HK("FCP", -1, "back-forward-cache", Bx.navigationId, Bx.navigationInteractionId, Bx.navigationURL, LH()), vx = WH(xx, Bx, cK, Ex.reportAllChanges), iH((() => {
              Bx.value = performance.now() - Hx.timeStamp, vx(!0)
            }))
          }))), Hx && KK(["soft-navigation"], (Hx => {
            Hx.forEach((Hx => {
              Kx.u && Hx.navigationId && vK(Kx.u, Hx);
              const rx = Math.max((Hx.presentationTime || Hx.paintTime || 0) - Hx.startTime, 0);
              Bx = HK("FCP", rx, "soft-navigation", Hx.navigationId, Hx.interactionId, Hx.name, Hx.startTime), vx = WH(xx, Bx, cK, Ex.reportAllChanges), vx(!0)
            }))
          }), Ex)
        }))
      },
      pK = [.1, .25],
      hK = xx => xx.find((xx => 1 === xx.node?.nodeType)) || xx[0];
    let PK = 0,
      ZK = 1 / 0,
      jK = 0;
    const YK = xx => {
      for (const Ex of xx) Ex.interactionId && (ZK = Math.min(ZK, Ex.interactionId), jK = Math.max(jK, Ex.interactionId), PK = jK ? (jK - ZK) / 7 + 1 : 0)
    };
    let SK;
    const dK = () => SK ? PK : performance.interactionCount ?? 0;
    class GK {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return dK() - this.h
      }
      D() {
        this.h = dK(), this.v.length = 0, this.p.clear()
      }
      S(xx) {
        const Ex = this.T(),
          Hx = Math.min(this.v.length - 1, Math.floor(Ex / 50));
        return !Ex || -1 !== Hx || "soft-navigation" !== xx && "back-forward-cache" !== xx ? this.v[Hx] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(xx) {
        if (this.m?.(xx), !xx.interactionId) return;
        const Ex = this.v.at(-1);
        let Hx = this.p.get(xx.interactionId);
        if (Hx || this.v.length < 10 || xx.duration > Ex.k) {
          if (Hx ? xx.duration > Hx.k ? (Hx.entries = [xx], Hx.k = xx.duration) : xx.duration === Hx.k && xx.startTime === Hx.entries[0].startTime && Hx.entries.push(xx) : (Hx = {
              id: xx.interactionId,
              entries: [xx],
              k: xx.duration
            }, this.p.set(Hx.id, Hx), this.v.push(Hx)), this.v.sort(((xx, Ex) => Ex.k - xx.k)), this.v.length > 10) {
            const xx = this.v.splice(10);
            for (const Ex of xx) this.p.delete(Ex.id)
          }
          this.M?.(Hx)
        }
      }
    }
    const uK = xx => {
        const Ex = "requestIdleCallback" in globalThis ? 1e3 : 0,
          Hx = globalThis.requestIdleCallback || setTimeout,
          Kx = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) xx();
        else {
          const rx = BK(xx);
          let vx = -1;
          const Bx = () => {
            Kx(vx), rx()
          };
          addEventListener("visibilitychange", Bx, {
            once: !0,
            capture: !0
          }), vx = Hx((() => {
            removeEventListener("visibilitychange", Bx, {
              capture: !0
            }), rx()
          }), {
            timeout: Ex
          })
        }
      },
      aK = [200, 500],
      RK = function(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const Hx = eH(Ex = Object.assign({}, Ex), GK);
        let Kx = [],
          rx = [],
          vx = 0;
        const Bx = new WeakMap,
          ox = new WeakMap;
        let fx = !1;
        const cx = () => {
            fx || (fx = !0, uK(Tx))
          },
          Tx = () => {
            const xx = new Set(Hx.v.map((xx => Bx.get(xx.entries[0])))),
              Ex = rx.length - 10;
            rx = rx.filter(((Hx, Kx) => Kx >= Ex || xx.has(Hx)));
            const ox = new Set;
            for (const Hx of rx) {
              const xx = px(Hx.startTime, Hx.processingEnd);
              for (const Ex of xx) ox.add(Ex)
            }
            const cx = Kx.length - 10;
            Kx = Kx.filter(((xx, Ex) => ox.has(xx) || Ex >= cx && xx.startTime > vx)), fx = !1
          };
        Hx.m = xx => {
          const Hx = xx.startTime + xx.duration;
          let Kx;
          vx = Math.max(vx, xx.processingEnd);
          for (let vx = rx.length - 1; vx >= 0; vx--) {
            const Bx = rx[vx];
            if (Math.abs(Hx - Bx.renderTime) <= 8) {
              Kx = Bx, Kx.startTime = Math.min(xx.startTime, Kx.startTime), Kx.processingStart = Math.min(xx.processingStart, Kx.processingStart), Kx.processingEnd = Math.max(xx.processingEnd, Kx.processingEnd), Ex.includeProcessedEventEntries && Kx.entries.push(xx);
              break
            }
          }
          Kx || (Kx = {
            startTime: xx.startTime,
            processingStart: xx.processingStart,
            processingEnd: xx.processingEnd,
            renderTime: Hx,
            entries: Ex.includeProcessedEventEntries ? [xx] : []
          }, rx.push(Kx)), xx.interactionId && Bx.set(xx, Kx), cx()
        }, Hx.M = xx => {
          if (!ox.get(xx)) {
            const Hx = xx.entries.find((xx => xx.target))?.target;
            if (Hx) {
              const Kx = Ex.generateTarget?.(Hx) ?? MH(Hx);
              ox.set(xx, Kx)
            } else {
              const Ex = xx.entries.find((xx => xx.targetSelector))?.targetSelector;
              Ex && ox.set(xx, Ex)
            }
          }
        };
        const px = (xx, Ex) => {
          const Hx = [];
          for (const rx of Kx)
            if (!(rx.startTime + rx.duration < xx)) {
              if (rx.startTime > Ex) break;
              Hx.push(rx)
            } return Hx
        };
        KK(["long-animation-frame"], (xx => {
            Kx = Kx.concat(xx), cx()
          }), Ex),
          function(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const Hx = EK();
            fK((() => {
              "interactionCount" in performance || SK || (SK = KK(["event"], YK, {
                durationThreshold: 0
              }));
              let Kx, rx = HK("INP");
              const vx = eH(Ex, GK),
                Bx = (Hx, Bx, ox, fx, cx) => {
                  vx.D(), rx = HK("INP", -1, Hx, Bx, ox, fx, cx), Kx = WH(xx, rx, aK, Ex.reportAllChanges)
                },
                ox = () => {
                  const xx = vx.S(rx.navigationType);
                  xx && xx.k !== rx.value && (rx.value = xx.k, rx.entries = xx.entries, Kx())
                },
                fx = xx => {
                  ox(), Kx(!0), Bx("soft-navigation", xx.navigationId, xx.interactionId, xx.name, xx.startTime)
                },
                cx = function(xx) {
                  let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  uK((() => {
                    for (const Ex of xx) "soft-navigation" !== Ex.entryType ? vx.l(Ex) : fx(Ex);
                    ox(), Ex && Kx(!0)
                  }))
                },
                Tx = ["event", "first-input"];
              rK(Ex) && Tx.push("soft-navigation");
              const px = KK(Tx, cx, {
                ...Ex,
                durationThreshold: Ex.durationThreshold ?? 40
              });
              Kx = WH(xx, rx, aK, Ex.reportAllChanges), px && (Hx.onHidden((() => {
                cx(px.takeRecords(), !0)
              })), OH((() => {
                Bx("back-forward-cache", rx.navigationId, rx.navigationInteractionId, rx.navigationURL, LH())
              })))
            }))
          }((Ex => {
            xx((xx => {
              if (0 === xx.entries.length) {
                const Ex = xx.navigationStartTime || 0,
                  Hx = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: xx.value,
                    loadState: UH(Ex)
                  };
                return Object.assign(xx, {
                  attribution: Hx
                })
              }
              const Ex = xx.entries[0],
                Kx = Bx.get(Ex),
                rx = Math.max(Kx.processingStart, Ex.startTime),
                vx = Math.max(Ex.startTime + Ex.duration, rx),
                fx = Math.min(Kx.processingEnd, vx),
                cx = Kx.entries.sort(((xx, Ex) => xx.processingStart - Ex.processingStart)),
                Tx = px(Ex.startTime, fx),
                hx = Hx.p.get(Ex.interactionId),
                Px = {
                  interactionTarget: ox.get(hx),
                  interactionType: Ex.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: Ex.startTime,
                  nextPaintTime: vx,
                  processedEventEntries: cx,
                  longAnimationFrameEntries: Tx,
                  inputDelay: rx - Ex.startTime,
                  processingDuration: fx - rx,
                  presentationDelay: vx - fx,
                  loadState: UH(Ex.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (xx => {
                const Ex = xx.interactionTime,
                  Hx = xx.nextPaintTime;
                if (!xx.longAnimationFrameEntries?.length || !Ex || !Hx) return;
                const Kx = xx.inputDelay,
                  rx = xx.processingDuration;
                let vx, Bx, ox = 0,
                  fx = 0,
                  cx = 0,
                  Tx = 0;
                for (const Px of xx.longAnimationFrameEntries) {
                  fx = fx + Px.startTime + Px.duration - Px.styleAndLayoutStart;
                  for (const xx of Px.scripts) {
                    const Hx = xx.startTime + xx.duration;
                    if (Hx < Ex) continue;
                    const cx = Hx - Math.max(Ex, xx.startTime),
                      px = xx.duration ? cx / xx.duration * xx.forcedStyleAndLayoutDuration : 0;
                    ox += cx - px, fx += px, cx > Tx && (Bx = xx.startTime < Ex + Kx ? "input-delay" : xx.startTime >= Ex + Kx + rx ? "presentation-delay" : "processing-duration", vx = xx, Tx = cx)
                  }
                }
                const px = xx.longAnimationFrameEntries.at(-1),
                  hx = px ? px.startTime + px.duration : 0;
                hx >= Ex + Kx + rx && (cx = Hx - hx), vx && Bx && (xx.longestScript = {
                  entry: vx,
                  subpart: Bx,
                  intersectingDuration: Tx
                }), xx.totalScriptDuration = ox, xx.totalStyleAndLayoutDuration = fx, xx.totalPaintDuration = cx, xx.totalUnattributedDuration = Hx - Ex - ox - fx - cx
              })(Px), Object.assign(xx, {
                attribution: Px
              })
            })(Ex))
          }), Ex)
      };
    class tK {
      m;
      u;
      l(xx) {
        this.m?.(xx)
      }
    }
    const AK = [2500, 4e3];
    let bK = 50;
    const QK = [];
    KK(["resource"], (xx => {
      for (const Ex of xx) QK.push(Ex), QK.length > bK && QK.shift()
    }));
    const nK = [800, 1800],
      wK = xx => {
        document.prerendering ? fK((() => wK(xx))) : "complete" !== document.readyState ? addEventListener("load", (() => wK(xx)), !0) : setTimeout(xx)
      },
      DK = "load_state",
      FK = "time_to_first_byte";
    var XK = class {
        constructor(xx, Ex) {
          this.corePushMeasurement = xx, this.webVitalConfig = Ex
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var xx;
          ! function(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Hx = eH(Ex = Object.assign({}, Ex), lH),
              Kx = new WeakMap;
            Hx.t = xx => {
                if (xx?.sources?.length) {
                  const Hx = hK(xx.sources),
                    rx = Hx?.node;
                  if (rx) {
                    const xx = Ex.generateTarget?.(rx) ?? MH(rx);
                    Kx.set(Hx, xx)
                  }
                }
              },
              function(xx) {
                let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const Hx = EK();
                TK(BK((() => {
                  let Kx, rx = HK("CLS", 0);
                  const vx = eH(Ex, lH),
                    Bx = (Hx, Bx, ox, fx, cx) => {
                      rx = HK("CLS", 0, Hx, Bx, ox, fx, cx), vx.o = 0, Kx = WH(xx, rx, pK, Ex.reportAllChanges)
                    },
                    ox = function() {
                      let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      vx.o > rx.value && (rx.value = vx.o, rx.entries = vx.i), Kx(xx)
                    },
                    fx = xx => {
                      ox(!0), Bx("soft-navigation", xx.navigationId, xx.interactionId, xx.name, xx.startTime)
                    },
                    cx = xx => {
                      for (const Ex of xx) "soft-navigation" !== Ex.entryType ? vx.l(Ex) : fx(Ex);
                      ox()
                    },
                    Tx = ["layout-shift"];
                  rK(Ex) && Tx.push("soft-navigation");
                  const px = KK(Tx, cx);
                  px && (Kx = WH(xx, rx, pK, Ex.reportAllChanges), Hx.onHidden((() => {
                    cx(px.takeRecords()), Kx(!0)
                  })), OH((() => {
                    Bx("back-forward-cache", rx.navigationId, rx.navigationInteractionId, rx.navigationURL, LH()), iH(Kx)
                  })), setTimeout(Kx))
                })))
              }((Ex => {
                xx((xx => {
                  let Ex = {};
                  if (xx.entries.length) {
                    const Hx = xx.entries.reduce(((xx, Ex) => xx.value > Ex.value ? xx : Ex));
                    if (Hx?.sources?.length) {
                      const xx = hK(Hx.sources);
                      xx && (Ex = {
                        largestShiftTarget: Kx.get(xx),
                        largestShiftTime: Hx.startTime,
                        largestShiftValue: Hx.value,
                        largestShiftSource: xx,
                        largestShiftEntry: Hx,
                        loadState: UH(Hx.startTime)
                      })
                    }
                  }
                  return Object.assign(xx, {
                    attribution: Ex
                  })
                })(Ex))
              }), Ex)
          }((xx => {
            const {
              loadState: Ex,
              largestShiftValue: Hx,
              largestShiftTime: Kx,
              largestShiftTarget: rx
            } = xx.attribution, vx = this.buildInitialValues(xx);
            this.addIfPresent(vx, "largest_shift_value", Hx), this.addIfPresent(vx, "largest_shift_time", Kx);
            const Bx = this.buildInitialContext(xx);
            this.addIfPresent(Bx, DK, Ex), this.addIfPresent(Bx, "largest_shift_target", rx), this.pushMeasurement(vx, Bx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureFCP() {
          var xx;
          ! function(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const Hx = eH(Ex = Object.assign({}, Ex), oK);
            rK(Ex) && (Hx.u = new Map), TK((Ex => {
              xx((xx => {
                let Ex = {
                  timeToFirstByte: 0,
                  firstByteToFCP: xx.value,
                  loadState: UH(LH())
                };
                if ("soft-navigation" !== xx.navigationType) {
                  if (xx.entries.length) {
                    const Hx = yH(),
                      Kx = xx.entries.at(-1);
                    if (Hx) {
                      const rx = Hx.responseStart,
                        vx = Hx.activationStart || 0,
                        Bx = Math.max(0, rx - vx);
                      Ex = {
                        timeToFirstByte: Bx,
                        firstByteToFCP: xx.value - Bx,
                        loadState: UH(xx.entries[0].startTime),
                        navigationEntry: Hx,
                        fcpEntry: Kx
                      }
                    }
                  }
                } else {
                  const Kx = Hx.u?.get(xx.navigationId);
                  Kx && (Ex = {
                    timeToFirstByte: 0,
                    firstByteToFCP: xx.value,
                    loadState: "complete",
                    navigationEntry: Kx
                  })
                }
                return Object.assign(xx, {
                  attribution: Ex
                })
              })(Ex))
            }), Ex)
          }((xx => {
            const {
              firstByteToFCP: Ex,
              timeToFirstByte: Hx,
              loadState: Kx
            } = xx.attribution, rx = this.buildInitialValues(xx);
            this.addIfPresent(rx, "first_byte_to_fcp", Ex), this.addIfPresent(rx, FK, Hx);
            const vx = this.buildInitialContext(xx);
            this.addIfPresent(vx, DK, Kx), this.pushMeasurement(rx, vx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureINP() {
          var xx;
          RK((xx => {
            var Ex;
            const {
              interactionTime: Hx,
              presentationDelay: Kx,
              inputDelay: rx,
              processingDuration: vx,
              nextPaintTime: Bx,
              loadState: ox,
              interactionTarget: fx,
              interactionType: cx,
              totalScriptDuration: Tx,
              totalStyleAndLayoutDuration: px,
              totalPaintDuration: hx,
              totalUnattributedDuration: Px,
              longestScript: Zx
            } = xx.attribution, jx = this.buildInitialValues(xx);
            this.addIfPresent(jx, "interaction_time", Hx), this.addIfPresent(jx, "presentation_delay", Kx), this.addIfPresent(jx, "input_delay", rx), this.addIfPresent(jx, "processing_duration", vx), this.addIfPresent(jx, "next_paint_time", Bx), this.addNumberIfDefined(jx, "total_script_duration", Tx), this.addNumberIfDefined(jx, "total_style_and_layout_duration", px), this.addNumberIfDefined(jx, "total_paint_duration", hx), this.addNumberIfDefined(jx, "total_unattributed_duration", Px), this.addNumberIfDefined(jx, "longest_script_intersecting_duration", null === Zx || void 0 === Zx ? void 0 : Zx.intersectingDuration);
            const Yx = this.buildInitialContext(xx);
            this.addIfPresent(Yx, DK, ox), this.addIfPresent(Yx, "interaction_target", fx), this.addIfPresent(Yx, "interaction_type", cx), this.addIfPresent(Yx, "longest_script_subpart", null === Zx || void 0 === Zx ? void 0 : Zx.subpart), this.addIfPresent(Yx, "longest_script_invoker_type", null === Zx || void 0 === Zx ? void 0 : Zx.entry.invokerType), (null === (Ex = this.webVitalConfig) || void 0 === Ex ? void 0 : Ex.trackAttributionSources) && (this.addIfPresent(Yx, "longest_script_invoker", null === Zx || void 0 === Zx ? void 0 : Zx.entry.invoker), this.addIfPresent(Yx, "longest_script_source_url", null === Zx || void 0 === Zx ? void 0 : Zx.entry.sourceURL), this.addIfPresent(Yx, "longest_script_source_function_name", null === Zx || void 0 === Zx ? void 0 : Zx.entry.sourceFunctionName), this.addIfPresent(Yx, "longest_script_source_char_position", void 0 !== (null === Zx || void 0 === Zx ? void 0 : Zx.entry.sourceCharPosition) ? String(Zx.entry.sourceCharPosition) : void 0)), this.pushMeasurement(jx, Yx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureLCP() {
          var xx;
          ! function(xx) {
            let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (Ex = Object.assign({}, Ex)).resourceBufferSize && (bK = Ex.resourceBufferSize);
            const Hx = eH(Ex, tK),
              Kx = new WeakMap;
            rK(Ex) && (Hx.u = new Map), Hx.m = xx => {
                const Hx = xx.element;
                if (Hx) {
                  const rx = Ex.generateTarget?.(Hx) ?? MH(Hx);
                  Kx.set(xx, rx)
                } else xx.id && Kx.set(xx, `#${xx.id}`)
              },
              function(xx) {
                let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  Hx = !1;
                const Kx = rK(Ex);
                fK((() => {
                  let rx, vx = EK(),
                    Bx = HK("LCP");
                  const ox = eH(Ex, tK),
                    fx = (Kx, ox, fx, cx, Tx) => {
                      Bx = HK("LCP", -1, Kx, ox, fx, cx, Tx), rx = WH(xx, Bx, AK, Ex.reportAllChanges), Hx = !1, "soft-navigation" === Kx && (vx = EK(!0))
                    },
                    cx = xx => {
                      ox.u && xx.navigationId && vK(ox.u, xx), Hx || rx(!0), fx("soft-navigation", xx.navigationId, xx.interactionId, xx.name, xx.startTime);
                      const Ex = xx.getLargestInteractionContentfulPaint?.();
                      Ex && Tx([Ex])
                    },
                    Tx = xx => {
                      Ex.reportAllChanges || Kx || (xx = xx.slice(-1));
                      for (const Ex of xx) {
                        if (!Ex) continue;
                        if ("soft-navigation" === Ex.entryType) {
                          cx(Ex);
                          continue
                        }
                        let xx = 0,
                          Hx = [],
                          Kx = Ex.startTime;
                        if ("largest-contentful-paint" === Ex.entryType) xx = Math.max(Ex.startTime - zH(), 0), ox.l(Ex), Hx = [Ex];
                        else if ("interaction-contentful-paint" === Ex.entryType) {
                          const rx = Ex;
                          if (!Bx.navigationId) continue;
                          if ("interactionId" in rx && rx.interactionId != Bx.navigationInteractionId) continue;
                          Kx = rx.largestContentfulPaint?.renderTime || 0, xx = Math.max(Kx - Ex.startTime, 0), rx.largestContentfulPaint && (ox.l(rx.largestContentfulPaint), Hx = [rx.largestContentfulPaint])
                        }
                        Kx < vx.firstHiddenTime && (Bx.value = xx, Bx.entries = Hx, rx())
                      }
                    },
                    px = ["largest-contentful-paint"];
                  Kx && px.push("interaction-contentful-paint", "soft-navigation");
                  const hx = KK(px, Tx);
                  if (hx) {
                    rx = WH(xx, Bx, AK, Ex.reportAllChanges);
                    const vx = ["keydown", "click", "visibilitychange"],
                      ox = xx => {
                        if (xx.isTrusted && !Hx) {
                          const xx = Bx.id;
                          uK((() => {
                            if (!Hx) {
                              if (!Kx) {
                                hx.disconnect();
                                for (const xx of vx) removeEventListener(xx, ox, {
                                  capture: !0
                                })
                              }
                              xx === Bx.id && (Hx = !0, rx(!0))
                            }
                          }))
                        }
                      };
                    for (const xx of vx) addEventListener(xx, ox, {
                      capture: !0
                    });
                    OH((Kx => {
                      fx("back-forward-cache", Bx.navigationId, Bx.navigationInteractionId, Bx.navigationURL, LH()), rx = WH(xx, Bx, AK, Ex.reportAllChanges), iH((() => {
                        Bx.value = performance.now() - Kx.timeStamp, Hx = !0, rx(!0)
                      }))
                    }))
                  }
                }))
              }((Ex => {
                xx((xx => {
                  let Ex = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: xx.value
                  };
                  if (xx.entries.length) {
                    const rx = xx.entries.at(-1),
                      vx = xx => xx.name === rx.url && (xx.requestStart || xx.startTime) <= rx.startTime,
                      Bx = rx.url && (QK.findLast(vx) || performance.getEntriesByType("resource").findLast(vx));
                    let ox;
                    Ex.target = Kx.get(rx), Ex.lcpEntry = rx, rx.url && (Ex.url = rx.url), Bx && (Ex.lcpResourceEntry = Bx);
                    let fx = 0,
                      cx = 0;
                    if ("soft-navigation" !== xx.navigationType ? (ox = yH(), fx = ox?.activationStart ?? 0, cx = ox?.responseStart ?? 0) : (fx = xx.navigationStartTime || 0, ox = Hx.u?.get(xx.navigationId)), ox) {
                      const Hx = Math.max(0, cx - fx),
                        Kx = Math.max(Hx, Bx ? (Bx.requestStart || Bx.startTime) - fx : 0),
                        rx = Math.min(xx.value, Math.max(Kx, Bx ? Bx.responseEnd - fx : 0));
                      Ex = {
                        ...Ex,
                        timeToFirstByte: Hx,
                        resourceLoadDelay: Kx - Hx,
                        resourceLoadDuration: rx - Kx,
                        elementRenderDelay: xx.value - rx,
                        navigationEntry: ox
                      }
                    }
                  }
                  return Object.assign(xx, {
                    attribution: Ex
                  })
                })(Ex))
              }), Ex)
          }((xx => {
            var Ex;
            const {
              elementRenderDelay: Hx,
              resourceLoadDelay: Kx,
              resourceLoadDuration: rx,
              timeToFirstByte: vx,
              target: Bx,
              url: ox,
              lcpResourceEntry: fx
            } = xx.attribution, cx = this.buildInitialValues(xx);
            this.addIfPresent(cx, "element_render_delay", Hx), this.addIfPresent(cx, "resource_load_delay", Kx), this.addIfPresent(cx, "resource_load_duration", rx), this.addIfPresent(cx, FK, vx);
            const Tx = this.buildInitialContext(xx);
            this.addIfPresent(Tx, "element", Bx), (null === (Ex = this.webVitalConfig) || void 0 === Ex ? void 0 : Ex.trackAttributionSources) && (this.addIfPresent(Tx, "resource_url", ox), this.addIfPresent(Tx, "resource_delivery_type", null === fx || void 0 === fx ? void 0 : fx.deliveryType), this.addIfPresent(Tx, "resource_initiator_type", null === fx || void 0 === fx ? void 0 : fx.initiatorType)), this.pushMeasurement(cx, Tx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureTTFB() {
          var xx;
          ! function(xx) {
            ! function(xx) {
              let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const Hx = rK(Ex);
              let Kx = HK("TTFB"),
                rx = WH(xx, Kx, nK, Ex.reportAllChanges);
              wK((() => {
                const vx = yH();
                if (vx) {
                  const Bx = vx.responseStart;
                  Kx.value = Math.max(Bx - zH(), 0), Kx.entries = [vx], rx(!0), OH((() => {
                    Kx = HK("TTFB", 0, "back-forward-cache", Kx.navigationId, Kx.navigationInteractionId, Kx.navigationURL, LH()), rx = WH(xx, Kx, nK, Ex.reportAllChanges), rx(!0)
                  })), Hx && KK(["soft-navigation"], (Hx => {
                    Hx.forEach((Hx => {
                      Hx.navigationId && (Kx = HK("TTFB", 0, "soft-navigation", Hx.navigationId, Hx.interactionId, Hx.name, Hx.startTime), Kx.entries = [Hx], rx = WH(xx, Kx, nK, Ex.reportAllChanges), rx(!0))
                    }))
                  }), Ex)
                }
              }))
            }((Ex => {
              xx((xx => {
                const Ex = xx.entries[0];
                let Hx = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: Ex
                };
                if (xx.entries.length && Ex instanceof PerformanceNavigationTiming) {
                  const Kx = Ex.activationStart || 0,
                    rx = Math.max((Ex.workerStart || Ex.fetchStart || 0) - Kx, 0),
                    vx = Math.max(Ex.domainLookupStart - Kx, 0),
                    Bx = Math.max(Ex.connectStart - Kx, 0),
                    ox = Math.max(Ex.connectEnd - Kx, 0);
                  Hx = {
                    waitingDuration: rx,
                    cacheDuration: vx - rx,
                    dnsDuration: Bx - vx,
                    connectionDuration: ox - Bx,
                    requestDuration: xx.value - ox,
                    navigationEntry: Ex
                  }
                }
                return Object.assign(xx, {
                  attribution: Hx
                })
              })(Ex))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((xx => {
            const {
              dnsDuration: Ex,
              connectionDuration: Hx,
              requestDuration: Kx,
              waitingDuration: rx,
              cacheDuration: vx
            } = xx.attribution, Bx = this.buildInitialValues(xx);
            this.addIfPresent(Bx, "dns_duration", Ex), this.addIfPresent(Bx, "connection_duration", Hx), this.addIfPresent(Bx, "request_duration", Kx), this.addIfPresent(Bx, "waiting_duration", rx), this.addIfPresent(Bx, "cache_duration", vx);
            const ox = this.buildInitialContext(xx);
            this.pushMeasurement(Bx, ox)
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
          var Ex;
          const Hx = null !== (Ex = xE("com.grafana.faro.lastNavigationId", Nx)) && void 0 !== Ex ? Ex : VH;
          return {
            id: xx.id,
            rating: xx.rating,
            navigation_type: xx.navigationType,
            navigation_entry_id: Hx
          }
        }
        pushMeasurement(xx, Ex) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: xx
          }, {
            context: Ex
          })
        }
        addIfPresent(xx, Ex, Hx) {
          Hx && (xx[Ex] = Hx)
        }
        addNumberIfDefined(xx, Ex, Hx) {
          void 0 !== Hx && (xx[Ex] = Hx)
        }
      },
      qK = class extends EH {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = HH
        }
        initialize() {
          this.logDebug("Initializing"), new XK(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const gK = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function VK() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const Ex of xx)
        if ("traceparent" === Ex.name) {
          if (!gK.test(Ex.description)) continue;
          const [, xx, Hx] = Ex.description.split("-");
          if (null != xx && null != Hx) return {
            traceId: xx,
            spanId: Hx
          };
          break
        }
    }

    function IK(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: Hx,
        monoNow: Kx
      } = Ex;
      return Math.min(Hx, Hx - (Kx - xx))
    }

    function lK(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [Hx, Kx] of Object.entries(Ex)) {
        const Ex = xx[Hx];
        return null != Ex && (Dx(Kx) ? Kx.includes(Ex) : Ex === Kx)
      }
      return !0
    }

    function yK(xx) {
      const {
        connectEnd: Ex,
        connectStart: Hx,
        decodedBodySize: Kx,
        domainLookupEnd: rx,
        domainLookupStart: vx,
        duration: Bx,
        encodedBodySize: ox,
        fetchStart: fx,
        initiatorType: cx,
        name: Tx,
        nextHopProtocol: px,
        redirectEnd: hx,
        redirectStart: Px,
        renderBlockingStatus: Zx,
        requestStart: jx,
        responseEnd: Yx,
        responseStart: Sx,
        responseStatus: dx,
        secureConnectionStart: Gx,
        transferSize: ux,
        workerStart: ax
      } = xx;
      return {
        name: Tx,
        httpHost: kK(Tx),
        duration: MK(Bx),
        tcpHandshakeTime: MK(Ex - Hx),
        dnsLookupTime: MK(rx - vx),
        tlsNegotiationTime: MK(Ex - Gx),
        responseStatus: MK(dx),
        redirectTime: MK(hx - Px),
        requestTime: MK(Sx - jx),
        responseTime: MK(Yx - Sx),
        fetchTime: MK(Yx - fx),
        serviceWorkerTime: MK(ax > 0 ? fx - ax : 0),
        decodedBodySize: MK(Kx),
        encodedBodySize: MK(ox),
        cacheHitStatus: function() {
          let xx = "fullLoad";
          0 === ux ? Kx > 0 && (xx = "cache") : null != dx ? 304 === dx && (xx = "conditionalFetch") : ox > 0 && ux < ox && (xx = "conditionalFetch");
          return xx
        }(),
        renderBlockingStatus: MK(Zx),
        protocol: px,
        initiatorType: cx,
        visibilityState: document.visibilityState,
        ttfb: MK(Sx - jx),
        transferSize: MK(ux)
      }
    }

    function UK(xx) {
      const {
        activationStart: Ex,
        domComplete: Hx,
        domContentLoadedEventEnd: Kx,
        domContentLoadedEventStart: rx,
        domInteractive: vx,
        fetchStart: Bx,
        loadEventEnd: ox,
        loadEventStart: fx,
        responseStart: cx,
        type: Tx
      } = xx, px = function() {
        var xx;
        return null != (null === (xx = performance.timing) || void 0 === xx ? void 0 : xx.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return TE(TE({}, yK(xx)), {}, {
        pageLoadTime: MK(Hx - Bx),
        documentParsingTime: MK(px ? vx - px : null),
        domProcessingTime: MK(Hx - vx),
        domContentLoadHandlerTime: MK(Kx - rx),
        onLoadTime: MK(ox - fx),
        ttfb: MK(Math.max(cx - (null !== Ex && void 0 !== Ex ? Ex : 0), 0)),
        type: Tx
      })
    }

    function kK(xx) {
      try {
        return new URL(xx).host || VH
      } catch (Ex) {
        return VH
      }
    }

    function MK(xx) {
      return null == xx ? VH : "number" === typeof xx ? Math.round(xx > 0 ? xx : 0).toString() : xx.toString()
    }
    const JK = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function eK(xx, Ex, Hx, Kx, rx, vx, Bx) {
      try {
        var ox = xx[vx](Bx),
          fx = ox.value
      } catch (xx) {
        return void Hx(xx)
      }
      ox.done ? Ex(fx) : Promise.resolve(fx).then(Kx, rx)
    }

    function mK(xx) {
      return function() {
        var Ex = this,
          Hx = arguments;
        return new Promise((function(Kx, rx) {
          var vx = xx.apply(Ex, Hx);

          function Bx(xx) {
            eK(vx, Kx, rx, Bx, ox, "next", xx)
          }

          function ox(xx) {
            eK(vx, Kx, rx, Bx, ox, "throw", xx)
          }
          Bx(void 0)
        }))
      }
    }
    const LK = new dH;
    var OK = class extends EH {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = HH
      }
      initialize() {
        var xx = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let Ex = !1;
        const Hx = () => {
          ! function(xx) {
            if ("complete" === document.readyState) xx();
            else {
              const Ex = () => {
                "complete" === document.readyState && (xx(), document.removeEventListener("readystatechange", Ex))
              };
              document.addEventListener("readystatechange", Ex)
            }
          }(mK((function*() {
            if (Ex) return;
            const Hx = xx.api.pushEvent,
              {
                faroNavigationId: Kx
              } = yield function(xx) {
                let Ex;
                const Hx = new Promise((xx => {
                  Ex = xx
                }));
                return new PerformanceObserver((Hx => {
                  var Kx;
                  const [rx] = Hx.getEntries();
                  if (null == rx || ix(rx.name)) return;
                  const vx = rx.toJSON();
                  let Bx = VK(null === vx || void 0 === vx ? void 0 : vx.serverTiming);
                  const ox = null !== (Kx = xE("com.grafana.faro.lastNavigationId", Nx)) && void 0 !== Kx ? Kx : VH,
                    fx = TE(TE({}, UK(vx)), {}, {
                      faroNavigationId: SE(),
                      faroPreviousNavigationId: ox
                    });
                  EE("com.grafana.faro.lastNavigationId", fx.faroNavigationId, Nx), xx("faro.performance.navigation", fx, void 0, {
                    spanContext: Bx,
                    timestampOverwriteMs: IK(vx.startTime)
                  }), Ex(fx)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), Hx
              }(Hx);
            Ex || null == Kx || function(xx, Ex, Hx, Kx) {
              const rx = Kx.trackResources;
              new PerformanceObserver((Kx => {
                const vx = Kx.getEntries(),
                  Bx = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const ox of vx) {
                  if (ix(ox.name)) continue;
                  null === Hx || void 0 === Hx || Hx.notify({
                    type: "resource"
                  });
                  const Kx = ox.toJSON();
                  let vx = VK(null === Kx || void 0 === Kx ? void 0 : Kx.serverTiming);
                  (null == rx && lK(Kx, JK) || rx) && Ex("faro.performance.resource", TE(TE({}, yK(Kx)), {}, {
                    faroNavigationId: xx,
                    faroResourceId: SE()
                  }), void 0, {
                    spanContext: vx,
                    timestampOverwriteMs: IK(Kx.startTime, Bx)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Kx, Hx, LK, xx.config)
          })))
        };
        this.cancelInitialization = () => {
          Ex = !0, document.removeEventListener("prerenderingchange", Hx)
        }, document.prerendering ? document.addEventListener("prerenderingchange", Hx, {
          once: !0
        }) : Hx()
      }
      destroy() {
        var xx;
        null === (xx = this.cancelInitialization) || void 0 === xx || xx.call(this), this.cancelInitialization = void 0
      }
    };
    const WK = "data-faro-user-action-name",
      iK = WK.replace(/-name$/, "-timeout"),
      zK = 1e3;

    function NK(xx) {
      return `data-${(xx.startsWith("data-")?xx.slice(5):xx).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function CK(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : eE;
      if (void 0 === xx) return Ex;
      let Kx = NaN;
      try {
        Kx = "string" === typeof xx && "" === xx.trim() ? NaN : Number(xx)
      } catch (rx) {}
      return !Number.isFinite(Kx) || Kx <= 0 ? (Hx(`initialActivityTimeout must be a finite number greater than zero; using ${Ex} ms`), Ex) : Kx > 1e3 ? (Hx(`initialActivityTimeout cannot exceed ${zK} ms; clamping to the maximum`), zK) : Kx
    }

    function sK(xx, Ex, Hx) {
      return void 0 !== xx && window.clearTimeout(xx), window.setTimeout((() => {
        Ex()
      }), Hx)
    }

    function xr(xx) {
      return xx.type === SH
    }
    let Er, Hr;

    function Kr() {
      return Er || (Er = new dH), Hr || (Hr = new MutationObserver(((xx, Ex) => {
        Er.notify({
          type: "dom-mutation"
        })
      })), Hr.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), Er
    }
    const rr = "fetch",
      vr = "xhr";
    let Br, or, fr, cr, Tr = !1;

    function pr() {
      if (Br) return Br;

      function xx(xx) {
        Br.notify({
          type: YH,
          request: xx
        })
      }

      function Ex(xx) {
        Br.notify({
          type: SH,
          request: xx
        })
      }
      return Br = new dH, Tr || (! function(xx) {
        let {
          onRequestEnd: Ex,
          onRequestStart: Hx
        } = xx;
        fr || (fr = window.fetch);
        window.fetch = function() {
          var xx, Kx;
          const rx = null !== (xx = zx(arguments[0])) && void 0 !== xx ? xx : "",
            vx = ix(rx),
            Bx = (null !== (Kx = arguments[1]) && void 0 !== Kx ? Kx : {}).method,
            ox = SE();
          return vx || Hx({
            url: rx,
            method: Bx,
            requestId: ox,
            apiType: rr
          }), fr.apply(this, arguments).then((xx => (vx || Ex({
            url: rx,
            method: Bx,
            requestId: ox,
            apiType: rr
          }), xx))).catch((xx => {
            throw vx || Ex({
              url: rx,
              method: Bx,
              requestId: ox,
              apiType: rr
            }), xx
          }))
        }
      }({
        onRequestStart: xx,
        onRequestEnd: Ex
      }), function(xx) {
        let {
          onRequestStart: Ex,
          onRequestEnd: Hx
        } = xx;
        or || (or = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const xx = arguments[1],
            Kx = ix(xx),
            rx = arguments[0],
            vx = SE();
          this.addEventListener("loadstart", (function() {
            Kx || Ex({
              url: xx,
              method: rx,
              requestId: vx,
              apiType: vr
            })
          })), this.addEventListener("load", (function() {
            Kx || Hx({
              url: xx,
              method: rx,
              requestId: vx,
              apiType: vr
            })
          })), this.addEventListener("error", (function() {
            Kx || Hx({
              url: xx,
              method: rx,
              requestId: vx,
              apiType: vr
            })
          })), this.addEventListener("abort", (function() {
            Kx || Hx({
              url: xx,
              method: rx,
              requestId: vx,
              apiType: vr
            })
          })), or.apply(this, arguments)
        }
      }({
        onRequestStart: xx,
        onRequestEnd: Ex
      }), Tr = !0), Br
    }
    let hr, Pr = !1;
    let Zr = function(xx) {
      return xx[xx.Started = 0] = "Started", xx[xx.Halted = 1] = "Halted", xx[xx.Cancelled = 2] = "Cancelled", xx[xx.Ended = 3] = "Ended", xx
    }({});
    var jr = class {
      constructor(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = xx, this.logDebug = Ex, this.initialActivityTimeout = Hx, this.http = pr(), this.dom = Kr(), this.perf = (cr || (cr = new dH), Pr || (hr = LK.subscribe((xx => {
          "resource" === xx.type && cr.notify({
            type: "resource-entry"
          })
        })), Pr = !0), cr), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new dH).merge(this.http, this.dom, this.perf).takeWhile((() => [Zr.Started, Zr.Halted].includes(this.userAction.getState()))).filter((xx => !!(this.userAction.getState() !== Zr.Halted || xr(xx) && this.runningRequests.has(xx.request.requestId)))).subscribe((xx => {
          (function(xx) {
            return xx.type === YH
          })(xx) && this.runningRequests.set(xx.request.requestId, xx.request), xr(xx) && this.runningRequests.delete(xx.request.requestId), xr(xx) ? this.userAction.getState() === Zr.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((xx => [Zr.Ended, Zr.Cancelled].includes(xx))).first().subscribe((() => this.cleanup())), this.startupTid = sK(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === Zr.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === Zr.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = sK(this.haltTid, (() => {
          this.userAction.getState() === Zr.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var xx, Ex;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (xx = this.allMonitorsSub) || void 0 === xx || xx.unsubscribe(), null === (Ex = this.stateSub) || void 0 === Ex || Ex.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(xx) {
        void 0 !== xx && window.clearTimeout(xx)
      }
    };

    function Yr(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eE;
      var Hx;
      const {
        api: Kx,
        config: rx,
        internalLogger: vx
      } = xx, Bx = CK(null === (Hx = rx.userActionsInstrumentation) || void 0 === Hx ? void 0 : Hx.initialActivityTimeout, 100, Ex);
      return {
        processUserEvent: function(xx) {
          var Ex, Hx;
          const vx = null !== (Ex = null === (Hx = rx.userActionsInstrumentation) || void 0 === Hx ? void 0 : Hx.dataAttributeName) && void 0 !== Ex ? Ex : WK,
            Bx = xx.target;
          if (!(Bx instanceof Element)) return;
          const ox = function(xx, Ex) {
              let Hx = xx;
              for (; Hx;) {
                if (Hx.hasAttribute(Ex)) return Hx;
                Hx = Hx.parentElement
              }
              return null
            }(Bx, NK(vx)),
            fx = function(xx, Ex) {
              if (!xx) return;
              const Hx = function(xx) {
                  return NK(xx).slice(5).replace(/-(.)/g, ((xx, Ex) => Ex.toUpperCase()))
                }(Ex),
                Kx = xx.dataset;
              for (const rx in Kx)
                if (rx === Hx) return Kx[rx]
            }(ox, vx);
          if (!ox || !fx) return;
          const cx = function(xx, Ex) {
            const Hx = xx.getAttribute(function(xx) {
              const Ex = NK(xx);
              return Ex.endsWith("-name") ? `${Ex.slice(0,-5)}-timeout` : `${Ex}-timeout`
            }(Ex));
            return null === Hx ? void 0 : Number(Hx)
          }(ox, vx);
          Kx.startUserAction(fx, {}, {
            triggerName: xx.type,
            initialActivityTimeout: cx
          })
        },
        processUserActionStarted: function(xx, Hx) {
          const Kx = xx,
            rx = CK(Hx, Bx, Ex);
          new jr(Kx, vx.debug, rx).attach()
        }
      }
    }
    const Sr = "user_action_start",
      dr = {
        Normal: "normal",
        Critical: "critical"
      };
    var Gr = class {
        constructor() {
          this.buffer = []
        }
        addItem(xx) {
          this.buffer.push(xx)
        }
        flushBuffer(xx) {
          if (wx(xx))
            for (const Ex of this.buffer) xx(Ex);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      ur = class extends dH {
        constructor(xx) {
          let {
            name: Ex,
            parentId: Hx,
            trigger: Kx,
            transports: rx,
            attributes: vx,
            trackUserActionsExcludeItem: Bx,
            importance: ox = dr.Normal,
            pushEvent: fx
          } = xx;
          super(), this.name = Ex, this.attributes = vx, this.id = SE(), this.trigger = Kx, this.parentId = null !== Hx && void 0 !== Hx ? Hx : this.id, this.trackUserActionsExcludeItem = Bx, this.importance = ox, this._pushEvent = fx, this._itemBuffer = new Gr, this._transports = rx, this._state = 0, this._start()
        }
        addItem(xx) {
          return 0 === this._state && (this._itemBuffer.addItem(xx), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = hE(), this._startTimeMono = PE())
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
          const xx = hE(),
            Ex = PE() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((xx => {
            if (function(xx, Ex) {
                return (null === Ex || void 0 === Ex ? void 0 : Ex(xx)) || "measurement" === xx.type && "web-vitals" === xx.payload.type
              }(xx, this.trackUserActionsExcludeItem)) return void this._transports.execute(xx);
            const Ex = CE(CE({}, xx), {}, {
              payload: CE(CE({}, xx.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(Ex)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", CE({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: xx.toString(),
            userActionDuration: Ex.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, IE(this.attributes)), void 0, {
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
    const ar = new dH;

    function Rr(xx, Ex) {
      return !!xx && (0 === (null === xx || void 0 === xx ? void 0 : xx.getState()) && (xx.addItem(Ex), !0))
    }
    var tr = class extends EH {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = HH
        }
        initialize() {
          const {
            processUserEvent: xx,
            processUserActionStarted: Ex
          } = Yr(jx, (xx => this.logWarn(xx)));
          this._processUserEvent = xx, this._processKeydown = Ex => {
            [" ", "Enter"].includes(Ex.key) && xx(Ex)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = ar.subscribe((xx => {
            let {
              type: Hx,
              userAction: Kx,
              initialActivityTimeout: rx
            } = xx;
            "user_action_start" === Hx && Ex(Kx, rx)
          }))
        }
        destroy() {
          var xx;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (xx = this._userActionSub) || void 0 === xx || xx.unsubscribe()
        }
      },
      Ar = class extends EH {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = HH, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(xx) {
          const Ex = {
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
          this.api.pushEvent("securitypolicyviolation", IE(Ex))
        }
      };
    var br = class extends dH {
      constructor(xx, Ex) {
        var Hx, Kx, rx, vx;
        super(), this._tracking = !1, this.eventsObservable = xx, this._options = {
          inactivityMs: null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.inactivityMs) && void 0 !== Hx ? Hx : 100,
          drainTimeoutMs: null !== (Kx = null === Ex || void 0 === Ex ? void 0 : Ex.drainTimeoutMs) && void 0 !== Kx ? Kx : 1e4,
          isOperationStart: null !== (rx = null === Ex || void 0 === Ex ? void 0 : Ex.isOperationStart) && void 0 !== rx ? rx : () => {},
          isOperationEnd: null !== (vx = null === Ex || void 0 === Ex ? void 0 : Ex.isOperationEnd) && void 0 !== vx ? vx : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((xx => {
          var Ex;
          this._lastEventTime = PE(), null === (Ex = this._currentEvents) || void 0 === Ex || Ex.push(xx);
          const Hx = this._options.isOperationStart(xx);
          var Kx;
          Hx && (null === (Kx = this._activeOperations) || void 0 === Kx || Kx.set(Hx, !0));
          const rx = this._options.isOperationEnd(xx);
          var vx;
          rx && (null === (vx = this._activeOperations) || void 0 === vx || vx.delete(rx));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = PE(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let xx;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), xx = this.hasActiveOperations() ? PE() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: xx
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = Qr(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = Qr(this._drainTid, (() => {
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

    function Qr(xx, Ex, Hx) {
      return xx && clearTimeout(xx), xx = setTimeout((() => {
        Ex()
      }), Hx)
    }
    let nr;
    const wr = new Set,
      Dr = new Map;
    let Fr, Xr, qr, gr, Vr, Ir, lr, yr, Ur = !1;
    var kr = class extends EH {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = HH
      }
      initialize() {
        const xx = pr(),
          Ex = Kr(),
          Hx = function() {
            function xx(xx, Ex) {
              const Hx = null !== Ex && void 0 !== Ex ? Ex : location.href;
              Hx !== Xr && (Fr.notify({
                type: "url-change",
                from: Xr,
                to: Hx,
                trigger: xx
              }), Xr = Hx)
            }
            if (Fr || (Fr = new dH, Xr = location.href), !Ur)
              if ("navigation" in window && "NavigateEvent" in window) {
                lr = Ex => {
                  try {
                    const Hx = null === Ex || void 0 === Ex ? void 0 : Ex.destination;
                    (null === Hx || void 0 === Hx ? void 0 : Hx.sameDocument) && "string" === typeof Hx.url && xx("navigate", Hx.url)
                  } catch (Hx) {}
                }, window.navigation.addEventListener("navigate", lr);
                const Ex = window.NavigateEvent;
                Ex && Ex.prototype && "function" === typeof Ex.prototype.intercept && (yr || (yr = Ex.prototype.intercept), Ex.prototype.intercept = function(Ex) {
                  try {
                    const Ex = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      Hx = null === this || void 0 === this ? void 0 : this.destination;
                    Ex && Hx && !1 === Hx.sameDocument && "string" === typeof Hx.url && xx("navigate-intercept", Hx.url)
                  } catch (Hx) {}
                  return yr.call(this, Ex)
                }), Ur = !0
              } else qr || (qr = window.history.pushState), window.history.pushState = function() {
                for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
                const rx = qr.apply(window.history, Hx);
                return xx("pushState"), rx
              }, gr || (gr = window.history.replaceState), window.history.replaceState = function() {
                for (var Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
                const rx = gr.apply(window.history, Hx);
                return xx("replaceState"), rx
              }, Vr = () => xx("popstate"), Ir = () => xx("hashchange"), window.addEventListener("popstate", Vr), window.addEventListener("hashchange", Ir), Ur = !0;
            return Fr
          }(),
          Kx = (rx = ["pointerdown", "keydown"], nr || (nr = new dH), rx.forEach((xx => {
            if (!wr.has(xx)) {
              const Ex = () => {
                nr.notify({
                  type: "interaction",
                  name: xx
                })
              };
              window.addEventListener(xx, Ex), wr.add(xx), Dr.set(xx, Ex)
            }
          })), nr);
        var rx;
        const vx = new br((new dH).merge(xx, Ex, Hx), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: xx => function(xx) {
            return xx.type === YH
          }(xx) ? xx.request.requestId : void 0,
          isOperationEnd: xx => function(xx) {
            return xx.type === SH
          }(xx) ? xx.request.requestId : void 0
        });
        vx.filter((xx => "tracking-ended" === xx.message)).subscribe((xx => {
          var Ex, Hx;
          if ((null === (Ex = xx.events) || void 0 === Ex ? void 0 : Ex.some((xx => "url-change" === xx.type))) && (null === (Hx = xx.events) || void 0 === Hx ? void 0 : Hx.some((xx => "dom-mutation" === xx.type)))) {
            var Kx;
            const Ex = null === (Kx = xx.events) || void 0 === Kx ? void 0 : Kx.find((xx => "url-change" === xx.type));
            jx.api.pushEvent("faro.navigation", {
              fromUrl: null === Ex || void 0 === Ex ? void 0 : Ex.from,
              toUrl: null === Ex || void 0 === Ex ? void 0 : Ex.to,
              sameDocument: String(!0),
              duration: xx.duration
            })
          }
        })), Kx.subscribe((() => {
          vx.startTracking()
        }))
      }
    };

    function Mr() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const Ex = [new tr, new gH, new qK, new KH, new IH, new kr];
      return !1 !== xx.enablePerformanceInstrumentation && Ex.unshift(new OK), !1 !== xx.enableContentSecurityPolicyInstrumentation && Ex.push(new Ar), !1 !== xx.captureConsole && Ex.push(new XH), Ex
    }
    var Jr = Hx(9149);
    let er, mr;

    function Lr() {
      const xx = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return er === xx && mr || (mr = new Jr.UAParser(xx).getResult(), er = xx), mr
    }
    const Or = () => {
        const {
          browser: xx,
          os: Ex,
          ua: Hx
        } = Lr(), {
          name: Kx,
          version: rx
        } = xx, {
          name: vx,
          version: Bx
        } = Ex, ox = navigator.language, fx = Hx.includes("Mobi"), cx = function() {
          if (!Kx || !rx) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Kx && void 0 !== Kx ? Kx : VH,
            version: null !== rx && void 0 !== rx ? rx : VH,
            os: `${null!==vx&&void 0!==vx?vx:VH} ${null!==Bx&&void 0!==Bx?Bx:VH}`,
            userAgent: null !== Hx && void 0 !== Hx ? Hx : VH,
            language: null !== ox && void 0 !== ox ? ox : VH,
            mobile: fx,
            brands: null !== cx && void 0 !== cx ? cx : VH,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      Wr = () => {
        const {
          name: xx,
          version: Ex
        } = Lr().os;
        if (!xx && !Ex) return {};
        const Hx = {};
        return xx && (Hx.name = xx), Ex && (Hx.version = Ex), {
          os: Hx
        }
      };

    function ir(xx) {
      var Ex, Hx, Kx;
      return {
        id: null !== (Ex = null === (Hx = jx.config) || void 0 === Hx || null === (Hx = Hx.sessionTracking) || void 0 === Hx || null === (Kx = Hx.generateSessionId) || void 0 === Kx ? void 0 : Kx.call(Hx)) && void 0 !== Ex ? Ex : SE(),
        attributes: xx
      }
    }
    const zr = () => ({
      sdk: {
        name: "faro-web",
        version: HH
      }
    });
    var Nr = class extends xH {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let Cr = function(xx) {
      return xx.EXCEPTION = "exception", xx.LOG = "log", xx.MEASUREMENT = "measurement", xx.TRACE = "trace", xx.EVENT = "event", xx
    }({});
    const sr = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function xv(xx, Ex) {
      var Hx, Kx;
      if (void 0 === Ex) return xx;
      if (void 0 === xx) return {
        resourceSpans: Ex
      };
      const rx = null === (Hx = xx.resourceSpans) || void 0 === Hx ? void 0 : Hx[0];
      if (void 0 === rx) return xx;
      const vx = (null === rx || void 0 === rx ? void 0 : rx.scopeSpans) || [],
        Bx = (null === Ex || void 0 === Ex || null === (Kx = Ex[0]) || void 0 === Kx ? void 0 : Kx.scopeSpans) || [];
      return CE(CE({}, xx), {}, {
        resourceSpans: [CE(CE({}, rx), {}, {
          scopeSpans: [...vx, ...Bx]
        })]
      })
    }

    function Ev(xx) {
      let Ex = {
        meta: {}
      };
      return void 0 !== xx[0] && (Ex.meta = xx[0].meta), xx.forEach((xx => {
        switch (xx.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const Hx = sr[xx.type],
              Kx = Ex[Hx];
            Ex = CE(CE({}, Ex), {}, {
              [Hx]: void 0 === Kx ? [xx.payload] : [...Kx, xx.payload]
            });
            break
          }
          case "trace":
            Ex = CE(CE({}, Ex), {}, {
              traces: xv(Ex.traces, xx.payload.resourceSpans)
            })
        }
      })), Ex
    }
    var Hv = class extends Nr {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = xx, this.name = "@grafana/faro-web-sdk:transport-console", this.version = HH
      }
      send(xx) {
        var Ex;
        return this.unpatchedConsole[null !== (Ex = this.options.level) && void 0 !== Ex ? Ex : GH.DEBUG]("New event", Ev([xx]))
      }
    };
    const Kv = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      rv = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      vv = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      Bv = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      ov = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      fv = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function cv(xx) {
      let {
        weekday: Ex,
        day: Hx,
        month: Kx,
        year: rx,
        hour: vx,
        minute: Bx,
        second: ox
      } = xx;
      if (rx < 1900 || Hx < 1 || vx > 23 || Bx > 59 || ox > 60) return;
      const fx = 60 === ox,
        cx = new Date(0);
      return cx.setUTCFullYear(rx, Kx, Hx), cx.setUTCHours(vx, Bx, fx ? 59 : ox, 0), cx.getUTCDay() === Ex && cx.getUTCDate() === Hx && cx.getUTCMonth() === Kx && cx.getUTCFullYear() === rx && cx.getUTCHours() === vx && cx.getUTCMinutes() === Bx && cx.getUTCSeconds() === (fx ? 59 : ox) ? cx.getTime() + (fx ? 1e3 : 0) : void 0
    }
    var Tv = class {
      constructor(xx) {
        this.options = xx, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var xx = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const Ex = this.sequence++;
        let Hx = !1;
        return {
          deliver: function() {
            var Hx = mK((function*(Hx) {
              const Kx = xx.options.getNow();
              let rx, vx = 0;
              for (;;) {
                var Bx, ox, fx;
                const cx = xx.options.retry.maxAttempts - vx,
                  Tx = yield xx.runAttempt((() => Hx(cx, xx.unloading)), vx > 0);
                if (vx += Tx.attemptsMade, "success" === Tx.kind) return {
                  kind: "success",
                  attempts: vx,
                  elapsedTimeMs: xx.options.getNow() - Kx
                };
                if (rx = Tx.failure, "terminal" === Tx.kind || xx.unloading) return {
                  kind: "terminal",
                  attempts: vx,
                  elapsedTimeMs: xx.options.getNow() - Kx,
                  failure: rx
                };
                if (vx >= xx.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: vx,
                  elapsedTimeMs: xx.options.getNow() - Kx,
                  failure: rx,
                  reason: "retries-exhausted"
                };
                if (null != Tx.retryAfterMs && Tx.retryAfterMs > xx.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: vx,
                  elapsedTimeMs: xx.options.getNow() - Kx,
                  failure: rx,
                  reason: "retry-after-too-long"
                };
                const px = Math.min(null !== (Bx = Tx.retryAfterMs) && void 0 !== Bx ? Bx : xx.options.retry.initialBackoffMs * Math.pow(xx.options.retry.backoffMultiplier, vx - 1), xx.options.retry.maxBackoffMs);
                if (null === (ox = (fx = xx.options).onRetry) || void 0 === ox || ox.call(fx, px, vx + 1), yield xx.waitForTurn(Ex, px)) {
                  const Ex = xx.options.retry.maxAttempts - vx,
                    rx = yield xx.runAttempt((() => Hx(Ex, !0)));
                  return vx += rx.attemptsMade, {
                    kind: "success" === rx.kind ? "success" : "terminal",
                    attempts: vx,
                    elapsedTimeMs: xx.options.getNow() - Kx,
                    failure: "success" === rx.kind ? void 0 : rx.failure
                  }
                }
              }
            }));
            return function(xx) {
              return Hx.apply(this, arguments)
            }
          }(),
          release: () => {
            Hx || (Hx = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const xx = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const Ex of xx) Ex.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((Hx, Kx) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const Ex = () => {
                this.inProgress--, this.runNextAttempt()
              };
              xx().then((xx => {
                Ex(), Hx(xx)
              }), (xx => {
                Ex(), Kx(xx)
              }))
            },
            isRedelivery: Ex
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const xx = this.options.getNow(),
            Ex = this.attemptQueue.findIndex((Ex => {
              let {
                isRedelivery: Hx
              } = Ex;
              return this.unloading || !Hx || xx >= this.nextSendAt
            }));
          if (Ex < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - xx)));
          const [Hx] = this.attemptQueue.splice(Ex, 1);
          Hx.isRedelivery && !this.unloading && (this.nextSendAt = xx + 1), Hx.run()
        }
      }
      waitForTurn(xx, Ex) {
        const Hx = Math.min(Ex * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((Ex => {
          this.waiting.push({
            sequence: xx,
            readyAt: this.options.getNow() + Hx,
            resolve: Ex
          }), this.waiting.sort(((xx, Ex) => xx.readyAt === Ex.readyAt ? xx.sequence - Ex.sequence : xx.readyAt - Ex.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const xx = this.waiting[0],
          Ex = xx.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const Ex = this.waiting.indexOf(xx);
          Ex >= 0 && this.waiting.splice(Ex, 1), xx.resolve(!1), this.scheduleNext()
        }), Math.max(0, Ex - this.options.getNow()))
      }
    };

    function pv(xx, Ex) {
      if (null == xx) return {};
      var Hx, Kx, rx = function(xx, Ex) {
        if (null == xx) return {};
        var Hx = {};
        for (var Kx in xx)
          if ({}.hasOwnProperty.call(xx, Kx)) {
            if (Ex.includes(Kx)) continue;
            Hx[Kx] = xx[Kx]
          } return Hx
      }(xx, Ex);
      if (Object.getOwnPropertySymbols) {
        var vx = Object.getOwnPropertySymbols(xx);
        for (Kx = 0; Kx < vx.length; Kx++) Hx = vx[Kx], Ex.includes(Hx) || {}.propertyIsEnumerable.call(xx, Hx) && (rx[Hx] = xx[Hx])
      }
      return rx
    }

    function hv(xx) {
      const {
        size: Ex,
        concurrency: Hx
      } = xx, Kx = [];
      let rx = 0;
      const vx = () => {
        if (rx < Hx && Kx.length) {
          const {
            producer: xx,
            resolve: Ex,
            reject: Hx
          } = Kx.shift();
          rx++, xx().then((xx => {
            rx--, vx(), Ex(xx)
          }), (xx => {
            rx--, vx(), Hx(xx)
          }))
        }
      };
      return {
        add: xx => {
          if (Kx.length + rx >= Ex) throw new Error("Task buffer full");
          return new Promise(((Ex, Hx) => {
            Kx.push({
              producer: xx,
              resolve: Ex,
              reject: Hx
            }), vx()
          }))
        }
      }
    }
    const Pv = ["headers"],
      Zv = ["keepalive", "signal"],
      jv = new Set([408, 425, 429, 500, 502, 503, 504]),
      Yv = new Set([429, 503]);
    let Sv = 0,
      dv = 0;
    var Gv = class extends Error {};
    var uv = class extends Nr {
      constructor(xx) {
        var Ex, Hx, Kx, rx, vx, Bx, ox, fx, cx, Tx, px, hx, Px, Zx, jx, Yx, Sx;
        super(), this.options = xx, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = HH, this.pendingCustomSends = 0, this.getNow = null !== (Ex = xx.getNow) && void 0 !== Ex ? Ex : Date.now, this.requestTimeoutMs = null !== (Hx = xx.requestTimeoutMs) && void 0 !== Hx ? Hx : 1e4, this.compressionEnabled = null !== (Kx = xx.requestCompression) && void 0 !== Kx && Kx && "undefined" !== typeof CompressionStream, xx.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new Tv({
          bufferSize: null !== (rx = xx.bufferSize) && void 0 !== rx ? rx : 30,
          concurrency: null !== (vx = xx.concurrency) && void 0 !== vx ? vx : 5,
          retry: {
            maxAttempts: null !== (Bx = null === (ox = xx.retry) || void 0 === ox ? void 0 : ox.maxAttempts) && void 0 !== Bx ? Bx : 3,
            initialBackoffMs: null !== (fx = null !== (cx = null === (Tx = xx.retry) || void 0 === Tx ? void 0 : Tx.initialBackoffMs) && void 0 !== cx ? cx : xx.defaultRateLimitBackoffMs) && void 0 !== fx ? fx : 1e3,
            maxBackoffMs: null !== (px = null === (hx = xx.retry) || void 0 === hx ? void 0 : hx.maxBackoffMs) && void 0 !== px ? px : 3e4,
            backoffMultiplier: null !== (Px = null === (Zx = xx.retry) || void 0 === Zx ? void 0 : Zx.backoffMultiplier) && void 0 !== Px ? Px : 2
          },
          getNow: this.getNow,
          getRandom: null !== (jx = xx.getRandom) && void 0 !== jx ? jx : Math.random,
          onRetry: (xx, Ex) => {
            this.logDebug(`Retrying failed request after ${xx}ms. Attempt ${Ex}.`)
          }
        }), this.customPromiseBuffer = hv({
          size: null !== (Yx = xx.bufferSize) && void 0 !== Yx ? Yx : 30,
          concurrency: null !== (Sx = xx.concurrency) && void 0 !== Sx ? Sx : 5
        }), this.defaultPromiseBuffer = {
          add: xx => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(xx);
            const Ex = this.deliveryQueue.reserve();
            if (!Ex) throw new Error("Task buffer full");
            return this.runBufferedTask(Ex, xx)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (xx => {
          xx.persisted && this.deliveryQueue.resume()
        })))
      }
      send(xx) {
        var Ex = this;
        return mK((function*() {
          const Hx = Ex.promiseBuffer;
          if (Hx !== Ex.defaultPromiseBuffer || Hx.add !== Ex.defaultBufferAdd) {
            Ex.pendingCustomSends++;
            try {
              yield Hx.add((() => Ex.deliver(xx)))
            } catch (Kx) {
              Ex.logError("Permanent delivery failure", {
                error: Kx,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              Ex.pendingCustomSends--
            }
          } else yield Ex.deliver(xx)
        }))()
      }
      runBufferedTask(xx, Ex) {
        return mK((function*() {
          let Hx;
          try {
            return yield xx.deliver(mK((function*() {
              return Hx = yield Ex(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), Hx
          } finally {
            xx.release()
          }
        }))()
      }
      deliver(xx) {
        var Ex = this;
        return mK((function*() {
          const Hx = Ex.deliveryQueue.reserve();
          if (Hx) try {
            const Kx = yield Ex.prepareRequest(xx), rx = yield Hx.deliver(((xx, Hx) => Ex.performAttempt(Kx, xx, Hx)));
            "terminal" === rx.kind && Ex.logError("retries-exhausted" === rx.reason ? "Delivery retries exhausted" : "Permanent delivery failure", TE(TE({}, rx.failure), {}, {
              reason: rx.reason,
              attempts: rx.attempts,
              elapsedTimeMs: rx.elapsedTimeMs
            }))
          } catch (Kx) {
            Ex.logError("Permanent delivery failure", {
              error: Kx,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            Hx.release()
          } else Ex.logError("Permanent delivery failure", {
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
        var Ex = this;
        return mK((function*() {
          var Hx, Kx;
          const rx = Ev(xx),
            vx = null === (Hx = rx.meta.session) || void 0 === Hx ? void 0 : Hx.id,
            Bx = JSON.stringify(rx),
            ox = null !== (Kx = Ex.options.requestOptions) && void 0 !== Kx ? Kx : {},
            {
              headers: fx = {}
            } = ox,
            cx = pv(ox, Pv),
            {
              keepalive: Tx,
              signal: px
            } = cx,
            hx = pv(cx, Zv),
            Px = {};
          for (const [xx, Ex] of Object.entries(fx)) Px[xx] = "function" === typeof Ex ? yield Ex(): Ex;
          let Zx = Bx,
            jx = function(xx) {
              return "undefined" === typeof TextEncoder ? xx.length : (new TextEncoder).encode(xx).byteLength
            }(Bx);
          const Yx = {};
          return Ex.compressionEnabled && (Zx = yield Ex.compress(Bx), jx = Zx.size, Yx["Content-Encoding"] = "gzip"), {
            bodySize: jx,
            sessionId: vx,
            requestInit: TE({
              method: "POST",
              headers: TE(TE(TE(TE(TE({
                "Content-Type": "application/json"
              }, Yx), Px), Ex.options.apiKey ? {
                "x-api-key": Ex.options.apiKey
              } : {}), vx ? {
                "x-faro-session-id": vx
              } : {}), {}, {
                "Idempotency-Key": SE(20)
              }),
              body: Zx
            }, hx)
          }
        }))()
      }
      performAttempt(xx, Ex, Hx) {
        var Kx = this;
        return mK((function*() {
          var rx;
          const vx = null === (rx = Kx.options.requestOptions) || void 0 === rx ? void 0 : rx.signal;
          if (null === vx || void 0 === vx ? void 0 : vx.aborted) return {
            kind: "terminal",
            failure: {
              error: vx.reason
            },
            attemptsMade: 0
          };
          let Bx = 0;
          try {
            var ox;
            const rx = yield Kx.fetchWithKeepaliveFallback(xx.requestInit, xx.bodySize, !!Hx || (null === (ox = Kx.options.requestOptions) || void 0 === ox ? void 0 : ox.keepalive), Ex, (() => Bx++));
            if (Kx.handleResponse(rx, xx.sessionId), rx.status >= 200 && rx.status < 300) return {
              kind: "success",
              attemptsMade: Bx
            };
            const vx = {
              status: rx.status
            };
            return !jv.has(rx.status) || Hx ? {
              kind: "terminal",
              failure: vx,
              attemptsMade: Bx
            } : {
              kind: "retry",
              failure: vx,
              attemptsMade: Bx,
              retryAfterMs: Yv.has(rx.status) ? Kx.getRetryAfterDelayMs(rx) : void 0
            }
          } catch (fx) {
            const xx = {
              error: fx
            };
            return (null === vx || void 0 === vx ? void 0 : vx.aborted) || !Kx.isFetchNetworkError(fx) || Hx ? {
              kind: "terminal",
              failure: xx,
              attemptsMade: Bx
            } : {
              kind: "retry",
              failure: xx,
              attemptsMade: Bx
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(xx, Ex, Hx, Kx, rx) {
        var vx = this;
        return mK((function*() {
          const Bx = vx.getNow(),
            ox = vx.reserveKeepalive(Ex, Hx);
          try {
            return yield vx.fetchWithTimeout(TE(TE({}, xx), {}, {
              keepalive: ox.keepalive
            }), vx.requestTimeoutMs, rx)
          } catch (cx) {
            var fx;
            if (ox.keepalive && Kx > 1 && vx.isFetchNetworkError(cx) && !(cx instanceof Gv) && !(null === (fx = vx.options.requestOptions) || void 0 === fx || null === (fx = fx.signal) || void 0 === fx ? void 0 : fx.aborted)) {
              vx.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const Ex = vx.requestTimeoutMs - (vx.getNow() - Bx);
              return vx.fetchWithTimeout(TE(TE({}, xx), {}, {
                keepalive: !1
              }), Ex, rx)
            }
            throw cx
          } finally {
            ox.release()
          }
        }))()
      }
      fetchWithTimeout(xx, Ex, Hx) {
        var Kx = this;
        return mK((function*() {
          var rx;
          const vx = null === (rx = Kx.options.requestOptions) || void 0 === rx ? void 0 : rx.signal;
          if (Kx.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return Hx(), fetch(Kx.options.url, TE(TE({}, xx), {}, {
            signal: vx
          }));
          if (Ex <= 0) throw new Gv("Request timed out");
          const Bx = new AbortController,
            ox = () => Bx.abort(null === vx || void 0 === vx ? void 0 : vx.reason);
          null === vx || void 0 === vx || vx.addEventListener("abort", ox, {
            once: !0
          });
          let fx = !1;
          const cx = setTimeout((() => {
            fx = !0, Bx.abort()
          }), Ex);
          try {
            return Hx(), yield fetch(Kx.options.url, TE(TE({}, xx), {}, {
              signal: Bx.signal
            }))
          } catch (Tx) {
            if (fx && !(null === vx || void 0 === vx ? void 0 : vx.aborted)) throw new Gv("Request timed out");
            throw Tx
          } finally {
            clearTimeout(cx), null === vx || void 0 === vx || vx.removeEventListener("abort", ox)
          }
        }))()
      }
      getRetryAfterDelayMs(xx) {
        const Ex = xx.headers.get("Retry-After");
        if (!Ex) return;
        if (/^\d+$/.test(Ex)) {
          const xx = 1e3 * Number(Ex);
          return Number.isFinite(xx) ? xx : Number.POSITIVE_INFINITY
        }
        const Hx = this.getNow(),
          Kx = function(xx, Ex) {
            const Hx = Kv.exec(xx);
            if (Hx) {
              const [, xx, Ex, Kx, rx, vx, Bx, ox] = Hx;
              return cv({
                weekday: Bv.indexOf(xx),
                day: Number(Ex),
                month: fv.indexOf(Kx),
                year: Number(rx),
                hour: Number(vx),
                minute: Number(Bx),
                second: Number(ox)
              })
            }
            const Kx = rv.exec(xx);
            if (Kx) {
              const [, xx, Hx, Bx, ox, fx, cx, Tx] = Kx, px = new Date(Ex);
              if (Number.isNaN(px.getTime())) return;
              const hx = px.getUTCFullYear();
              let Px = 100 * Math.floor(hx / 100) + Number(ox);
              Px < hx && (Px += 100);
              const Zx = fv.indexOf(Bx),
                jx = {
                  month: Zx,
                  day: Number(Hx),
                  hour: Number(fx),
                  minute: Number(cx),
                  second: Number(Tx),
                  millisecond: 0
                },
                Yx = {
                  month: px.getUTCMonth(),
                  day: px.getUTCDate(),
                  hour: px.getUTCHours(),
                  minute: px.getUTCMinutes(),
                  second: px.getUTCSeconds(),
                  millisecond: px.getUTCMilliseconds()
                };
              return (Px > hx + 50 || Px === hx + 50 && (vx = Yx, ((rx = jx).month - vx.month || rx.day - vx.day || rx.hour - vx.hour || rx.minute - vx.minute || rx.second - vx.second || rx.millisecond - vx.millisecond) > 0)) && (Px -= 100), cv({
                weekday: ov.indexOf(xx),
                day: Number(Hx),
                month: Zx,
                year: Px,
                hour: Number(fx),
                minute: Number(cx),
                second: Number(Tx)
              })
            }
            var rx, vx;
            const Bx = vv.exec(xx);
            if (!Bx) return;
            const [, ox, fx, cx, Tx, px, hx, Px, Zx] = Bx;
            return cv({
              weekday: Bv.indexOf(ox),
              day: Number(null !== cx && void 0 !== cx ? cx : Tx),
              month: fv.indexOf(fx),
              year: Number(Zx),
              hour: Number(px),
              minute: Number(hx),
              second: Number(Px)
            })
          }(Ex, Hx);
        return null == Kx ? void 0 : Math.max(0, Kx - Hx)
      }
      reserveKeepalive(xx, Ex) {
        if (!1 === Ex || xx > 6e4 || Sv + xx > 6e4 || dv >= 9) return {
          keepalive: !1,
          release: eE
        };
        Sv += xx, dv++;
        let Hx = !1;
        return {
          keepalive: !0,
          release: () => {
            Hx || (Hx = !0, Sv -= xx, dv--)
          }
        }
      }
      handleResponse(xx, Ex) {
        202 === xx.status && "invalid" === xx.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), Ex), xx.text().catch(eE)
      }
      isFetchNetworkError(xx) {
        return xx instanceof TypeError || xx instanceof Gv || xx instanceof DOMException && "AbortError" === xx.name
      }
      compress(xx) {
        return mK((function*() {
          const Ex = [],
            Hx = new ReadableStream({
              start(Ex) {
                Ex.enqueue((new TextEncoder).encode(xx)), Ex.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: xx,
              value: Kx
            } = yield Hx.read();
            if (xx) return new Blob(Ex);
            Ex.push(Kx)
          }
        }))()
      }
      extendFaroSession(xx, Ex, Hx) {
        var Kx, rx;
        const vx = xx.sessionTracking;
        if (!(null === vx || void 0 === vx ? void 0 : vx.enabled)) return void Ex("Session expired.");
        const {
          fetchUserSession: Bx,
          storeUserSession: ox
        } = JE(vx), fx = null === (Kx = this.metas.value.session) || void 0 === Kx ? void 0 : Kx.id, cx = null === (rx = Bx()) || void 0 === rx ? void 0 : rx.sessionId;
        Hx && Hx === fx && Hx === cx ? (DE({
          fetchUserSession: Bx,
          storeUserSession: ox
        })({
          forceSessionExtend: !0
        }), Ex("Session expired; created new session.")) : Ex("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const av = () => {
      const xx = window.k6;
      return {
        k6: TE({
          isK6Browser: !0
        }, (null === xx || void 0 === xx ? void 0 : xx.testRunId) && {
          testRunId: null === xx || void 0 === xx ? void 0 : xx.testRunId
        })
      }
    };
    let Rv, tv;

    function Av() {
      let {
        generatePageId: xx,
        initialPageMeta: Ex
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const Hx = location.href;
        return wx(xx) && Rv !== Hx && (Rv = Hx, tv = xx(location)), {
          page: TE(TE({
            url: Hx
          }, tv ? {
            id: tv
          } : {}), Ex)
        }
      }
    }

    function bv() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sE,
        Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Hx = LE;
      return Ex > 0 && (Hx.error = Ex >= 1 ? function() {
        for (var Ex = arguments.length, Kx = new Array(Ex), rx = 0; rx < Ex; rx++) Kx[rx] = arguments[rx];
        xx.error(`${Hx.prefix}\n`, ...Kx)
      } : eE, Hx.warn = Ex >= 2 ? function() {
        for (var Ex = arguments.length, Kx = new Array(Ex), rx = 0; rx < Ex; rx++) Kx[rx] = arguments[rx];
        xx.warn(`${Hx.prefix}\n`, ...Kx)
      } : eE, Hx.info = Ex >= 3 ? function() {
        for (var Ex = arguments.length, Kx = new Array(Ex), rx = 0; rx < Ex; rx++) Kx[rx] = arguments[rx];
        xx.info(`${Hx.prefix}\n`, ...Kx)
      } : eE, Hx.debug = Ex >= 4 ? function() {
        for (var Ex = arguments.length, Kx = new Array(Ex), rx = 0; rx < Ex; rx++) Kx[rx] = arguments[rx];
        xx.debug(`${Hx.prefix}\n`, ...Kx)
      } : eE), Hx
    }
    const Qv = "faro",
      nv = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      wv = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function Dv(xx) {
      var Ex, Hx, rx, vx, Bx, ox;
      const fx = [],
        Tx = bv(xx.unpatchedConsole, xx.internalLoggerLevel);
      xx.transports ? ((xx.url || xx.apiKey) && Tx.error('if "transports" is defined, "url" and "apiKey" should not be defined'), fx.push(...xx.transports)) : xx.url ? fx.push(new uv({
        url: xx.url,
        apiKey: xx.apiKey,
        requestCompression: xx.requestCompression
      })) : Tx.error('either "url" or "transports" must be defined');
      const {
        dedupe: px = !0,
        eventDomain: hx = Kx,
        globalObjectKey: Px = Qv,
        instrumentations: Zx = Mr(),
        internalLoggerLevel: jx = OE,
        isolate: Yx = !1,
        logArgsSerializer: Sx = FH,
        metas: dx = Xv(xx),
        paused: Gx = !1,
        preventGlobalExposure: ux = !1,
        unpatchedConsole: ax = sE,
        url: Rx,
        experimental: tx
      } = xx, Ax = pv(xx, wv), bx = null !== (Ex = null === tx || void 0 === tx ? void 0 : tx.trackNavigation) && void 0 !== Ex && Ex, Qx = {
        dataAttributeName: NK(null !== (Hx = null === (rx = xx.userActionsInstrumentation) || void 0 === rx ? void 0 : rx.dataAttributeName) && void 0 !== Hx ? Hx : WK),
        excludeItem: null === (vx = xx.userActionsInstrumentation) || void 0 === vx ? void 0 : vx.excludeItem,
        initialActivityTimeout: CK(null === (Bx = xx.userActionsInstrumentation) || void 0 === Bx ? void 0 : Bx.initialActivityTimeout, 100, (xx => Tx.warn(xx)))
      };
      return TE(TE({}, Ax), {}, {
        batching: TE(TE({}, nv), xx.batching),
        dedupe: px,
        globalObjectKey: Px,
        instrumentations: Fv(Zx, xx),
        internalLoggerLevel: jx,
        isolate: Yx,
        logArgsSerializer: Sx,
        metas: dx,
        parseStacktrace: jH,
        paused: Gx,
        preventGlobalExposure: ux,
        transports: fx,
        unpatchedConsole: ax,
        eventDomain: hx,
        ignoreUrls: [...null !== (ox = xx.ignoreUrls) && void 0 !== ox ? ox : [], ...Rx ? [Rx] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: TE(TE(TE({}, cx), xx.sessionTracking), qv({
          trackGeolocation: xx.trackGeolocation,
          sessionTracking: xx.sessionTracking
        })),
        userActionsInstrumentation: Qx,
        experimental: {
          trackNavigation: bx
        }
      })
    }

    function Fv(xx, Ex) {
      let {
        experimental: Hx
      } = Ex;
      var Kx;
      const rx = null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.trackNavigation) && void 0 !== Kx && Kx;
      return xx.filter((xx => !("@grafana/faro-web-sdk:instrumentation-navigation" === xx.name && !rx)))
    }

    function Xv(xx) {
      var Ex, Hx, Kx;
      const {
        page: rx,
        generatePageId: vx
      } = null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.pageTracking) && void 0 !== Ex ? Ex : {}, Bx = [Or, Wr, Av({
        generatePageId: vx,
        initialPageMeta: rx
      }), ...null !== (Hx = xx.metas) && void 0 !== Hx ? Hx : [], zr];
      return nx(null === (Kx = window) || void 0 === Kx ? void 0 : Kx.k6) ? [...Bx, av] : Bx
    }

    function qv(xx) {
      let {
        trackGeolocation: Ex,
        sessionTracking: Hx
      } = xx;
      var Kx;
      const rx = {};
      return bx(Ex) && (rx.geoLocationTrackingEnabled = Ex), Ox(rx) ? {} : {
        session: TE(TE({}, null !== (Kx = null === Hx || void 0 === Hx ? void 0 : Hx.session) && void 0 !== Kx ? Kx : {}), {}, {
          overrides: rx
        })
      }
    }
    const gv = new WeakSet;

    function Vv(xx) {
      return gv.add(xx), xx
    }

    function Iv(xx, Ex) {
      if (xx.capture) return Vv(xx.capture(Ex));
      const Hx = Vv(xx.value);
      return null === Ex || void 0 === Ex || Ex(), Hx
    }

    function lv(xx) {
      const Ex = `__faroBundleId_${xx}`,
        Hx = null === Tx || void 0 === Tx ? void 0 : Tx[Ex];
      if ("string" === typeof Hx && "" !== Hx) return Hx;
      const Kx = "undefined" !== typeof window ? window[Ex] : void 0;
      return "string" === typeof Kx && "" !== Kx ? Kx : void 0
    }

    function yv(xx) {
      var Ex, Hx;
      const Kx = xx.config.app.name,
        rx = Kx ? function(xx) {
          return null === Tx || void 0 === Tx ? void 0 : Tx[`__faroGitHash_${xx}`]
        }(Kx) : void 0,
        vx = {
          sdk: {
            version: HH,
            name: "faro"
          },
          app: CE({
            bundleId: Kx && lv(Kx)
          }, void 0 !== rx ? {
            gitHash: rx
          } : {})
        },
        Bx = null === (Ex = xx.config.sessionTracking) || void 0 === Ex ? void 0 : Ex.session;
      Bx && xx.api.setSession(Bx), xx.config.app && (vx.app = CE(CE({}, xx.config.app), vx.app)), xx.config.user && (vx.user = xx.config.user), xx.config.view && (vx.view = xx.config.view), xx.metas.add(vx, ...null !== (Hx = xx.config.metas) && void 0 !== Hx ? Hx : [])
    }
    var Uv = class {
      constructor(xx, Ex) {
        var Hx, Kx;
        this.signalBuffer = [], this.itemLimit = null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.itemLimit) && void 0 !== Hx ? Hx : 50, this.sendTimeout = null !== (Kx = null === Ex || void 0 === Ex ? void 0 : Ex.sendTimeout) && void 0 !== Kx ? Kx : 250, this.paused = (null === Ex || void 0 === Ex ? void 0 : Ex.paused) || !1, this.sendFn = xx, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const Ex = new Map;
        return xx.forEach((xx => {
          const Hx = JSON.stringify(xx.meta);
          let Kx = Ex.get(Hx);
          Kx = void 0 === Kx ? [xx] : [...Kx, xx], Ex.set(Hx, Kx)
        })), Array.from(Ex.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const xx = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(xx).forEach(this.sendFn)
        } catch (Ex) {
          throw this.signalBuffer = [...xx, ...this.signalBuffer], this.trimBufferToLimit(), Ex
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function kv(xx, Ex, Hx, Kx) {
      var rx;
      Ex.debug("Initializing transports");
      const vx = [];
      let Bx = [];
      const ox = xx => {
        let Ex = xx;
        for (const Kx of Bx) {
          const xx = Ex.map(Kx).filter(Boolean);
          if (0 === xx.length) return [];
          Ex = Mv(xx, Hx)
        }
        return Ex
      };
      let fx;
      (null === (rx = Hx.batching) || void 0 === rx ? void 0 : rx.enabled) && (fx = new Uv((xx => {
        const Hx = ox(xx);
        if (0 !== Hx.length)
          for (const Kx of vx) Ex.debug(`Transporting item using ${Kx.name}\n`, Hx), Kx.isBatched() && Kx.send(Hx)
      }), {
        sendTimeout: Hx.batching.sendTimeout,
        itemLimit: Hx.batching.itemLimit,
        paused: Hx.paused
      }));
      return {
        add: function() {
          Ex.debug("Adding transports");
          for (var rx = arguments.length, Bx = new Array(rx), ox = 0; ox < rx; ox++) Bx[ox] = arguments[ox];
          Bx.forEach((rx => {
            Ex.debug(`Adding "${rx.name}" transport`), vx.some((xx => xx === rx)) ? Ex.warn(`Transport ${rx.name} is already added`) : (rx.unpatchedConsole = xx, rx.internalLogger = Ex, rx.config = Hx, rx.metas = Kx, vx.push(rx))
          }))
        },
        addBeforeSendHooks: function() {
          Ex.debug("Adding beforeSendHooks\n", Bx);
          for (var xx = arguments.length, Hx = new Array(xx), Kx = 0; Kx < xx; Kx++) Hx[Kx] = arguments[Kx];
          Hx.forEach((xx => {
            xx && Bx.push(xx)
          }))
        },
        getBeforeSendHooks: () => [...Bx],
        execute: xx => {
          var rx;
          if (!Hx.paused && kE(Kx).shouldCapture()) {
            if (px = xx.meta, !gv.has(px)) {
              var Bx, cx, Tx;
              const Ex = null === (Bx = Kx.value.session) || void 0 === Bx ? void 0 : Bx.id,
                rx = Iv(Kx);
              if (Hx.paused) return;
              const vx = CE({}, xx.meta);
              (null === (cx = vx.session) || void 0 === cx ? void 0 : cx.id) === Ex && (null === (Tx = rx.session) || void 0 === Tx ? void 0 : Tx.id) !== Ex && (void 0 === rx.session ? delete vx.session : vx.session = rx.session), xx = CE(CE({}, xx), {}, {
                meta: Vv(vx)
              })
            }
            var px;
            (null === (rx = Hx.batching) || void 0 === rx ? void 0 : rx.enabled) && (null === fx || void 0 === fx || fx.addItem(xx)), (xx => {
              var Kx;
              if ((null === (Kx = Hx.batching) || void 0 === Kx ? void 0 : Kx.enabled) && vx.every((xx => xx.isBatched()))) return;
              const [rx] = ox([xx]);
              if (void 0 !== rx)
                for (const ox of vx) {
                  var Bx;
                  Ex.debug(`Transporting item using ${ox.name}\n`, rx), ox.isBatched() ? (null === (Bx = Hx.batching) || void 0 === Bx ? void 0 : Bx.enabled) || ox.send([rx]) : ox.send(rx)
                }
            })(xx)
          }
        },
        isPaused: () => Hx.paused,
        pause: () => {
          Ex.debug("Pausing transports"), null === fx || void 0 === fx || fx.pause(), Hx.paused = !0
        },
        remove: function() {
          Ex.debug("Removing transports");
          for (var xx = arguments.length, Hx = new Array(xx), Kx = 0; Kx < xx; Kx++) Hx[Kx] = arguments[Kx];
          Hx.forEach((xx => {
            Ex.debug(`Removing "${xx.name}" transport`);
            const Hx = vx.indexOf(xx); - 1 !== Hx ? vx.splice(Hx, 1) : Ex.warn(`Transport "${xx.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var xx = arguments.length, Hx = new Array(xx), Kx = 0; Kx < xx; Kx++) Hx[Kx] = arguments[Kx];
          Ex.debug("Removing beforeSendHooks"), Bx = Bx.filter((xx => !Hx.includes(xx)))
        },
        get transports() {
          return [...vx]
        },
        unpause: () => {
          Ex.debug("Unpausing transports"), null === fx || void 0 === fx || fx.start(), Hx.paused = !1
        }
      }
    }

    function Mv(xx, Ex) {
      if (Ex.preserveOriginalError)
        for (const Hx of xx) "exception" === Hx.type && delete Hx.payload.originalError;
      return xx
    }
    let Jv = sE;

    function ev(xx) {
      var Ex;
      return Jv = null !== (Ex = xx.unpatchedConsole) && void 0 !== Ex ? Ex : Jv, Jv
    }
    let mv, Lv = LE;

    function Ov(xx, Ex) {
      return Lv = bv(xx, Ex.internalLoggerLevel), Lv
    }

    function Wv(xx) {
      let {
        internalLogger: Ex,
        config: Hx,
        metas: Kx,
        transports: rx,
        tracesApi: vx,
        userActionsApi: Bx
      } = xx;
      var ox;
      Ex.debug("Initializing exceptions API");
      let fx = null;
      mv = null !== (ox = Hx.parseStacktrace) && void 0 !== ox ? ox : mv;
      const cx = xx => {
          Ex.debug("Changing stacktrace parser"), mv = null !== xx && void 0 !== xx ? xx : mv
        },
        {
          ignoreErrors: Tx = [],
          preserveOriginalError: px
        } = Hx;
      return cx(Hx.parseStacktrace), {
        changeStacktraceParser: cx,
        getStacktraceParser: () => mv,
        pushError: function(xx) {
          let {
            skipDedupe: ox,
            stackFrames: cx,
            type: hx,
            context: Px,
            spanContext: Zx,
            timestampOverwriteMs: jx,
            originalError: Yx,
            fingerprint: Sx,
            fatal: dx
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(xx, Ex) {
              const {
                message: Hx,
                name: Kx,
                stack: rx
              } = Ex;
              return vx = xx, Bx = Hx + " " + Kx + " " + rx, vx.some((xx => Rx(xx) ? Bx.includes(xx) : !!Bx.match(xx)));
              var vx, Bx
            }(Tx, null !== Yx && void 0 !== Yx ? Yx : xx)) try {
            var Gx, ux;
            if (!kE(Kx).shouldCapture()) return;
            const Tx = IE(CE(CE({}, function(xx) {
                let Ex = xx.cause;
                lx(Ex) ? Ex = xx.cause.toString() : null !== Ex && (nx(xx.cause) || Dx(xx.cause)) ? Ex = VE(xx.cause) : null != Ex && (Ex = xx.cause.toString());
                return null == Ex ? {} : {
                  cause: Ex
                }
              }(null !== Yx && void 0 !== Yx ? Yx : xx)), null !== Px && void 0 !== Px ? Px : {})),
              Rx = CE(CE(CE(CE({
                type: hx || xx.name || "Error",
                value: xx.message,
                timestamp: jx ? jE(jx) : ZE(),
                trace: Zx ? {
                  trace_id: Zx.traceId,
                  span_id: Zx.spanId
                } : vx.getTraceContext()
              }, Ox(Tx) ? {} : {
                context: Tx
              }), px ? {
                originalError: Yx
              } : {}), Sx ? {
                fingerprint: Sx
              } : {}), void 0 !== dx ? {
                fatal: dx
              } : {});
            cx = null !== (Gx = cx) && void 0 !== Gx ? Gx : xx.stack ? null === mv || void 0 === mv ? void 0 : mv(xx).frames : void 0, (null === cx || void 0 === cx ? void 0 : cx.length) && (Rx.stacktrace = {
              frames: cx
            });
            const tx = {
              type: Rx.type,
              value: Rx.value,
              stacktrace: Rx.stacktrace,
              context: Rx.context,
              fingerprint: Rx.fingerprint,
              fatal: null !== (ux = Rx.fatal) && void 0 !== ux && ux
            };
            if (!ox && Hx.dedupe && !ax(fx) && dE(tx, fx)) return void Ex.debug("Skipping error push because it is the same as the last one\n", Rx);
            const Ax = fx,
              bx = Iv(Kx);
            if (fx !== Ax && !ox && Hx.dedupe && dE(tx, fx)) return;
            fx = tx;
            const Qx = {
              meta: bx,
              payload: Rx,
              type: "exception"
            };
            Ex.debug("Pushing exception\n", Qx), Rr(Bx.getActiveUserAction(), Qx) || rx.execute(Qx)
          } catch (tx) {
            Ex.error("Error pushing event", tx)
          }
        }
      }
    }

    function iv(xx, Ex, Hx, Kx, rx) {
      Ex.debug("Initializing API");
      let vx = null;
      const Bx = function(xx) {
          let {
            transports: Ex,
            internalLogger: Hx,
            config: Kx,
            pushEvent: rx
          } = xx;
          var vx;
          const Bx = null === (vx = Kx.userActionsInstrumentation) || void 0 === vx ? void 0 : vx.excludeItem;
          let ox;
          const fx = () => ox;
          return {
            startUserAction: (xx, Kx, vx) => {
              if (void 0 === fx()) {
                const Hx = new ur({
                  name: xx,
                  transports: Ex,
                  attributes: Kx,
                  trigger: (null === vx || void 0 === vx ? void 0 : vx.triggerName) || "faroApiCall",
                  importance: (null === vx || void 0 === vx ? void 0 : vx.importance) || dr.Normal,
                  trackUserActionsExcludeItem: Bx,
                  pushEvent: rx
                });
                return Hx.filter((xx => [3, 2].includes(xx))).first().subscribe((() => {
                  ox = void 0
                })), ar.notify({
                  type: Sr,
                  userAction: Hx,
                  initialActivityTimeout: null === vx || void 0 === vx ? void 0 : vx.initialActivityTimeout
                }), ox = Hx, ox
              }
              Hx.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: fx
          }
        }({
          transports: rx,
          config: Hx,
          internalLogger: Ex,
          pushEvent: (xx, Hx, Kx, rx) => {
            vx ? vx(xx, Hx, Kx, rx) : Ex.warn("pushEventImpl is not initialized. Event dropped:", {
              name: xx,
              attributes: Hx,
              domain: Kx,
              options: rx
            })
          }
        }),
        ox = function(xx, Ex, Hx, Kx, rx) {
          let vx;
          return Ex.debug("Initializing traces API"), {
            getOTEL: () => vx,
            getTraceContext: () => {
              const xx = null === vx || void 0 === vx ? void 0 : vx.trace.getSpanContext(vx.context.active());
              return xx ? {
                trace_id: xx.traceId,
                span_id: xx.spanId
              } : void 0
            },
            initOTEL: (xx, Hx) => {
              Ex.debug("Initializing OpenTelemetry"), vx = {
                trace: xx,
                context: Hx
              }
            },
            isOTELInitialized: () => !!vx,
            pushTraces: xx => {
              try {
                if (!kE(Kx).shouldCapture()) return;
                const Hx = {
                  type: "trace",
                  payload: xx,
                  meta: Iv(Kx)
                };
                Ex.debug("Pushing trace\n", Hx), rx.execute(Hx)
              } catch (Hx) {
                Ex.error("Error pushing trace\n", Hx)
              }
            }
          }
        }(0, Ex, 0, Kx, rx),
        fx = {
          unpatchedConsole: xx,
          internalLogger: Ex,
          userActionsApi: Bx,
          config: Hx,
          metas: Kx,
          transports: rx,
          tracesApi: ox
        },
        cx = function(xx) {
          let {
            internalLogger: Ex,
            config: Hx,
            metas: Kx,
            transports: rx,
            tracesApi: vx,
            userActionsApi: Bx
          } = xx, ox = null;
          return {
            pushEvent: function(xx, fx, cx) {
              let {
                skipDedupe: Tx,
                spanContext: px,
                timestampOverwriteMs: hx,
                customPayloadTransformer: Px = xx => xx
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!kE(Kx).shouldCapture()) return;
                const Zx = IE(fx),
                  jx = Px({
                    name: xx,
                    domain: null !== cx && void 0 !== cx ? cx : Hx.eventDomain,
                    attributes: Ox(Zx) ? void 0 : Zx,
                    timestamp: hx ? jE(hx) : ZE(),
                    trace: px ? {
                      trace_id: px.traceId,
                      span_id: px.spanId
                    } : vx.getTraceContext()
                  }),
                  Yx = {
                    name: jx.name,
                    attributes: jx.attributes,
                    domain: jx.domain
                  };
                if (!Tx && Hx.dedupe && !ax(ox) && dE(Yx, ox)) return void Ex.debug("Skipping event push because it is the same as the last one\n", jx);
                const Sx = ox,
                  dx = Iv(Kx);
                if (ox !== Sx && !Tx && Hx.dedupe && dE(Yx, ox)) return;
                ox = Yx;
                const Gx = {
                  meta: dx,
                  payload: jx,
                  type: "event"
                };
                Ex.debug("Pushing event\n", Gx), Rr(Bx.getActiveUserAction(), Gx) || rx.execute(Gx)
              } catch (Zx) {
                Ex.error("Error pushing event", Zx)
              }
            }
          }
        }(fx);
      return vx = cx.pushEvent, CE(CE(CE(CE(CE(CE(CE({}, ox), Wv(fx)), function(xx) {
        let Ex, Hx, Kx, rx, {
          internalLogger: vx,
          metas: Bx
        } = xx;
        vx.debug("Initializing meta API");
        const ox = xx => {
            Hx && Bx.remove(Hx), Hx = {
              user: xx
            }, Bx.add(Hx)
          },
          fx = (xx, Hx) => {
            var Kx;
            const rx = null === Hx || void 0 === Hx ? void 0 : Hx.overrides,
              vx = rx ? {
                overrides: CE(CE({}, null === Ex || void 0 === Ex || null === (Kx = Ex.session) || void 0 === Kx ? void 0 : Kx.overrides), rx)
              } : {};
            Ex && Bx.remove(Ex), Ex = {
              session: CE(CE({}, Ox(xx) ? void 0 : xx), vx)
            }, Bx.add(Ex)
          },
          cx = (xx, Ex) => {
            kE(Bx).notifySessionUpdate({
              type: "replace",
              session: xx,
              overrides: null === Ex || void 0 === Ex ? void 0 : Ex.overrides
            }), fx(xx, Ex)
          },
          Tx = () => Bx.value.session,
          px = () => Bx.value.page;
        return {
          setUser: ox,
          resetUser: ox,
          setSession: cx,
          resetSession: cx,
          getSession: Tx,
          setView: (xx, Ex) => {
            var Hx;
            if ((null === Ex || void 0 === Ex ? void 0 : Ex.overrides) && (kE(Bx).notifySessionUpdate({
                type: "overrides",
                overrides: Ex.overrides
              }), fx(Tx(), {
                overrides: Ex.overrides
              })), (null === Kx || void 0 === Kx || null === (Hx = Kx.view) || void 0 === Hx ? void 0 : Hx.name) === (null === xx || void 0 === xx ? void 0 : xx.name)) return;
            const rx = Kx;
            Kx = {
              view: xx
            }, Bx.add(Kx), rx && Bx.remove(rx)
          },
          getView: () => Bx.value.view,
          setPage: xx => {
            var Ex;
            const Hx = Rx(xx) ? CE(CE({}, null !== (Ex = null === rx || void 0 === rx ? void 0 : rx.page) && void 0 !== Ex ? Ex : px()), {}, {
              id: xx
            }) : xx;
            rx && Bx.remove(rx), rx = {
              page: Hx
            }, Bx.add(rx)
          },
          getPage: px
        }
      }(fx)), function(xx) {
        let {
          internalLogger: Ex,
          config: Hx,
          metas: Kx,
          transports: rx,
          tracesApi: vx,
          userActionsApi: Bx
        } = xx;
        var ox;
        Ex.debug("Initializing logs API");
        let fx = null;
        const cx = null !== (ox = Hx.logArgsSerializer) && void 0 !== ox ? ox : FH;
        return {
          pushLog: function(xx) {
            let {
              context: ox,
              level: Tx,
              skipDedupe: px,
              spanContext: hx,
              timestampOverwriteMs: Px
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!kE(Kx).shouldCapture()) return;
              const Zx = IE(ox),
                jx = {
                  message: cx(xx),
                  level: null !== Tx && void 0 !== Tx ? Tx : "log",
                  context: Ox(Zx) ? void 0 : Zx,
                  timestamp: Px ? jE(Px) : ZE(),
                  trace: hx ? {
                    trace_id: hx.traceId,
                    span_id: hx.spanId
                  } : vx.getTraceContext()
                },
                Yx = {
                  message: jx.message,
                  level: jx.level,
                  context: jx.context
                };
              if (!px && Hx.dedupe && !ax(fx) && dE(Yx, fx)) return void Ex.debug("Skipping log push because it is the same as the last one\n", jx);
              const Sx = fx,
                dx = Iv(Kx);
              if (fx !== Sx && !px && Hx.dedupe && dE(Yx, fx)) return;
              fx = Yx;
              const Gx = {
                type: "log",
                payload: jx,
                meta: dx
              };
              Ex.debug("Pushing log\n", Gx), Rr(Bx.getActiveUserAction(), Gx) || rx.execute(Gx)
            } catch (Zx) {
              Ex.error("Error pushing log\n", Zx)
            }
          }
        }
      }(fx)), function(xx) {
        let {
          internalLogger: Ex,
          config: Hx,
          metas: Kx,
          transports: rx,
          tracesApi: vx,
          userActionsApi: Bx
        } = xx;
        Ex.debug("Initializing measurements API");
        let ox = null;
        return {
          pushMeasurement: function(xx) {
            let {
              skipDedupe: fx,
              context: cx,
              spanContext: Tx,
              timestampOverwriteMs: px
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!kE(Kx).shouldCapture()) return;
              const hx = IE(cx),
                Px = CE(CE({}, xx), {}, {
                  trace: Tx ? {
                    trace_id: Tx.traceId,
                    span_id: Tx.spanId
                  } : vx.getTraceContext(),
                  timestamp: px ? jE(px) : ZE(),
                  context: Ox(hx) ? void 0 : hx
                }),
                Zx = {
                  type: Px.type,
                  values: Px.values,
                  context: Px.context
                };
              if (!fx && Hx.dedupe && !ax(ox) && dE(Zx, ox)) return void Ex.debug("Skipping measurement push because it is the same as the last one\n", Px);
              const jx = ox,
                Yx = Iv(Kx);
              if (ox !== jx && !fx && Hx.dedupe && dE(Zx, ox)) return;
              ox = Zx;
              const Sx = {
                type: "measurement",
                payload: Px,
                meta: Yx
              };
              Ex.debug("Pushing measurement\n", Sx), Rr(Bx.getActiveUserAction(), Sx) || rx.execute(Sx)
            } catch (hx) {
              Ex.error("Error pushing measurement\n", hx)
            }
          }
        }
      }(fx)), cx), Bx)
    }

    function zv(xx) {
      const Ex = ev(xx),
        Hx = Ov(Ex, xx);
      if (Zx() && !xx.isolate) return void Hx.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      Hx.debug("Initializing");
      const Kx = function(xx, Ex) {
          let Hx, Kx = [],
            rx = [],
            vx = [],
            Bx = 0,
            ox = 0;
          const fx = () => Kx.reduce(((xx, Ex) => Object.assign(xx, wx(Ex) ? Ex() : Ex)), {}),
            cx = () => {
              if (rx.length) {
                const xx = fx();
                rx.forEach((Ex => Ex(xx)))
              }
            };
          return {
            add: function() {
              for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
              Ex.debug("Adding metas\n", Hx), Kx.push(...Hx), cx()
            },
            remove: function() {
              for (var xx = arguments.length, Hx = new Array(xx), rx = 0; rx < xx; rx++) Hx[rx] = arguments[rx];
              Ex.debug("Removing metas\n", Hx), Kx = Kx.filter((xx => !Hx.includes(xx))), cx()
            },
            addListener: xx => {
              Ex.debug("Adding metas listener\n", xx), rx.push(xx)
            },
            removeListener: xx => {
              Ex.debug("Removing metas listener\n", xx), rx = rx.filter((Ex => Ex !== xx))
            },
            capture: xx => {
              var Ex;
              const Kx = void 0 !== Hx,
                rx = null !== (Ex = Hx) && void 0 !== Ex ? Ex : vx;
              Kx || (Hx = rx, Bx = 0, ox = rx.length);
              try {
                for (; Bx < ox;) {
                  const xx = rx[Bx++];
                  null === xx || void 0 === xx || xx()
                }
                const Ex = Vv(fx());
                return null === xx || void 0 === xx || xx(), Ex
              } finally {
                Kx || (Hx = void 0)
              }
            },
            addCaptureListener: xx => {
              vx.push(xx)
            },
            removeCaptureListener: xx => {
              vx = vx.filter((Ex => Ex !== xx))
            },
            get value() {
              return fx()
            }
          }
        }(0, Hx),
        rx = kv(Ex, Hx, xx, Kx),
        vx = iv(Ex, Hx, xx, Kx, rx),
        Bx = function(xx, Ex, Hx, Kx, rx, vx) {
          Ex.debug("Initializing instrumentations");
          const Bx = [];
          return {
            add: function() {
              Ex.debug("Adding instrumentations");
              for (var ox = arguments.length, fx = new Array(ox), cx = 0; cx < ox; cx++) fx[cx] = arguments[cx];
              fx.forEach((ox => {
                Ex.debug(`Adding "${ox.name}" instrumentation`), Bx.some((xx => xx.name === ox.name)) ? Ex.warn(`Instrumentation ${ox.name} is already added`) : (ox.unpatchedConsole = xx, ox.internalLogger = Ex, ox.config = Hx, ox.metas = Kx, ox.transports = rx, ox.api = vx, Bx.push(ox), ox.initialize())
              }))
            },
            get instrumentations() {
              return [...Bx]
            },
            remove: function() {
              Ex.debug("Removing instrumentations");
              for (var xx = arguments.length, Hx = new Array(xx), Kx = 0; Kx < xx; Kx++) Hx[Kx] = arguments[Kx];
              Hx.forEach((xx => {
                var Hx, Kx;
                Ex.debug(`Removing "${xx.name}" instrumentation`);
                const rx = Bx.reduce(((Ex, Hx, Kx) => null === Ex && Hx.name === xx.name ? Kx : null), null);
                null !== rx ? (null === (Hx = (Kx = Bx[rx]).destroy) || void 0 === Hx || Hx.call(Kx), Bx.splice(rx, 1)) : Ex.warn(`Instrumentation "${xx.name}" is not added`)
              }))
            }
          }
        }(Ex, Hx, xx, Kx, rx, vx),
        ox = Yx(Ex, Hx, xx, Kx, rx, vx, Bx);
      return yv(ox),
        function(xx) {
          xx.transports.add(...xx.config.transports), xx.transports.addBeforeSendHooks(xx.config.beforeSend)
        }(ox),
        function(xx) {
          xx.instrumentations.add(...xx.config.instrumentations)
        }(ox), ox
    }

    function Nv(xx) {
      const Ex = Dv(xx);
      if (Ex) return zv(Ex)
    }
  },
  9149: function(xx, Ex, Hx) {
    var Kx;
    ! function(rx, vx) {
      var Bx = "function",
        ox = "undefined",
        fx = "object",
        cx = "string",
        Tx = "major",
        px = "model",
        hx = "name",
        Px = "type",
        Zx = "vendor",
        jx = "version",
        Yx = "architecture",
        Sx = "console",
        dx = "mobile",
        Gx = "tablet",
        ux = "smarttv",
        ax = "wearable",
        Rx = "embedded",
        tx = "Amazon",
        Ax = "Apple",
        bx = "ASUS",
        Qx = "BlackBerry",
        nx = "Browser",
        wx = "Chrome",
        Dx = "Firefox",
        Fx = "Google",
        Xx = "Honor",
        qx = "Huawei",
        gx = "LG",
        Vx = "Microsoft",
        Ix = "Motorola",
        lx = "Nvidia",
        yx = "OnePlus",
        Ux = "Opera",
        kx = "OPPO",
        Mx = "Samsung",
        Jx = "Sharp",
        ex = "Sony",
        mx = "Xiaomi",
        Lx = "Zebra",
        Ox = "Facebook",
        Wx = "Chromium OS",
        ix = "Mac OS",
        zx = " Browser",
        Nx = function(xx) {
          for (var Ex = {}, Hx = 0; Hx < xx.length; Hx++) Ex[xx[Hx].toUpperCase()] = xx[Hx];
          return Ex
        },
        Cx = function(xx, Ex) {
          return typeof xx === cx && -1 !== sx(Ex).indexOf(sx(xx))
        },
        sx = function(xx) {
          return xx.toLowerCase()
        },
        xE = function(xx, Ex) {
          if (typeof xx === cx) return xx = xx.replace(/^\s\s*/, ""), typeof Ex === ox ? xx : xx.substring(0, 500)
        },
        EE = function(xx, Ex) {
          for (var Hx, Kx, rx, ox, cx, Tx, px = 0; px < Ex.length && !cx;) {
            var hx = Ex[px],
              Px = Ex[px + 1];
            for (Hx = Kx = 0; Hx < hx.length && !cx && hx[Hx];)
              if (cx = hx[Hx++].exec(xx))
                for (rx = 0; rx < Px.length; rx++) Tx = cx[++Kx], typeof(ox = Px[rx]) === fx && ox.length > 0 ? 2 === ox.length ? typeof ox[1] == Bx ? this[ox[0]] = ox[1].call(this, Tx) : this[ox[0]] = ox[1] : 3 === ox.length ? typeof ox[1] !== Bx || ox[1].exec && ox[1].test ? this[ox[0]] = Tx ? Tx.replace(ox[1], ox[2]) : vx : this[ox[0]] = Tx ? ox[1].call(this, Tx, ox[2]) : vx : 4 === ox.length && (this[ox[0]] = Tx ? ox[3].call(this, Tx.replace(ox[1], ox[2])) : vx) : this[ox] = Tx || vx;
            px += 2
          }
        },
        HE = function(xx, Ex) {
          for (var Hx in Ex)
            if (typeof Ex[Hx] === fx && Ex[Hx].length > 0) {
              for (var Kx = 0; Kx < Ex[Hx].length; Kx++)
                if (Cx(Ex[Hx][Kx], xx)) return "?" === Hx ? vx : Hx
            } else if (Cx(Ex[Hx], xx)) return "?" === Hx ? vx : Hx;
          return Ex.hasOwnProperty("*") ? Ex["*"] : xx
        },
        KE = {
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
        rE = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [jx, [hx, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [jx, [hx, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [hx, jx],
            [/opios[\/ ]+([\w\.]+)/i],
            [jx, [hx, Ux + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [jx, [hx, Ux + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [jx, [hx, Ux]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [jx, [hx, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [jx, [hx, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [hx, jx],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [jx, [hx, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [jx, [hx, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [jx, [hx, "UC" + nx]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [jx, [hx, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [jx, [hx, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [jx, [hx, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [jx, [hx, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [jx, [hx, "Smart Lenovo " + nx]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [hx, /(.+)/, "$1 Secure " + nx], jx
            ],
            [/\bfocus\/([\w\.]+)/i],
            [jx, [hx, Dx + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [jx, [hx, Ux + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [jx, [hx, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [jx, [hx, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [jx, [hx, Ux + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [jx, [hx, "MIUI" + zx]],
            [/fxios\/([\w\.-]+)/i],
            [jx, [hx, Dx]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [jx, [hx, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [hx, /(.+)/, "$1Browser"], jx
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [hx, /(.+)/, "$1" + zx], jx
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [jx, [hx, Mx + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [jx, [hx, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [hx, "Sogou Mobile"], jx
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [hx, jx],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [hx],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [jx, hx],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [hx, Ox], jx
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [hx, jx],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [jx, [hx, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [jx, [hx, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [jx, [hx, wx + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [hx, wx + " WebView"], jx
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [jx, [hx, "Android " + nx]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [hx, jx],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [jx, [hx, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [jx, hx],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [hx, [jx, HE, {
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
            [hx, jx],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [hx, "Netscape"], jx
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [hx, jx],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [jx, [hx, Dx + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [hx, [jx, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [hx, [jx, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Yx, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Yx, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Yx, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Yx, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Yx, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Yx, /ower/, "", sx]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Yx, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Yx, sx]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [px, [Zx, Mx],
              [Px, Gx]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [px, [Zx, Mx],
              [Px, dx]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [px, [Zx, Ax],
              [Px, dx]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [px, [Zx, Ax],
              [Px, Gx]
            ],
            [/(macintosh);/i],
            [px, [Zx, Ax]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [px, [Zx, Jx],
              [Px, dx]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [px, [Zx, Xx],
              [Px, Gx]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [px, [Zx, Xx],
              [Px, dx]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [px, [Zx, qx],
              [Px, Gx]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [px, [Zx, qx],
              [Px, dx]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [px, /_/g, " "],
              [Zx, mx],
              [Px, Gx]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [px, /_/g, " "],
              [Zx, mx],
              [Px, dx]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [px, [Zx, kx],
              [Px, dx]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [px, [Zx, HE, {
                OnePlus: ["304", "403", "203"],
                "*": kx
              }],
              [Px, Gx]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [px, [Zx, "Vivo"],
              [Px, dx]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [px, [Zx, "Realme"],
              [Px, dx]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [px, [Zx, Ix],
              [Px, dx]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [px, [Zx, Ix],
              [Px, Gx]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [px, [Zx, gx],
              [Px, Gx]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [px, [Zx, gx],
              [Px, dx]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [px, [Zx, "Lenovo"],
              [Px, Gx]
            ],
            [/(nokia) (t[12][01])/i],
            [Zx, px, [Px, Gx]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [px, /_/g, " "],
              [Px, dx],
              [Zx, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [px, [Zx, Fx],
              [Px, Gx]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [px, [Zx, Fx],
              [Px, dx]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [px, [Zx, ex],
              [Px, dx]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [px, "Xperia Tablet"],
              [Zx, ex],
              [Px, Gx]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [px, [Zx, yx],
              [Px, dx]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [px, [Zx, tx],
              [Px, Gx]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [px, /(.+)/g, "Fire Phone $1"],
              [Zx, tx],
              [Px, dx]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [px, Zx, [Px, Gx]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [px, [Zx, Qx],
              [Px, dx]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [px, [Zx, bx],
              [Px, Gx]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [px, [Zx, bx],
              [Px, dx]
            ],
            [/(nexus 9)/i],
            [px, [Zx, "HTC"],
              [Px, Gx]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Zx, [px, /_/g, " "],
              [Px, dx]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [px, [Zx, "TCL"],
              [Px, Gx]
            ],
            [/(itel) ((\w+))/i],
            [
              [Zx, sx], px, [Px, HE, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [px, [Zx, "Acer"],
              [Px, Gx]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [px, [Zx, "Meizu"],
              [Px, dx]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [px, [Zx, "Ulefone"],
              [Px, dx]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [px, [Zx, "Energizer"],
              [Px, dx]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [px, [Zx, "Cat"],
              [Px, dx]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [px, [Zx, "Smartfren"],
              [Px, dx]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [px, [Zx, "Nothing"],
              [Px, dx]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [px, [Zx, "Archos"],
              [Px, Gx]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [px, [Zx, "Archos"],
              [Px, dx]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Zx, px, [Px, Gx]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Zx, px, [Px, dx]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Zx, px, [Px, Gx]],
            [/(surface duo)/i],
            [px, [Zx, Vx],
              [Px, Gx]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [px, [Zx, "Fairphone"],
              [Px, dx]
            ],
            [/(u304aa)/i],
            [px, [Zx, "AT&T"],
              [Px, dx]
            ],
            [/\bsie-(\w*)/i],
            [px, [Zx, "Siemens"],
              [Px, dx]
            ],
            [/\b(rct\w+) b/i],
            [px, [Zx, "RCA"],
              [Px, Gx]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [px, [Zx, "Dell"],
              [Px, Gx]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [px, [Zx, "Verizon"],
              [Px, Gx]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [px, [Zx, "Barnes & Noble"],
              [Px, Gx]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [px, [Zx, "NuVision"],
              [Px, Gx]
            ],
            [/\b(k88) b/i],
            [px, [Zx, "ZTE"],
              [Px, Gx]
            ],
            [/\b(nx\d{3}j) b/i],
            [px, [Zx, "ZTE"],
              [Px, dx]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [px, [Zx, "Swiss"],
              [Px, dx]
            ],
            [/\b(zur\d{3}) b/i],
            [px, [Zx, "Swiss"],
              [Px, Gx]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [px, [Zx, "Zeki"],
              [Px, Gx]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Zx, "Dragon Touch"], px, [Px, Gx]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [px, [Zx, "Insignia"],
              [Px, Gx]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [px, [Zx, "NextBook"],
              [Px, Gx]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Zx, "Voice"], px, [Px, dx]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Zx, "LvTel"], px, [Px, dx]
            ],
            [/\b(ph-1) /i],
            [px, [Zx, "Essential"],
              [Px, dx]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [px, [Zx, "Envizen"],
              [Px, Gx]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [px, [Zx, "MachSpeed"],
              [Px, Gx]
            ],
            [/\btu_(1491) b/i],
            [px, [Zx, "Rotor"],
              [Px, Gx]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [px, [Zx, lx],
              [Px, Gx]
            ],
            [/(sprint) (\w+)/i],
            [Zx, px, [Px, dx]],
            [/(kin\.[onetw]{3})/i],
            [
              [px, /\./g, " "],
              [Zx, Vx],
              [Px, dx]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [px, [Zx, Lx],
              [Px, Gx]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [px, [Zx, Lx],
              [Px, dx]
            ],
            [/smart-tv.+(samsung)/i],
            [Zx, [Px, ux]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [px, /^/, "SmartTV"],
              [Zx, Mx],
              [Px, ux]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Zx, gx],
              [Px, ux]
            ],
            [/(apple) ?tv/i],
            [Zx, [px, Ax + " TV"],
              [Px, ux]
            ],
            [/crkey/i],
            [
              [px, wx + "cast"],
              [Zx, Fx],
              [Px, ux]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [px, [Zx, tx],
              [Px, ux]
            ],
            [/(shield \w+ tv)/i],
            [px, [Zx, lx],
              [Px, ux]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [px, [Zx, Jx],
              [Px, ux]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [px, [Zx, ex],
              [Px, ux]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [px, [Zx, mx],
              [Px, ux]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Zx, px, [Px, ux]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Zx, xE],
              [px, xE],
              [Px, ux]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [px, [Px, ux]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [Px, ux]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Zx, px, [Px, Sx]],
            [/droid.+; (shield)( bui|\))/i],
            [px, [Zx, lx],
              [Px, Sx]
            ],
            [/(playstation \w+)/i],
            [px, [Zx, ex],
              [Px, Sx]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [px, [Zx, Vx],
              [Px, Sx]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [px, [Zx, Mx],
              [Px, ax]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Zx, px, [Px, ax]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [px, [Zx, kx],
              [Px, ax]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [px, [Zx, Ax],
              [Px, ax]
            ],
            [/(opwwe\d{3})/i],
            [px, [Zx, yx],
              [Px, ax]
            ],
            [/(moto 360)/i],
            [px, [Zx, Ix],
              [Px, ax]
            ],
            [/(smartwatch 3)/i],
            [px, [Zx, ex],
              [Px, ax]
            ],
            [/(g watch r)/i],
            [px, [Zx, gx],
              [Px, ax]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [px, [Zx, Lx],
              [Px, ax]
            ],
            [/droid.+; (glass) \d/i],
            [px, [Zx, Fx],
              [Px, ax]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Zx, px, [Px, ax]],
            [/; (quest( \d| pro)?)/i],
            [px, [Zx, Ox],
              [Px, ax]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Zx, [Px, Rx]],
            [/(aeobc)\b/i],
            [px, [Zx, tx],
              [Px, Rx]
            ],
            [/(homepod).+mac os/i],
            [px, [Zx, Ax],
              [Px, Rx]
            ],
            [/windows iot/i],
            [
              [Px, Rx]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [px, [Px, dx]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [px, [Px, Gx]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [Px, Gx]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [Px, dx]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [px, [Zx, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [jx, [hx, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [hx, jx],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [jx, [hx, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [hx, jx],
            [/ladybird\//i],
            [
              [hx, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [jx, hx]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [hx, jx],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [hx, [jx, HE, KE]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [jx, HE, KE],
              [hx, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [jx, /_/g, "."],
              [hx, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [hx, ix],
              [jx, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [jx, hx],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [hx, /(.+)/, "$1 Touch"], jx
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [hx, jx],
            [/\(bb(10);/i],
            [jx, [hx, Qx]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [jx, [hx, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [jx, [hx, Dx + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [jx, [hx, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [jx, [hx, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [jx, [hx, wx + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [hx, Wx], jx
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [hx, jx],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [hx, "Solaris"], jx
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [hx, jx]
          ]
        },
        vE = function(xx, Ex) {
          if (typeof xx === fx && (Ex = xx, xx = vx), !(this instanceof vE)) return new vE(xx, Ex).getResult();
          var Hx = typeof rx !== ox && rx.navigator ? rx.navigator : vx,
            Kx = xx || (Hx && Hx.userAgent ? Hx.userAgent : ""),
            Sx = Hx && Hx.userAgentData ? Hx.userAgentData : vx,
            ux = Ex ? function(xx, Ex) {
              var Hx = {};
              for (var Kx in xx) Ex[Kx] && Ex[Kx].length % 2 === 0 ? Hx[Kx] = Ex[Kx].concat(xx[Kx]) : Hx[Kx] = xx[Kx];
              return Hx
            }(rE, Ex) : rE,
            ax = Hx && Hx.userAgent == Kx;
          return this.getBrowser = function() {
            var xx, Ex = {};
            return Ex[hx] = vx, Ex[jx] = vx, EE.call(Ex, Kx, ux.browser), Ex[Tx] = typeof(xx = Ex[jx]) === cx ? xx.replace(/[^\d\.]/g, "").split(".")[0] : vx, ax && Hx && Hx.brave && typeof Hx.brave.isBrave == Bx && (Ex[hx] = "Brave"), Ex
          }, this.getCPU = function() {
            var xx = {};
            return xx[Yx] = vx, EE.call(xx, Kx, ux.cpu), xx
          }, this.getDevice = function() {
            var xx = {};
            return xx[Zx] = vx, xx[px] = vx, xx[Px] = vx, EE.call(xx, Kx, ux.device), ax && !xx[Px] && Sx && Sx.mobile && (xx[Px] = dx), ax && "Macintosh" == xx[px] && Hx && typeof Hx.standalone !== ox && Hx.maxTouchPoints && Hx.maxTouchPoints > 2 && (xx[px] = "iPad", xx[Px] = Gx), xx
          }, this.bS = function() {
            var xx = {};
            return xx[hx] = vx, xx[jx] = vx, EE.call(xx, Kx, ux.engine), xx
          }, this.getOS = function() {
            var xx = {};
            return xx[hx] = vx, xx[jx] = vx, EE.call(xx, Kx, ux.os), ax && !xx[hx] && Sx && Sx.platform && "Unknown" != Sx.platform && (xx[hx] = Sx.platform.replace(/chrome os/i, Wx).replace(/macos/i, ix)), xx
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.bS(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Kx
          }, this.setUA = function(xx) {
            return Kx = typeof xx === cx && xx.length > 500 ? xE(xx, 500) : xx, this
          }, this.setUA(Kx), this
        };
      vE.VERSION = "1.0.41", vE.BROWSER = Nx([hx, jx, Tx]), vE.CPU = Nx([Yx]), vE.DEVICE = Nx([px, Zx, Px, Sx, dx, ux, Gx, ax, Rx]), vE.ENGINE = vE.OS = Nx([hx, jx]), typeof Ex !== ox ? (xx.exports && (Ex = xx.exports = vE), Ex.UAParser = vE) : Hx.amdO ? (Kx = function() {
        return vE
      }.call(Ex, Hx, Ex, xx)) === vx || (xx.exports = Kx) : typeof rx !== ox && (rx.UAParser = vE);
      var BE = typeof rx !== ox && (rx.jQuery || rx.Zepto);
      if (BE && !BE.ua) {
        var oE = new vE;
        BE.ua = oE.getResult(), BE.ua.get = function() {
          return oE.getUA()
        }, BE.ua.set = function(xx) {
          oE.setUA(xx);
          var Ex = oE.getResult();
          for (var Hx in Ex) BE.ua[Hx] = Ex[Hx]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);