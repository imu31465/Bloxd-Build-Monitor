export const id = 41;
export const ids = [41];
export const modules = {
  8753: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      BaseExtension: () => pg,
      BaseInstrumentation: () => gg,
      BaseTransport: () => RP,
      CSPInstrumentation: () => LP,
      ConsoleInstrumentation: () => yg,
      ConsoleTransport: () => ZU,
      EVENT_CLICK: () => dp,
      EVENT_NAVIGATION: () => Yp,
      EVENT_ROUTE_CHANGE: () => Tp,
      EVENT_SESSION_EXTEND: () => op,
      EVENT_SESSION_RESUME: () => np,
      EVENT_SESSION_START: () => hp,
      EVENT_VIEW_CHANGED: () => qp,
      ErrorsInstrumentation: () => Jg,
      FetchTransport: () => qU,
      InternalLoggerLevel: () => Sp,
      LogLevel: () => Yg,
      MAX_SESSION_PERSISTENCE_TIME: () => fx,
      NavigationInstrumentation: () => VP,
      Observable: () => dg,
      PerformanceInstrumentation: () => rZ,
      PersistentSessionsManager: () => Kp,
      SESSION_EXPIRATION_TIME: () => Ux,
      SESSION_INACTIVITY_TIME: () => bx,
      STORAGE_KEY: () => Px,
      SessionInstrumentation: () => Pg,
      TransportItemType: () => AP,
      UserActionInstrumentation: () => oP,
      UserActionState: () => lP,
      VERSION: () => Zg,
      ViewInstrumentation: () => Kg,
      VolatileSessionsManager: () => Wp,
      WebVitalsInstrumentation: () => DZ,
      allLogLevels: () => hg,
      browserMeta: () => rP,
      buildStackFrame: () => Ug,
      captureMetas: () => KU,
      createInternalLogger: () => TU,
      createPromiseBuffer: () => wU,
      createSession: () => EP,
      deepEqual: () => vp,
      defaultEventDomain: () => Zx,
      defaultExceptionType: () => Tg,
      defaultGlobalObjectKey: () => CU,
      defaultInternalLoggerLevel: () => rp,
      defaultLogLevel: () => qg,
      faro: () => lx,
      genShortID: () => cp,
      getCurrentTimestamp: () => Np,
      getDataFromSafariExtensions: () => wg,
      getIgnoreUrls: () => rx,
      getInternalFaroFromGlobalObject: () => ax,
      getStackFramesFromError: () => lg,
      getTransportBody: () => gU,
      getUrlFromResource: () => Ex,
      getWebInstrumentations: () => MP,
      globalObject: () => kx,
      initializeFaro: () => RU,
      internalGlobalObjectKey: () => sx,
      isArray: () => Bx,
      isBoolean: () => Lx,
      isDomError: () => tx,
      isDomException: () => Ox,
      isElement: () => Mx,
      isElementDefined: () => Vx,
      ds: () => ix,
      isError: () => Kx,
      isErrorDefined: () => Qx,
      isErrorEvent: () => Wx,
      isEvent: () => Jx,
      isEventDefined: () => Dx,
      isFunction: () => Hx,
      isInstanceOf: () => dx,
      isInt: () => ox,
      isInternalFaroOnGlobalObject: () => Nx,
      isMap: () => Sx,
      isMapDefined: () => Gx,
      isNull: () => qx,
      isNumber: () => nx,
      isObject: () => Cx,
      isPrimitive: () => yx,
      isRegExp: () => ex,
      isString: () => hx,
      isSymbol: () => Tx,
      isSyntheticEvent: () => ux,
      isThenable: () => Xx,
      isToString: () => vx,
      isTypeof: () => cx,
      isUndefined: () => Yx,
      makeCoreConfig: () => eU,
      noop: () => Gp,
      osMeta: () => mP,
      parseStacktrace: () => Ig,
      sdkMeta: () => jP,
      setInternalFaroOnGlobalObject: () => wx,
      transportItemTypeToBodyKey: () => xU,
      unknownString: () => Qg,
      userActionDataAttribute: () => mZ,
      userActionTimeoutDataAttribute: () => EZ
    });
    const Zx = "browser",
      Px = "com.grafana.faro.session",
      Ux = 144e5,
      bx = 9e5,
      Fx = 1e3,
      fx = bx,
      zx = {
        enabled: !0,
        persistent: !1,
        maxSessionPersistenceTime: fx
      };
    const kx = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof gx.g ? gx.g : "undefined" !== typeof self ? self : void 0;
    const sx = "_faroInternal";

    function ax() {
      return kx[sx]
    }

    function wx(xx) {
      xx.config.isolate ? xx.internalLogger.debug("Skipping registering internal Faro instance on global object") : (xx.internalLogger.debug("Registering internal Faro instance on global object"), Object.defineProperty(kx, sx, {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: xx
      }))
    }

    function Nx() {
      return sx in kx
    }
    let lx = {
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

    function Ix(xx, px, gx, Zx, Px, Ux, bx) {
      return px.debug("Initializing Faro"), lx = {
          api: Ux,
          config: gx,
          instrumentations: bx,
          internalLogger: px,
          metas: Zx,
          pause: Px.pause,
          transports: Px,
          unpatchedConsole: xx,
          unpause: Px.unpause
        }, wx(lx),
        function(xx) {
          if (xx.config.preventGlobalExposure) xx.internalLogger.debug("Skipping registering public Faro instance in the global scope");
          else {
            if (xx.internalLogger.debug(`Registering public faro reference in the global scope using "${xx.config.globalObjectKey}" key`), xx.config.globalObjectKey in kx) return void xx.internalLogger.warn(`Skipping global registration due to key "${xx.config.globalObjectKey}" being used already. Please set "globalObjectKey" to something else or set "preventGlobalExposure" to "true"`);
            Object.defineProperty(kx, xx.config.globalObjectKey, {
              configurable: !1,
              writable: !1,
              value: xx
            })
          }
        }(lx), lx
    }

    function cx(xx, px) {
      return typeof xx === px
    }

    function vx(xx, px) {
      return Object.prototype.toString.call(xx) === `[object ${px}]`
    }

    function dx(xx, px) {
      try {
        return xx instanceof px
      } catch (gx) {
        return !1
      }
    }
    const Yx = xx => cx(xx, "undefined"),
      qx = xx => cx(xx, "null"),
      hx = xx => cx(xx, "string"),
      nx = xx => cx(xx, "number") && !isNaN(xx) || cx(xx, "bigint"),
      ox = xx => nx(xx) && Number.isInteger(xx),
      Lx = xx => cx(xx, "boolean"),
      Tx = xx => cx(xx, "symbol"),
      Cx = xx => !qx(xx) && cx(xx, "object"),
      Hx = xx => cx(xx, "function"),
      Bx = xx => vx(xx, "Array"),
      ex = xx => vx(xx, "RegExp"),
      Xx = xx => Hx(null === xx || void 0 === xx ? void 0 : xx.then),
      yx = xx => !Cx(xx) && !Hx(xx),
      Dx = "undefined" !== typeof Event,
      Jx = xx => Dx && dx(xx, Event),
      Qx = "undefined" !== typeof Error,
      Kx = xx => Qx && dx(xx, Error),
      Wx = xx => vx(xx, "ErrorEvent"),
      tx = xx => vx(xx, "DOMError"),
      Ox = xx => vx(xx, "DOMException"),
      Vx = "undefined" !== typeof Element,
      Mx = xx => Vx && dx(xx, Element),
      Gx = "undefined" !== typeof Map,
      Sx = xx => Gx && dx(xx, Map),
      ux = xx => Cx(xx) && "nativeEvent" in xx && "preventDefault" in xx && "stopPropagation" in xx;

    function ix(xx) {
      return null == xx || (Bx(xx) || hx(xx) ? 0 === xx.length : !!Cx(xx) && 0 === Object.keys(xx).length)
    }

    function rx() {
      return lx.transports.transports.flatMap((xx => xx.getIgnoreUrls()))
    }

    function mx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "";
      return rx().some((px => xx && null != xx.match(px)))
    }

    function Ex(xx) {
      return hx(xx) ? xx : xx instanceof URL ? xx.href : !ix(xx) && Hx(null === xx || void 0 === xx ? void 0 : xx.toString) ? xx.toString() : void 0
    }
    const jx = "sessionStorage",
      Rx = "localStorage";

    function Ax(xx) {
      try {
        let px;
        px = window[xx];
        const gx = "__faro_storage_test__";
        return px.setItem(gx, gx), px.removeItem(gx), !0
      } catch (gx) {
        var px;
        return null === (px = lx.internalLogger) || void 0 === px || px.info(`Web storage of type ${xx} is not available. Reason: ${gx}`), !1
      }
    }

    function xp(xx, px) {
      return Up(px) ? window[px].getItem(xx) : null
    }

    function pp(xx, px, gx) {
      if (Up(gx)) try {
        window[gx].setItem(xx, px)
      } catch (Zx) {}
    }

    function gp(xx, px) {
      Up(px) && window[px].removeItem(xx)
    }
    const Zp = Ax(Rx),
      Pp = Ax(jx);

    function Up(xx) {
      return xx === Rx ? Zp : xx === jx && Pp
    }

    function bp(xx) {
      return bp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, bp(xx)
    }

    function Fp(xx) {
      var px = function(xx, px) {
        if ("object" != bp(xx) || !xx) return xx;
        var gx = xx[Symbol.toPrimitive];
        if (void 0 !== gx) {
          var Zx = gx.call(xx, px || "default");
          if ("object" != bp(Zx)) return Zx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === px ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == bp(px) ? px : px + ""
    }

    function fp(xx, px, gx) {
      return (px = Fp(px)) in xx ? Object.defineProperty(xx, px, {
        value: gx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[px] = gx, xx
    }

    function zp(xx, px) {
      var gx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Zx = Object.getOwnPropertySymbols(xx);
        px && (Zx = Zx.filter((function(px) {
          return Object.getOwnPropertyDescriptor(xx, px).enumerable
        }))), gx.push.apply(gx, Zx)
      }
      return gx
    }

    function kp(xx) {
      for (var px = 1; px < arguments.length; px++) {
        var gx = null != arguments[px] ? arguments[px] : {};
        px % 2 ? zp(Object(gx), !0).forEach((function(px) {
          fp(xx, px, gx[px])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : zp(Object(gx)).forEach((function(px) {
          Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
        }))
      }
      return xx
    }

    function sp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lx;
      var px, gx, Zx;
      const Px = xx.config.sessionTracking,
        Ux = null !== (px = null !== (gx = null === Px || void 0 === Px || null === (Zx = Px.sampler) || void 0 === Zx ? void 0 : Zx.call(Px, {
          metas: xx.metas.value
        })) && void 0 !== gx ? gx : null === Px || void 0 === Px ? void 0 : Px.samplingRate) && void 0 !== px ? px : 1,
        bx = "number" === typeof Ux ? function(xx) {
          return Math.min(1, Math.max(0, xx))
        }(Ux) : 0;
      if (!(bx > 0)) return !1;
      if (1 === bx) return !0;
      try {
        const xx = "undefined" !== typeof window ? window.crypto : void 0;
        if ("function" === typeof(null === xx || void 0 === xx ? void 0 : xx.getRandomValues)) {
          const px = new Uint32Array(1);
          return xx.getRandomValues(px), px[0] / Math.pow(2, 32) < bx
        }
      } catch (Fx) {}
      return Math.random() < bx
    }

    function ap() {
      return Date.now()
    }

    function wp() {
      return "undefined" !== typeof performance && "function" === typeof performance.now ? performance.now() : Date.now()
    }

    function Np() {
      return (new Date).toISOString()
    }

    function lp(xx) {
      return new Date(xx).toISOString()
    }
    const Ip = "abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ0123456789";

    function cp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
      const px = new Uint32Array(xx),
        gx = "undefined" !== typeof globalThis ? globalThis.crypto : void 0;
      if (null === gx || void 0 === gx ? void 0 : gx.getRandomValues) gx.getRandomValues(px);
      else
        for (let Px = 0; Px < xx; Px++) px[Px] = Math.floor(4294967296 * Math.random());
      let Zx = "";
      for (let Px = 0; Px < xx; Px++) Zx += Ip[px[Px] % 59];
      return Zx
    }

    function vp(xx, px) {
      if (xx === px) return !0;
      if (cx(xx, "number") && isNaN(xx)) return cx(px, "number") && isNaN(px);
      const gx = Bx(xx),
        Zx = Bx(px);
      if (gx !== Zx) return !1;
      if (gx && Zx) {
        const gx = xx.length;
        if (gx !== px.length) return !1;
        for (let Zx = gx; 0 !== Zx--;)
          if (!vp(xx[Zx], px[Zx])) return !1;
        return !0
      }
      const Px = Cx(xx),
        Ux = Cx(px);
      if (Px !== Ux) return !1;
      if (xx && px && Px && Ux) {
        const gx = Object.keys(xx),
          Zx = Object.keys(px);
        if (gx.length !== Zx.length) return !1;
        for (let xx of gx)
          if (!Zx.includes(xx)) return !1;
        for (let Px of gx)
          if (!vp(xx[Px], px[Px])) return !1;
        return !0
      }
      return !1
    }
    const dp = "click",
      Yp = "navigation",
      qp = "view_changed",
      hp = "session_start",
      np = "session_resume",
      op = "session_extend",
      Lp = "service_name_override",
      Tp = "route_change";

    function Cp() {
      let {
        sessionId: xx,
        started: px,
        lastActivity: gx,
        isSampled: Zx = !0
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}, Px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lx;
      var Ux;
      const bx = ap(),
        Fx = null === (Ux = Px.config) || void 0 === Ux || null === (Ux = Ux.sessionTracking) || void 0 === Ux ? void 0 : Ux.generateSessionId;
      return null == xx && (xx = "function" === typeof Fx ? Fx() : cp()), {
        sessionId: xx,
        lastActivity: null !== gx && void 0 !== gx ? gx : bx,
        started: null !== px && void 0 !== px ? px : bx,
        isSampled: Zx
      }
    }

    function Hp(xx) {
      if (null == xx) return !1;
      const px = ap();
      return px - xx.started < 144e5 && px - xx.lastActivity < bx
    }

    function Bp(xx) {
      let {
        fetchUserSession: px,
        storeUserSession: gx,
        adoptSession: Zx,
        updateInterval: Px = 0
      } = xx, Fx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lx, fx = 0;
      return function() {
        let {
          forceSessionExtend: xx = !1,
          refreshActivity: zx = !0
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var kx, sx;
        if (!px || !gx) return;
        const ax = ap();
        if (!xx && ax < fx && fx - ax <= Px) return;
        const wx = Fx.config.sessionTracking,
          Nx = null === wx || void 0 === wx ? void 0 : wx.persistent;
        if (Nx && !Zp || !Nx && !Pp) return;
        const lx = px();
        if (fx = Math.min(ax + Px, (null !== (kx = null === lx || void 0 === lx ? void 0 : lx.started) && void 0 !== kx ? kx : ax) + Ux, (null !== (sx = null === lx || void 0 === lx ? void 0 : lx.lastActivity) && void 0 !== sx ? sx : ax) + bx), !1 === xx && Hp(lx)) {
          var Ix;
          zx && gx(kp(kp({}, lx), {}, {
            lastActivity: ax
          }));
          const xx = null === (Ix = Fx.metas.value.session) || void 0 === Ix ? void 0 : Ix.id;
          null != Zx && null != lx.sessionMeta && lx.sessionId !== xx && Zx(lx.sessionMeta)
        } else {
          var cx, vx, dx;
          let xx = Xp(Cp({
            isSampled: sp(Fx)
          }, Fx), lx, Fx);
          fx = ax + Px, gx(xx), null === (cx = Fx.api) || void 0 === cx || cx.setSession(xx.sessionMeta), null === wx || void 0 === wx || null === (vx = wx.onSessionChange) || void 0 === vx || vx.call(wx, null !== (dx = null === lx || void 0 === lx ? void 0 : lx.sessionMeta) && void 0 !== dx ? dx : null, xx.sessionMeta)
        }
      }
    }

    function ep(xx) {
      let px, {
          fetchUserSession: gx,
          storeUserSession: Zx,
          updateInterval: Px = 0
        } = xx,
        Ux = 0;
      return xx => {
        const bx = ap();
        if (xx === px && bx < Ux && Ux - bx <= Px) return;
        px = xx, Ux = bx + Px;
        const Fx = gx();
        (null === Fx || void 0 === Fx ? void 0 : Fx.sessionId) === xx && Hp(Fx) && Zx(kp(kp({}, Fx), {}, {
          lastActivity: bx
        }))
      }
    }

    function Xp(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lx;
      var Zx, Px, Ux, bx, Fx, fx;
      const zx = kp(kp({}, xx), {}, {
          sessionMeta: {
            id: xx.sessionId,
            attributes: Dp(kp(kp(kp({}, null === (Zx = gx.config.sessionTracking) || void 0 === Zx || null === (Zx = Zx.session) || void 0 === Zx ? void 0 : Zx.attributes), null !== (Px = null === (Ux = gx.metas.value.session) || void 0 === Ux ? void 0 : Ux.attributes) && void 0 !== Px ? Px : {}), {}, {
              isSampled: xx.isSampled.toString()
            }))
          }
        }),
        kx = null !== (bx = null === (Fx = gx.metas.value.session) || void 0 === Fx ? void 0 : Fx.overrides) && void 0 !== bx ? bx : null === px || void 0 === px || null === (fx = px.sessionMeta) || void 0 === fx ? void 0 : fx.overrides;
      ix(kx) || (zx.sessionMeta.overrides = kx);
      const sx = null === px || void 0 === px ? void 0 : px.sessionId;
      return null != sx && (zx.sessionMeta.attributes.previousSession = sx), zx
    }

    function yp(xx) {
      let {
        fetchUserSession: px,
        storeUserSession: gx
      } = xx, Zx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lx, Px = !1;
      return function(xx) {
        if (Px) return;
        const Ux = xx.session,
          bx = px();
        let Fx = null === Ux || void 0 === Ux ? void 0 : Ux.id;
        const fx = null === Ux || void 0 === Ux ? void 0 : Ux.attributes,
          zx = null === Ux || void 0 === Ux ? void 0 : Ux.overrides,
          kx = null === bx || void 0 === bx ? void 0 : bx.sessionMeta,
          sx = null === kx || void 0 === kx ? void 0 : kx.overrides,
          ax = !!zx && !vp(zx, sx),
          wx = !!fx && !vp(fx, null === kx || void 0 === kx ? void 0 : kx.attributes);
        if (Ux && Fx !== (null === bx || void 0 === bx ? void 0 : bx.sessionId) || wx || ax) {
          var Nx, lx;
          const xx = null != bx && Fx === bx.sessionId,
            px = Xp(xx ? bx : Cp({
              sessionId: Fx,
              isSampled: sp(Zx)
            }, Zx), bx, Zx),
            Ux = null === bx || void 0 === bx || null === (Nx = bx.sessionMeta) || void 0 === Nx || null === (Nx = Nx.attributes) || void 0 === Nx ? void 0 : Nx.previousSession;
          xx && null != Ux && Ux !== px.sessionId && (px.sessionMeta.attributes.previousSession = Ux), (null === (lx = px.sessionMeta.attributes) || void 0 === lx ? void 0 : lx.previousSession) === px.sessionId && delete px.sessionMeta.attributes.previousSession, gx(px),
            function(xx, px) {
              let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
                Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              var Px, Ux, bx;
              if (!px) return;
              const Fx = gx.serviceName,
                fx = null !== (Px = null !== (Ux = Zx.serviceName) && void 0 !== Ux ? Ux : null === (bx = xx.metas.value.app) || void 0 === bx ? void 0 : bx.name) && void 0 !== Px ? Px : "";
              Fx && Fx !== fx && xx.api.pushEvent(Lp, {
                serviceName: Fx,
                previousServiceName: fx
              })
            }(Zx, ax, zx, sx), Px = !0;
          try {
            Zx.api.setSession(px.sessionMeta)
          } finally {
            Px = !1
          }
        }
      }
    }

    function Dp(xx) {
      const px = {};
      for (const gx of Object.keys(xx)) {
        const Zx = xx[gx];
        void 0 !== Zx && (px[gx] = Zx)
      }
      return px
    }

    function Jp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return JSON.stringify(null !== xx && void 0 !== xx ? xx : {}, function() {
        const xx = new WeakSet;
        return function(px, gx) {
          if (Cx(gx) && null !== gx) {
            if (xx.has(gx)) return null;
            xx.add(gx)
          }
          return gx
        }
      }())
    }

    function Qp() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const px = {};
      for (const [gx, Zx] of Object.entries(xx)) px[gx] = Cx(Zx) && null !== Zx ? Jp(Zx) : String(Zx);
      return px
    }
    var Kp = class xx {
      constructor() {
        var px = this;
        let gx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lx;
        this.context = gx, this.adopting = !1, this.isAdopting = () => this.adopting, this.adoptSession = xx => {
          this.adopting = !0;
          try {
            var px;
            null === (px = this.context.api) || void 0 === px || px.setSession(xx)
          } finally {
            this.adopting = !1
          }
        }, this.updateSession = function() {
          let {
            refreshActivity: xx = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return px.updateUserSession({
            refreshActivity: xx
          })
        }, this.recordActivity = ep({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          updateInterval: Fx
        }), this.updateUserSession = Bp({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          adoptSession: this.adoptSession,
          updateInterval: Fx
        }, gx), this.init()
      }
      static removeUserSession() {
        gp(Px, xx.storageTypeLocal)
      }
      static storeUserSession(px) {
        pp(Px, Jp(px), xx.storageTypeLocal)
      }
      static fetchUserSession() {
        const px = xp(Px, xx.storageTypeLocal);
        return px ? JSON.parse(px) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var xx;
            this.updateSession({
              refreshActivity: !1
            });
            const px = null === (xx = this.context.api) || void 0 === xx || null === (xx = xx.getSession()) || void 0 === xx ? void 0 : xx.id;
            px && this.recordActivity(px)
          }
        })), this.context.metas.addListener(yp({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession
        }, this.context))
      }
    };
    Kp.storageTypeLocal = Rx;
    var Wp = class xx {
      constructor() {
        var px = this;
        let gx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lx;
        this.context = gx, this.isAdopting = () => !1, this.updateSession = function() {
          let {
            refreshActivity: xx = !0
          } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return px.updateUserSession({
            refreshActivity: xx
          })
        }, this.recordActivity = ep({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          updateInterval: Fx
        }), this.updateUserSession = Bp({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession,
          updateInterval: Fx
        }, gx), this.init()
      }
      static removeUserSession() {
        gp(Px, xx.storageTypeSession)
      }
      static storeUserSession(px) {
        pp(Px, Jp(px), xx.storageTypeSession)
      }
      static fetchUserSession() {
        const px = xp(Px, xx.storageTypeSession);
        return px ? JSON.parse(px) : null
      }
      init() {
        document.addEventListener("visibilitychange", (() => {
          if ("visible" === document.visibilityState) {
            var xx;
            this.updateSession({
              refreshActivity: !1
            });
            const px = null === (xx = this.context.api) || void 0 === xx || null === (xx = xx.getSession()) || void 0 === xx ? void 0 : xx.id;
            px && this.recordActivity(px)
          }
        })), this.context.metas.addListener(yp({
          fetchUserSession: xx.fetchUserSession,
          storeUserSession: xx.storeUserSession
        }, this.context))
      }
    };
    Wp.storageTypeSession = jx;
    const tp = new WeakMap;

    function Op(xx) {
      let px = tp.get(xx);
      if (!px) {
        let gx = [],
          Zx = [];
        px = {
          addSessionUpdateListener: xx => {
            gx.push(xx)
          },
          removeSessionUpdateListener: xx => {
            gx = gx.filter((px => px !== xx))
          },
          notifySessionUpdate: xx => {
            gx.forEach((px => px(xx)))
          },
          shouldCapture: () => Zx.every((xx => xx())),
          addCaptureFilter: xx => {
            Zx.push(xx)
          },
          removeCaptureFilter: xx => {
            Zx = Zx.filter((px => px !== xx))
          }
        }, tp.set(xx, px)
      }
      return px
    }
    var Vp = class {
      constructor(xx, px, gx) {
        this.metas = xx, this.transports = px, this.onActivate = gx, this.waiting = !1, this.shouldCapture = () => !document.prerendering, this.discard = () => null, this.recordUpdate = xx => {
          var px, gx, Zx;
          const Px = this.pending;
          var Ux, bx;
          if ("overrides" === xx.type) return void(this.pending = {
            reset: null !== (Ux = null === Px || void 0 === Px ? void 0 : Px.reset) && void 0 !== Ux && Ux,
            inheritOverrides: null === (bx = null === Px || void 0 === Px ? void 0 : Px.inheritOverrides) || void 0 === bx || bx,
            session: kp(kp({}, null === Px || void 0 === Px ? void 0 : Px.session), {}, {
              overrides: kp(kp({}, null === Px || void 0 === Px ? void 0 : Px.session.overrides), xx.overrides)
            })
          });
          const Fx = xx.session,
            fx = ix(Fx) || null != Fx && "id" in Fx && !Fx.id,
            zx = null !== (px = null === Fx || void 0 === Fx ? void 0 : Fx.overrides) && void 0 !== px ? px : null === Px || void 0 === Px ? void 0 : Px.session.overrides;
          this.pending = {
            reset: fx || !(null === Fx || void 0 === Fx ? void 0 : Fx.id) && null !== (gx = null === Px || void 0 === Px ? void 0 : Px.reset) && void 0 !== gx && gx,
            inheritOverrides: !(!xx.overrides && void 0 !== (null === Fx || void 0 === Fx ? void 0 : Fx.overrides)) && (null === (Zx = null === Px || void 0 === Px ? void 0 : Px.inheritOverrides) || void 0 === Zx || Zx),
            session: {
              id: null === Fx || void 0 === Fx ? void 0 : Fx.id,
              attributes: (null === Fx || void 0 === Fx ? void 0 : Fx.attributes) && kp({}, Fx.attributes),
              overrides: xx.overrides ? kp(kp({}, null === Px || void 0 === Px ? void 0 : Px.session.overrides), xx.overrides) : zx && kp({}, zx)
            }
          }
        }, this.activate = () => {
          this.waiting && this.shouldCapture() && (this.destroy(), this.onActivate(this.pending))
        }
      }
      initialize() {
        var xx, px;
        this.waiting = !0, Op(this.metas).addSessionUpdateListener(this.recordUpdate), Op(this.metas).addCaptureFilter(this.shouldCapture), this.transports.addBeforeSendHooks(this.discard), document.addEventListener("prerenderingchange", this.activate), null === (xx = (px = this.metas).addCaptureListener) || void 0 === xx || xx.call(px, this.activate), this.activate()
      }
      destroy() {
        var xx, px;
        this.waiting = !1, document.removeEventListener("prerenderingchange", this.activate), Op(this.metas).removeSessionUpdateListener(this.recordUpdate), null === (xx = (px = this.metas).removeCaptureListener) || void 0 === xx || xx.call(px, this.activate), Op(this.metas).removeCaptureFilter(this.shouldCapture), this.transports.removeBeforeSendHooks(this.discard)
      }
    };

    function Mp(xx) {
      return (null === xx || void 0 === xx ? void 0 : xx.persistent) ? Kp : Wp
    }

    function Gp() {}
    let Sp = function(xx) {
      return xx[xx.OFF = 0] = "OFF", xx[xx.ERROR = 1] = "ERROR", xx[xx.WARN = 2] = "WARN", xx[xx.INFO = 3] = "INFO", xx[xx.VERBOSE = 4] = "VERBOSE", xx
    }({});
    const ip = {
        debug: Gp,
        error: Gp,
        info: Gp,
        prefix: "Faro",
        warn: Gp
      },
      rp = 1;

    function mp(xx) {
      return mp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
        return typeof xx
      } : function(xx) {
        return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
      }, mp(xx)
    }

    function Ep(xx) {
      var px = function(xx, px) {
        if ("object" != mp(xx) || !xx) return xx;
        var gx = xx[Symbol.toPrimitive];
        if (void 0 !== gx) {
          var Zx = gx.call(xx, px || "default");
          if ("object" != mp(Zx)) return Zx;
          throw new TypeError("@@toPrimitive must return a primitive value.")
        }
        return ("string" === px ? String : Number)(xx)
      }(xx, "string");
      return "symbol" == mp(px) ? px : px + ""
    }

    function jp(xx, px, gx) {
      return (px = Ep(px)) in xx ? Object.defineProperty(xx, px, {
        value: gx,
        enumerable: !0,
        configurable: !0,
        writable: !0
      }) : xx[px] = gx, xx
    }

    function Rp(xx, px) {
      var gx = Object.keys(xx);
      if (Object.getOwnPropertySymbols) {
        var Zx = Object.getOwnPropertySymbols(xx);
        px && (Zx = Zx.filter((function(px) {
          return Object.getOwnPropertyDescriptor(xx, px).enumerable
        }))), gx.push.apply(gx, Zx)
      }
      return gx
    }

    function Ap(xx) {
      for (var px = 1; px < arguments.length; px++) {
        var gx = null != arguments[px] ? arguments[px] : {};
        px % 2 ? Rp(Object(gx), !0).forEach((function(px) {
          jp(xx, px, gx[px])
        })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(xx, Object.getOwnPropertyDescriptors(gx)) : Rp(Object(gx)).forEach((function(px) {
          Object.defineProperty(xx, px, Object.getOwnPropertyDescriptor(gx, px))
        }))
      }
      return xx
    }
    const xg = Ap({}, console);
    var pg = class {
        constructor() {
          this.unpatchedConsole = xg, this.internalLogger = ip, this.config = {}, this.metas = {}
        }
        logDebug() {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          this.internalLogger.debug(`${this.name}\n`, ...px)
        }
        logInfo() {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          this.internalLogger.info(`${this.name}\n`, ...px)
        }
        logWarn() {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          this.internalLogger.warn(`${this.name}\n`, ...px)
        }
        logError() {
          for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
          this.internalLogger.error(`${this.name}\n`, ...px)
        }
      },
      gg = class extends pg {
        constructor() {
          super(...arguments), this.api = {}, this.transports = {}
        }
      };
    const Zg = "2.12.1";
    var Pg = class extends gg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-session", this.version = Zg, this.isAdoptingSession = () => !1
      }
      sendSessionStartEvent(xx) {
        var px;
        const gx = xx.session;
        if (gx && gx.id !== (null === (px = this.notifiedSession) || void 0 === px ? void 0 : px.id)) {
          var Zx;
          if (this.isAdoptingSession()) return void(this.notifiedSession = gx);
          if (this.notifiedSession && this.notifiedSession.id === (null === (Zx = gx.attributes) || void 0 === Zx ? void 0 : Zx.previousSession)) return this.api.pushEvent(op, {}, void 0, {
            skipDedupe: !0
          }), void(this.notifiedSession = gx);
          this.notifiedSession = gx, this.api.pushEvent(hp, {}, void 0, {
            skipDedupe: !0
          })
        }
      }
      createInitialSession(xx, px, gx) {
        const Zx = null === gx || void 0 === gx ? void 0 : gx.session;
        let Px, Ux, bx = xx.fetchUserSession();
        if (px.persistent && px.maxSessionPersistenceTime && bx) {
          const xx = ap();
          bx.lastActivity < xx - px.maxSessionPersistenceTime && (Kp.removeUserSession(), bx = null)
        }
        const Fx = Hp(bx);
        if ((null === gx || void 0 === gx ? void 0 : gx.reset) || !Fx || (null === Zx || void 0 === Zx ? void 0 : Zx.id) && Zx.id !== (null === bx || void 0 === bx ? void 0 : bx.sessionId)) {
          var fx, zx, kx, sx, ax, wx;
          Ux = Cp({
            sessionId: (null === gx || void 0 === gx ? void 0 : gx.reset) ? void 0 : null !== (fx = null === Zx || void 0 === Zx ? void 0 : Zx.id) && void 0 !== fx ? fx : null === (zx = px.session) || void 0 === zx ? void 0 : zx.id,
            isSampled: sp(this)
          }, this);
          const xx = Ux.sessionId,
            Nx = gx && Fx ? null === bx || void 0 === bx || null === (kx = bx.sessionMeta) || void 0 === kx ? void 0 : kx.overrides : void 0,
            lx = Nx ? kp(kp({}, null === (sx = px.session) || void 0 === sx ? void 0 : sx.overrides), Nx) : null === (ax = px.session) || void 0 === ax ? void 0 : ax.overrides;
          Ux.sessionMeta = kp({
            id: xx,
            attributes: kp({
              isSampled: Ux.isSampled.toString()
            }, null === (wx = px.session) || void 0 === wx ? void 0 : wx.attributes)
          }, lx ? {
            overrides: lx
          } : {}), Px = hp
        } else {
          var Nx, lx;
          const xx = null === bx || void 0 === bx ? void 0 : bx.sessionId;
          Ux = Cp({
            sessionId: xx,
            isSampled: bx.isSampled || !1,
            started: null === bx || void 0 === bx ? void 0 : bx.started
          }, this);
          const gx = null === bx || void 0 === bx ? void 0 : bx.sessionMeta,
            Zx = kp(kp({}, null === (Nx = px.session) || void 0 === Nx ? void 0 : Nx.overrides), null === gx || void 0 === gx ? void 0 : gx.overrides);
          Ux.sessionMeta = kp(kp({}, px.session), {}, {
            id: xx,
            attributes: kp(kp(kp({}, null === (lx = px.session) || void 0 === lx ? void 0 : lx.attributes), null === gx || void 0 === gx ? void 0 : gx.attributes), {}, {
              isSampled: Ux.isSampled.toString()
            }),
            overrides: Zx
          }), Px = np
        }
        var Ix;
        if (Zx && (Ux.sessionMeta = kp(kp({}, Ux.sessionMeta), {}, {
            attributes: kp(kp(kp({}, null === (Ix = Ux.sessionMeta) || void 0 === Ix ? void 0 : Ix.attributes), Zx.attributes), {}, {
              isSampled: Ux.isSampled.toString()
            })
          }), Zx.overrides)) {
          const xx = (null === gx || void 0 === gx ? void 0 : gx.inheritOverrides) ? kp(kp({}, Ux.sessionMeta.overrides), Zx.overrides) : Zx.overrides;
          Object.keys(xx).length > 0 ? Ux.sessionMeta.overrides = xx : delete Ux.sessionMeta.overrides
        }
        return {
          initialSession: Ux,
          lifecycleType: Px
        }
      }
      registerBeforeSendHook(xx) {
        var px;
        this.beforeSendHook = px => {
          var gx, Zx;
          const Px = null === (gx = px.meta.session) || void 0 === gx ? void 0 : gx.id;
          Px && !this.transports.isPaused() && xx(Px);
          const Ux = null === (Zx = px.meta.session) || void 0 === Zx ? void 0 : Zx.attributes;
          if (Ux && "true" === (null === Ux || void 0 === Ux ? void 0 : Ux.isSampled)) {
            var bx;
            let xx = JSON.parse(JSON.stringify(px));
            const gx = null === (bx = xx.meta.session) || void 0 === bx ? void 0 : bx.attributes;
            var Fx;
            if (null === gx || void 0 === gx || delete gx.isSampled, 0 === Object.keys(null !== gx && void 0 !== gx ? gx : {}).length) null === (Fx = xx.meta.session) || void 0 === Fx || delete Fx.attributes;
            return xx
          }
          return null
        }, null === (px = this.transports) || void 0 === px || px.addBeforeSendHooks(this.beforeSendHook)
      }
      initialize() {
        var xx;
        this.logDebug("init session instrumentation");
        const px = document.prerendering;
        var gx;
        if ((null === (xx = this.config.sessionTracking) || void 0 === xx ? void 0 : xx.enabled) && (px || this.prerenderSession)) return null !== (gx = this.prerenderSession) && void 0 !== gx || (this.prerenderSession = new Vp(this.metas, this.transports, (xx => {
          this.prerenderSession = void 0, this.initializeSession(xx)
        }))), void this.prerenderSession.initialize();
        this.initializeSession()
      }
      initializeSession(xx) {
        const px = this.config.sessionTracking;
        if (null === px || void 0 === px ? void 0 : px.enabled) {
          var gx, Zx;
          const Px = Mp(px),
            Ux = new Px(this);
          this.isAdoptingSession = Ux.isAdopting, this.registerBeforeSendHook(Ux.recordActivity);
          const {
            initialSession: bx,
            lifecycleType: Fx
          } = this.createInitialSession(Px, px, xx);
          Px.storeUserSession(bx);
          const fx = bx.sessionMeta;
          this.notifiedSession = fx, this.api.setSession(fx), this.captureListener = () => {
            this.transports.isPaused() || Ux.updateSession({
              refreshActivity: !1
            })
          }, null === (gx = (Zx = this.metas).addCaptureListener) || void 0 === gx || gx.call(Zx, this.captureListener), Fx === hp && this.api.pushEvent(hp, {}, void 0, {
            skipDedupe: !0
          }), Fx === np && this.api.pushEvent(np, {}, void 0, {
            skipDedupe: !0
          })
        }
        this.sessionStartListener = this.sendSessionStartEvent.bind(this), this.metas.addListener(this.sessionStartListener)
      }
      destroy() {
        var xx, px, gx;
        (null === (xx = this.prerenderSession) || void 0 === xx || xx.destroy(), this.captureListener) && (null === (px = (gx = this.metas).removeCaptureListener) || void 0 === px || px.call(gx, this.captureListener), this.captureListener = void 0);
        this.beforeSendHook && (this.transports.removeBeforeSendHooks(this.beforeSendHook), this.beforeSendHook = void 0), this.sessionStartListener && (this.metas.removeListener(this.sessionStartListener), this.sessionStartListener = void 0)
      }
    };

    function Ug(xx, px, gx, Zx) {
      const Px = {
        filename: xx || document.location.href,
        function: px || "?"
      };
      return void 0 !== gx && (Px.lineno = gx), void 0 !== Zx && (Px.colno = Zx), Px
    }
    const bg = /^\s*at (?:(?![a-z]+:\/\/)([^(]+?) ?\((?:address at )?)?((?:file|https?|blob|chrome-extension|address|native|eval|webpack|<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
      Fg = /\((\S*)(?::(\d+))(?::(\d+))\)/,
      fg = /^(?=[\s\S]*?(?:\/|bundle|\.js|\[native code]))\s*(.*?)(?:\((.*?)\))?(?:^|@)?((?:file|https?|blob|chrome|webpack|resource|moz-extension|safari-extension|safari-web-extension|capacitor)?:\/.*?|\[native code]|[^@]*(?:bundle|\d+\.js)|\/[\w\-. /=]+)(?::(\d+))?(?::(\d+))?\s*$/i,
      zg = /(\S+) line (\d+)(?: > eval line \d+)* > eval/i,
      kg = "safari-extension",
      sg = "safari-web-extension",
      ag = /Minified React error #\d+;/i;

    function wg(xx, px) {
      const gx = null === xx || void 0 === xx ? void 0 : xx.includes(kg),
        Zx = !gx && (null === xx || void 0 === xx ? void 0 : xx.includes("safari-web-extension"));
      return gx || Zx ? [(null === xx || void 0 === xx ? void 0 : xx.includes("@")) ? xx.split("@")[0] : xx, gx ? `${kg}:${px}` : `${sg}:${px}`] : [xx, px]
    }
    const Ng = 1024;

    function lg(xx) {
      let px = [];
      xx.stacktrace ? px = xx.stacktrace.split("\n").filter(((xx, px) => px % 2 === 0)) : xx.stack && (px = xx.stack.split("\n"));
      const gx = px.reduce(((px, gx, Zx) => {
        if (gx.length > Ng) return px;
        let Px, Ux, bx, Fx, fx;
        if (Px = bg.exec(gx)) {
          if (Ux = Px[1], bx = Px[2], Fx = Px[3], fx = Px[4], null === bx || void 0 === bx ? void 0 : bx.startsWith("eval")) {
            const xx = Fg.exec(bx);
            xx && (bx = xx[1], Fx = xx[2], fx = xx[3])
          }
          bx = (null === bx || void 0 === bx ? void 0 : bx.startsWith("address at ")) ? bx.substring(11) : bx, [Ux, bx] = wg(Ux, bx)
        } else if (Px = fg.exec(gx)) {
          if (Ux = Px[1], bx = Px[3], Fx = Px[4], fx = Px[5], bx && bx.includes(" > eval")) {
            const xx = zg.exec(bx);
            xx && (Ux = Ux || "eval", bx = xx[1], Fx = xx[2])
          } else 0 === Zx && !fx && nx(xx.columnNumber) && (fx = String(xx.columnNumber + 1));
          [Ux, bx] = wg(Ux, bx)
        }
        return (bx || Ux) && px.push(Ug(bx, Ux, Fx ? Number(Fx) : void 0, fx ? Number(fx) : void 0)), px
      }), []);
      return ag.test(xx.message) ? gx.slice(1) : gx
    }

    function Ig(xx) {
      return {
        frames: lg(xx)
      }
    }
    const cg = "http-request-start",
      vg = "http-request-end";
    var dg = class xx {
      constructor() {
        this.subscribers = []
      }
      subscribe(xx) {
        return this.subscribers.push(xx), {
          unsubscribe: () => this.unsubscribe(xx)
        }
      }
      unsubscribe(xx) {
        this.subscribers = this.subscribers.filter((px => px !== xx))
      }
      notify(xx) {
        this.subscribers.forEach((px => px(xx)))
      }
      first() {
        const px = new xx,
          gx = xx => {
            px.notify(xx), Zx.unsubscribe()
          },
          Zx = this.subscribe(gx),
          Px = px.unsubscribe.bind(px);
        return this.withUnsubscribeOverride(px, Px, gx)
      }
      takeWhile(px) {
        const gx = new xx,
          Zx = xx => {
            px(xx) ? gx.notify(xx) : gx.unsubscribe(Zx)
          };
        this.subscribe(Zx);
        const Px = gx.unsubscribe.bind(gx);
        return this.withUnsubscribeOverride(gx, Px, Zx)
      }
      filter(px) {
        const gx = new xx,
          Zx = xx => {
            px(xx) && gx.notify(xx)
          };
        this.subscribe(Zx);
        const Px = gx.unsubscribe.bind(gx);
        return this.withUnsubscribeOverride(gx, Px, Zx)
      }
      merge() {
        const px = new xx,
          gx = [];
        for (var Zx = arguments.length, Px = new Array(Zx), Ux = 0; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
        Px.forEach((xx => {
          const Zx = xx.subscribe((xx => {
            px.notify(xx)
          }));
          gx.push(Zx)
        }));
        const bx = px.unsubscribeAll.bind(px);
        return px.unsubscribe = () => {
          gx.forEach((xx => xx.unsubscribe())), bx()
        }, px
      }
      withUnsubscribeOverride(xx, px, gx) {
        return xx.unsubscribe = xx => {
          px(xx), this.unsubscribe(gx)
        }, xx
      }
      unsubscribeAll() {
        this.subscribers = []
      }
    };
    let Yg = function(xx) {
      return xx.TRACE = "trace", xx.DEBUG = "debug", xx.INFO = "info", xx.LOG = "log", xx.WARN = "warn", xx.ERROR = "error", xx
    }({});
    const qg = "log",
      hg = ["trace", "debug", "info", "log", "warn", "error"];
    let ng, og = !1;
    const Lg = /^(?:[Uu]ncaught (?:exception: )?)?(?:((?:Eval|Internal|Range|Reference|Syntax|Type|URI|)Error): )?(.*)$/i,
      Tg = "Error",
      Cg = xx => xx.map((xx => Cx(xx) ? Jp(xx) : String(xx))).join(" ");

    function Hg(xx) {
      let px, gx, Zx, Px, Ux = [];
      if (Wx(xx) && xx.error) px = xx.error.message, gx = xx.error.name, Ux = lg(xx.error);
      else if ((Zx = tx(xx)) || Ox(xx)) {
        const {
          name: Px,
          message: Ux
        } = xx;
        gx = null !== Px && void 0 !== Px ? Px : Zx ? "DOMError" : "DOMException", px = Ux ? `${gx}: ${Ux}` : gx
      } else Kx(xx) ? (gx = xx.name, px = xx.message, Ux = lg(xx)) : (Cx(xx) || (Px = Jx(xx))) && (gx = Px ? xx.constructor.name : void 0, px = `Non-Error exception captured with keys: ${Object.keys(xx)}`);
      return [px, gx, Ux]
    }

    function Bg(xx) {
      const [px, gx, Zx, Px, Ux] = xx;
      let bx, Fx, fx = [];
      const zx = hx(px),
        kx = Ug(gx, "?", Zx, Px);
      return Ux || !zx ? ([bx, Fx, fx] = Hg(null !== Ux && void 0 !== Ux ? Ux : px), 0 === fx.length && (fx = [kx])) : zx && ([bx, Fx] = function(xx) {
        var px, gx;
        const Zx = xx.match(Lg),
          Px = null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx[1]) && void 0 !== px ? px : Tg;
        return [null !== (gx = null === Zx || void 0 === Zx ? void 0 : Zx[2]) && void 0 !== gx ? gx : xx, Px]
      }(px), fx = [kx]), {
        value: bx,
        type: Fx,
        stackFrames: fx
      }
    }

    function eg(xx, px) {
      return Kx(xx[0]) ? Bg(xx) : {
        value: px(xx)
      }
    }
    const Xg = xx => xx.map((xx => {
      try {
        return String(xx)
      } catch (px) {
        return ""
      }
    })).join(" ");
    var yg = class xx extends gg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-console", this.version = Zg, this.errorSerializer = Xg
      }
      initialize() {
        var px, gx;
        const Zx = this.config.consoleInstrumentation,
          Px = (null === Zx || void 0 === Zx ? void 0 : Zx.serializeErrors) || !!(null === Zx || void 0 === Zx ? void 0 : Zx.errorSerializer);
        this.errorSerializer = Px ? null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx.errorSerializer) && void 0 !== px ? px : Cg : Xg;
        const Ux = null !== (gx = null === Zx || void 0 === Zx ? void 0 : Zx.disabledLevels) && void 0 !== gx ? gx : xx.defaultDisabledLevels,
          bx = function(xx) {
            if (ng || (ng = new dg), !og) {
              const px = null !== xx && void 0 !== xx ? xx : xg;
              hg.forEach((xx => {
                console[xx] = function() {
                  for (var gx, Zx = arguments.length, Px = new Array(Zx), Ux = 0; Ux < Zx; Ux++) Px[Ux] = arguments[Ux];
                  ng.notify({
                    type: "console",
                    level: xx,
                    args: Px
                  }), null === (gx = px[xx]) || void 0 === gx || gx.apply(console, Px)
                }
              })), og = !0
            }
            return ng
          }(this.unpatchedConsole);
        this.subscription = bx.subscribe((px => {
          let {
            level: gx,
            args: Px
          } = px;
          if (!Ux.includes(gx)) try {
            if (gx !== Yg.ERROR || (null === Zx || void 0 === Zx ? void 0 : Zx.consoleErrorAsLog))
              if (gx === Yg.ERROR && (null === Zx || void 0 === Zx ? void 0 : Zx.consoleErrorAsLog)) {
                const {
                  value: px,
                  type: Zx,
                  stackFrames: Ux
                } = eg(Px, this.errorSerializer);
                this.api.pushLog(px ? [xx.consoleErrorPrefix + px] : Px, {
                  level: gx,
                  context: {
                    value: null !== px && void 0 !== px ? px : "",
                    type: null !== Zx && void 0 !== Zx ? Zx : "",
                    stackFrames: (null === Ux || void 0 === Ux ? void 0 : Ux.length) ? Cg(Ux) : ""
                  }
                })
              } else this.api.pushLog(Px, {
                level: gx
              });
            else {
              const {
                value: px,
                type: gx,
                stackFrames: Zx
              } = eg(Px, this.errorSerializer);
              if (px && !gx && !Zx) return void this.api.pushError(new Error(xx.consoleErrorPrefix + px));
              this.api.pushError(new Error(xx.consoleErrorPrefix + px), {
                type: gx,
                stackFrames: Zx
              })
            }
          } catch (bx) {
            this.logError(bx)
          }
        }))
      }
      destroy() {
        var xx;
        null === (xx = this.subscription) || void 0 === xx || xx.unsubscribe(), this.subscription = void 0
      }
    };
    yg.defaultDisabledLevels = [Yg.DEBUG, Yg.TRACE, Yg.LOG], yg.consoleErrorPrefix = "console.error: ";
    const Dg = [];
    var Jg = class extends gg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-errors", this.version = Zg
      }
      initialize() {
        this.logDebug("Initializing"),
          function(xx) {
            const px = window.onerror;
            window.onerror = function() {
              for (var gx = arguments.length, Zx = new Array(gx), Px = 0; Px < gx; Px++) Zx[Px] = arguments[Px];
              try {
                const {
                  value: px,
                  type: gx,
                  stackFrames: Px
                } = Bg(Zx), Ux = Zx[4];
                if (px) {
                  const Zx = {
                    type: gx,
                    stackFrames: Px
                  };
                  null != Ux && (Zx.originalError = Ux), xx.pushError(new Error(px), Zx)
                }
              } finally {
                null === px || void 0 === px || px.apply(window, Zx)
              }
            }
          }(this.api),
          function(xx) {
            const px = px => {
              var gx;
              let Zx, Px, Ux = px;
              if (Ux.reason) Ux = px.reason;
              else if (null === (gx = px.detail) || void 0 === gx ? void 0 : gx.reason) {
                var bx;
                Ux = null === (bx = px.detail) || void 0 === bx ? void 0 : bx.reason
              }
              let Fx = [];
              yx(Ux) ? (Zx = `Non-Error promise rejection captured with value: ${String(Ux)}`, Px = "UnhandledRejection") : [Zx, Px, Fx] = Hg(Ux), Zx && xx.pushError(new Error(Zx), {
                type: Px,
                stackFrames: Fx
              })
            };
            window.addEventListener("unhandledrejection", px), Dg.push(px)
          }(this.api)
      }
    };
    const Qg = "unknown";
    var Kg = class extends gg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-view", this.version = Zg, this.waitingForActivation = !1, this.sendViewChangedEvent = xx => {
          var px;
          if (this.waitingForActivation || document.prerendering) return;
          const gx = xx.view;
          if (gx && gx.name !== (null === (px = this.notifiedView) || void 0 === px ? void 0 : px.name)) {
            var Zx, Px, Ux;
            const xx = null !== (Zx = null === (Px = this.notifiedView) || void 0 === Px ? void 0 : Px.name) && void 0 !== Zx ? Zx : Qg;
            this.notifiedView = gx, this.api.pushEvent(qp, {
              fromView: xx,
              toView: null !== (Ux = gx.name) && void 0 !== Ux ? Ux : Qg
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
    class Wg {
      t;
      o = 0;
      i = [];
      l(xx) {
        if (xx.hadRecentInput) return;
        const px = this.i[0],
          gx = this.i.at(-1);
        this.o && px && gx && xx.startTime - gx.startTime < 1e3 && xx.startTime - px.startTime < 5e3 ? (this.o += xx.value, this.i.push(xx)) : (this.o = xx.value, this.i = [xx]), this.t?.(xx)
      }
    }
    const tg = () => {
        const xx = performance.getEntriesByType("navigation")[0];
        if (xx && xx.responseStart > 0 && xx.responseStart < performance.now()) return xx
      },
      Og = xx => {
        if ("loading" === document.readyState) return "loading";
        const px = tg();
        if (px) {
          if (xx < px.domInteractive) return "loading";
          if (0 === px.domContentLoadedEventStart || xx < px.domContentLoadedEventStart) return "dom-interactive";
          if (0 === px.domComplete || xx < px.domComplete) return "dom-content-loaded"
        }
        return "complete"
      },
      Vg = xx => {
        const px = xx.nodeName;
        return 1 === xx.nodeType ? px.toLowerCase() : px.toUpperCase().replace(/^#/, "")
      },
      Mg = xx => {
        let px = "";
        try {
          for (; 9 !== xx?.nodeType;) {
            const gx = xx,
              Zx = gx.id ? "#" + gx.id : [Vg(gx), ...Array.from(gx.classList ?? []).sort()].join(".");
            if (px.length + Zx.length > 99) return px || Zx;
            if (px = px ? Zx + ">" + px : Zx, gx.id) break;
            xx = gx.parentNode
          }
        } catch {}
        return px
      },
      Gg = new WeakMap;

    function Sg(xx, px) {
      let gx = Gg.get(px);
      return gx || (gx = new WeakMap, Gg.set(px, gx)), gx.get(xx) || gx.set(xx, new px), gx.get(xx)
    }
    let ug = -1;
    const ig = () => ug,
      rg = xx => {
        addEventListener("pageshow", (px => {
          px.persisted && (ug = px.timeStamp, xx(px))
        }), !0)
      },
      mg = (xx, px, gx, Zx) => {
        let Px, Ux;
        return bx => {
          px.value >= 0 && (bx || Zx) && (Ux = px.value - (Px ?? 0), (Ux || void 0 === Px) && (Px = px.value, px.delta = Ux, px.rating = ((xx, px) => xx > px[1] ? "poor" : xx > px[0] ? "needs-improvement" : "good")(px.value, gx), xx(px)))
        }
      },
      Eg = xx => {
        requestAnimationFrame((() => requestAnimationFrame((() => xx()))))
      },
      jg = () => tg()?.activationStart ?? 0;
    let Rg = -1;
    const Ag = new Set,
      xZ = () => "hidden" !== document.visibilityState || document.prerendering ? 1 / 0 : 0,
      pZ = xx => {
        if ("hidden" === document.visibilityState) {
          if ("visibilitychange" === xx.type)
            for (const xx of Ag) xx();
          isFinite(Rg) || (Rg = "visibilitychange" === xx.type ? xx.timeStamp : 0, removeEventListener("prerenderingchange", pZ, !0))
        }
      },
      gZ = function() {
        if (arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && (Rg = 1 / 0), Rg < 0) {
          const xx = jg(),
            px = document.prerendering ? void 0 : globalThis.performance.getEntriesByType("visibility-state").find((px => "hidden" === px.name && px.startTime >= xx))?.startTime;
          Rg = px ?? xZ(), addEventListener("visibilitychange", pZ, !0), addEventListener("prerenderingchange", pZ, !0), rg((() => {
            setTimeout((() => {
              Rg = xZ()
            }))
          }))
        }
        return {
          get firstHiddenTime() {
            return Rg
          },
          onHidden(xx) {
            Ag.add(xx)
          }
        }
      },
      ZZ = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          Px = arguments.length > 4 ? arguments[4] : void 0,
          Ux = arguments.length > 5 ? arguments[5] : void 0,
          bx = arguments.length > 6 ? arguments[6] : void 0;
        const Fx = tg(),
          fx = Fx?.navigationId || 0;
        let zx = "navigate";
        return gx ? zx = gx : ig() >= 0 ? zx = "back-forward-cache" : Fx && (document.prerendering || jg() > 0 ? zx = "prerender" : document.wasDiscarded ? zx = "restore" : Fx.type && (zx = Fx.type.replace(/_/g, "-"))), {
          name: xx,
          value: px,
          rating: "good",
          delta: 0,
          entries: [],
          id: `v6-${Date.now()}-${Math.floor(8999999999999*Math.random())+1e12}`,
          navigationType: zx,
          navigationId: Zx || fx,
          navigationInteractionId: Px,
          navigationURL: Ux || Fx?.name,
          navigationStartTime: bx || 0
        }
      },
      PZ = function(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        try {
          const Zx = xx.filter((xx => PerformanceObserver.supportedEntryTypes.includes(xx)));
          if (Zx.length > 0) {
            const xx = new PerformanceObserver((xx => {
              queueMicrotask((() => {
                const gx = xx.getEntries();
                Zx.length > 1 && gx.sort(((xx, px) => xx.startTime + xx.duration - (px.startTime + px.duration))), px(gx)
              }))
            }));
            for (const px of Zx) xx.observe({
              type: px,
              buffered: !0,
              ...gx
            });
            return xx
          }
        } catch {}
      },
      UZ = xx => globalThis.PerformanceObserver?.supportedEntryTypes?.includes("soft-navigation") && "function" == typeof globalThis.PerformanceSoftNavigation?.prototype?.getLargestInteractionContentfulPaint && xx && xx.reportSoftNavs,
      bZ = (xx, px) => {
        if (xx.set(px.navigationId, px), xx.size > 2) {
          const px = xx.keys().next().value;
          void 0 !== px && xx.delete(px)
        }
      },
      FZ = xx => {
        let px = !1;
        return () => {
          px || (xx(), px = !0)
        }
      };
    class fZ {
      u
    }
    const zZ = xx => {
        document.prerendering ? addEventListener("prerenderingchange", xx, !0) : xx()
      },
      kZ = [1800, 3e3],
      sZ = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gx = UZ(px);
        zZ((() => {
          const Zx = Sg(px, fZ),
            Px = gZ();
          let Ux, bx = ZZ("FCP");
          const Fx = PZ(["paint"], (xx => {
            for (const px of xx) "first-contentful-paint" === px.name && (Fx.disconnect(), px.startTime < Px.firstHiddenTime && (bx.value = Math.max(px.startTime - jg(), 0), bx.entries.push(px), bx.navigationId = px.navigationId || bx.navigationId, Ux(!0)))
          }));
          Fx && (Ux = mg(xx, bx, kZ, px.reportAllChanges), rg((gx => {
            bx = ZZ("FCP", -1, "back-forward-cache", bx.navigationId, bx.navigationInteractionId, bx.navigationURL, ig()), Ux = mg(xx, bx, kZ, px.reportAllChanges), Eg((() => {
              bx.value = performance.now() - gx.timeStamp, Ux(!0)
            }))
          }))), gx && PZ(["soft-navigation"], (gx => {
            gx.forEach((gx => {
              Zx.u && gx.navigationId && bZ(Zx.u, gx);
              const Px = Math.max((gx.presentationTime || gx.paintTime || 0) - gx.startTime, 0);
              bx = ZZ("FCP", Px, "soft-navigation", gx.navigationId, gx.interactionId, gx.name, gx.startTime), Ux = mg(xx, bx, kZ, px.reportAllChanges), Ux(!0)
            }))
          }), px)
        }))
      },
      aZ = [.1, .25],
      wZ = xx => xx.find((xx => 1 === xx.node?.nodeType)) || xx[0];
    let NZ = 0,
      lZ = 1 / 0,
      IZ = 0;
    const cZ = xx => {
      for (const px of xx) px.interactionId && (lZ = Math.min(lZ, px.interactionId), IZ = Math.max(IZ, px.interactionId), NZ = IZ ? (IZ - lZ) / 7 + 1 : 0)
    };
    let vZ;
    const dZ = () => vZ ? NZ : performance.interactionCount ?? 0;
    class YZ {
      h = 0;
      v = [];
      p = new Map;
      m;
      M;
      T() {
        return dZ() - this.h
      }
      D() {
        this.h = dZ(), this.v.length = 0, this.p.clear()
      }
      S(xx) {
        const px = this.T(),
          gx = Math.min(this.v.length - 1, Math.floor(px / 50));
        return !px || -1 !== gx || "soft-navigation" !== xx && "back-forward-cache" !== xx ? this.v[gx] : {
          k: 8,
          id: -1,
          entries: []
        }
      }
      l(xx) {
        if (this.m?.(xx), !xx.interactionId) return;
        const px = this.v.at(-1);
        let gx = this.p.get(xx.interactionId);
        if (gx || this.v.length < 10 || xx.duration > px.k) {
          if (gx ? xx.duration > gx.k ? (gx.entries = [xx], gx.k = xx.duration) : xx.duration === gx.k && xx.startTime === gx.entries[0].startTime && gx.entries.push(xx) : (gx = {
              id: xx.interactionId,
              entries: [xx],
              k: xx.duration
            }, this.p.set(gx.id, gx), this.v.push(gx)), this.v.sort(((xx, px) => px.k - xx.k)), this.v.length > 10) {
            const xx = this.v.splice(10);
            for (const px of xx) this.p.delete(px.id)
          }
          this.M?.(gx)
        }
      }
    }
    const qZ = xx => {
        const px = "requestIdleCallback" in globalThis ? 1e3 : 0,
          gx = globalThis.requestIdleCallback || setTimeout,
          Zx = globalThis.cancelIdleCallback || clearTimeout;
        if ("hidden" === document.visibilityState) xx();
        else {
          const Px = FZ(xx);
          let Ux = -1;
          const bx = () => {
            Zx(Ux), Px()
          };
          addEventListener("visibilitychange", bx, {
            once: !0,
            capture: !0
          }), Ux = gx((() => {
            removeEventListener("visibilitychange", bx, {
              capture: !0
            }), Px()
          }), {
            timeout: px
          })
        }
      },
      hZ = [200, 500],
      nZ = function(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const gx = Sg(px = Object.assign({}, px), YZ);
        let Zx = [],
          Px = [],
          Ux = 0;
        const bx = new WeakMap,
          Fx = new WeakMap;
        let fx = !1;
        const zx = () => {
            fx || (fx = !0, qZ(kx))
          },
          kx = () => {
            const xx = new Set(gx.v.map((xx => bx.get(xx.entries[0])))),
              px = Px.length - 10;
            Px = Px.filter(((gx, Zx) => Zx >= px || xx.has(gx)));
            const Fx = new Set;
            for (const gx of Px) {
              const xx = sx(gx.startTime, gx.processingEnd);
              for (const px of xx) Fx.add(px)
            }
            const zx = Zx.length - 10;
            Zx = Zx.filter(((xx, px) => Fx.has(xx) || px >= zx && xx.startTime > Ux)), fx = !1
          };
        gx.m = xx => {
          const gx = xx.startTime + xx.duration;
          let Zx;
          Ux = Math.max(Ux, xx.processingEnd);
          for (let Ux = Px.length - 1; Ux >= 0; Ux--) {
            const bx = Px[Ux];
            if (Math.abs(gx - bx.renderTime) <= 8) {
              Zx = bx, Zx.startTime = Math.min(xx.startTime, Zx.startTime), Zx.processingStart = Math.min(xx.processingStart, Zx.processingStart), Zx.processingEnd = Math.max(xx.processingEnd, Zx.processingEnd), px.includeProcessedEventEntries && Zx.entries.push(xx);
              break
            }
          }
          Zx || (Zx = {
            startTime: xx.startTime,
            processingStart: xx.processingStart,
            processingEnd: xx.processingEnd,
            renderTime: gx,
            entries: px.includeProcessedEventEntries ? [xx] : []
          }, Px.push(Zx)), xx.interactionId && bx.set(xx, Zx), zx()
        }, gx.M = xx => {
          if (!Fx.get(xx)) {
            const gx = xx.entries.find((xx => xx.target))?.target;
            if (gx) {
              const Zx = px.generateTarget?.(gx) ?? Mg(gx);
              Fx.set(xx, Zx)
            } else {
              const px = xx.entries.find((xx => xx.targetSelector))?.targetSelector;
              px && Fx.set(xx, px)
            }
          }
        };
        const sx = (xx, px) => {
          const gx = [];
          for (const Px of Zx)
            if (!(Px.startTime + Px.duration < xx)) {
              if (Px.startTime > px) break;
              gx.push(Px)
            } return gx
        };
        PZ(["long-animation-frame"], (xx => {
            Zx = Zx.concat(xx), zx()
          }), px),
          function(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            if (!globalThis.PerformanceEventTiming || !("interactionId" in PerformanceEventTiming.prototype)) return;
            const gx = gZ();
            zZ((() => {
              "interactionCount" in performance || vZ || (vZ = PZ(["event"], cZ, {
                durationThreshold: 0
              }));
              let Zx, Px = ZZ("INP");
              const Ux = Sg(px, YZ),
                bx = (gx, bx, Fx, fx, zx) => {
                  Ux.D(), Px = ZZ("INP", -1, gx, bx, Fx, fx, zx), Zx = mg(xx, Px, hZ, px.reportAllChanges)
                },
                Fx = () => {
                  const xx = Ux.S(Px.navigationType);
                  xx && xx.k !== Px.value && (Px.value = xx.k, Px.entries = xx.entries, Zx())
                },
                fx = xx => {
                  Fx(), Zx(!0), bx("soft-navigation", xx.navigationId, xx.interactionId, xx.name, xx.startTime)
                },
                zx = function(xx) {
                  let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
                  qZ((() => {
                    for (const px of xx) "soft-navigation" !== px.entryType ? Ux.l(px) : fx(px);
                    Fx(), px && Zx(!0)
                  }))
                },
                kx = ["event", "first-input"];
              UZ(px) && kx.push("soft-navigation");
              const sx = PZ(kx, zx, {
                ...px,
                durationThreshold: px.durationThreshold ?? 40
              });
              Zx = mg(xx, Px, hZ, px.reportAllChanges), sx && (gx.onHidden((() => {
                zx(sx.takeRecords(), !0)
              })), rg((() => {
                bx("back-forward-cache", Px.navigationId, Px.navigationInteractionId, Px.navigationURL, ig())
              })))
            }))
          }((px => {
            xx((xx => {
              if (0 === xx.entries.length) {
                const px = xx.navigationStartTime || 0,
                  gx = {
                    processedEventEntries: [],
                    longAnimationFrameEntries: [],
                    inputDelay: 0,
                    processingDuration: 0,
                    presentationDelay: xx.value,
                    loadState: Og(px)
                  };
                return Object.assign(xx, {
                  attribution: gx
                })
              }
              const px = xx.entries[0],
                Zx = bx.get(px),
                Px = Math.max(Zx.processingStart, px.startTime),
                Ux = Math.max(px.startTime + px.duration, Px),
                fx = Math.min(Zx.processingEnd, Ux),
                zx = Zx.entries.sort(((xx, px) => xx.processingStart - px.processingStart)),
                kx = sx(px.startTime, fx),
                ax = gx.p.get(px.interactionId),
                wx = {
                  interactionTarget: Fx.get(ax),
                  interactionType: px.name.startsWith("key") ? "keyboard" : "pointer",
                  interactionTime: px.startTime,
                  nextPaintTime: Ux,
                  processedEventEntries: zx,
                  longAnimationFrameEntries: kx,
                  inputDelay: Px - px.startTime,
                  processingDuration: fx - Px,
                  presentationDelay: Ux - fx,
                  loadState: Og(px.startTime),
                  longestScript: void 0,
                  totalScriptDuration: void 0,
                  totalStyleAndLayoutDuration: void 0,
                  totalPaintDuration: void 0,
                  totalUnattributedDuration: void 0
                };
              return (xx => {
                const px = xx.interactionTime,
                  gx = xx.nextPaintTime;
                if (!xx.longAnimationFrameEntries?.length || !px || !gx) return;
                const Zx = xx.inputDelay,
                  Px = xx.processingDuration;
                let Ux, bx, Fx = 0,
                  fx = 0,
                  zx = 0,
                  kx = 0;
                for (const wx of xx.longAnimationFrameEntries) {
                  fx = fx + wx.startTime + wx.duration - wx.styleAndLayoutStart;
                  for (const xx of wx.scripts) {
                    const gx = xx.startTime + xx.duration;
                    if (gx < px) continue;
                    const zx = gx - Math.max(px, xx.startTime),
                      sx = xx.duration ? zx / xx.duration * xx.forcedStyleAndLayoutDuration : 0;
                    Fx += zx - sx, fx += sx, zx > kx && (bx = xx.startTime < px + Zx ? "input-delay" : xx.startTime >= px + Zx + Px ? "presentation-delay" : "processing-duration", Ux = xx, kx = zx)
                  }
                }
                const sx = xx.longAnimationFrameEntries.at(-1),
                  ax = sx ? sx.startTime + sx.duration : 0;
                ax >= px + Zx + Px && (zx = gx - ax), Ux && bx && (xx.longestScript = {
                  entry: Ux,
                  subpart: bx,
                  intersectingDuration: kx
                }), xx.totalScriptDuration = Fx, xx.totalStyleAndLayoutDuration = fx, xx.totalPaintDuration = zx, xx.totalUnattributedDuration = gx - px - Fx - fx - zx
              })(wx), Object.assign(xx, {
                attribution: wx
              })
            })(px))
          }), px)
      };
    class oZ {
      m;
      u;
      l(xx) {
        this.m?.(xx)
      }
    }
    const LZ = [2500, 4e3];
    let TZ = 50;
    const CZ = [];
    PZ(["resource"], (xx => {
      for (const px of xx) CZ.push(px), CZ.length > TZ && CZ.shift()
    }));
    const HZ = [800, 1800],
      BZ = xx => {
        document.prerendering ? zZ((() => BZ(xx))) : "complete" !== document.readyState ? addEventListener("load", (() => BZ(xx)), !0) : setTimeout(xx)
      },
      eZ = "load_state",
      XZ = "time_to_first_byte";
    var yZ = class {
        constructor(xx, px) {
          this.corePushMeasurement = xx, this.webVitalConfig = px
        }
        initialize() {
          this.measureCLS(), this.measureFCP(), this.measureINP(), this.measureLCP(), this.measureTTFB()
        }
        measureCLS() {
          var xx;
          ! function(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const gx = Sg(px = Object.assign({}, px), Wg),
              Zx = new WeakMap;
            gx.t = xx => {
                if (xx?.sources?.length) {
                  const gx = wZ(xx.sources),
                    Px = gx?.node;
                  if (Px) {
                    const xx = px.generateTarget?.(Px) ?? Mg(Px);
                    Zx.set(gx, xx)
                  }
                }
              },
              function(xx) {
                let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
                const gx = gZ();
                sZ(FZ((() => {
                  let Zx, Px = ZZ("CLS", 0);
                  const Ux = Sg(px, Wg),
                    bx = (gx, bx, Fx, fx, zx) => {
                      Px = ZZ("CLS", 0, gx, bx, Fx, fx, zx), Ux.o = 0, Zx = mg(xx, Px, aZ, px.reportAllChanges)
                    },
                    Fx = function() {
                      let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
                      Ux.o > Px.value && (Px.value = Ux.o, Px.entries = Ux.i), Zx(xx)
                    },
                    fx = xx => {
                      Fx(!0), bx("soft-navigation", xx.navigationId, xx.interactionId, xx.name, xx.startTime)
                    },
                    zx = xx => {
                      for (const px of xx) "soft-navigation" !== px.entryType ? Ux.l(px) : fx(px);
                      Fx()
                    },
                    kx = ["layout-shift"];
                  UZ(px) && kx.push("soft-navigation");
                  const sx = PZ(kx, zx);
                  sx && (Zx = mg(xx, Px, aZ, px.reportAllChanges), gx.onHidden((() => {
                    zx(sx.takeRecords()), Zx(!0)
                  })), rg((() => {
                    bx("back-forward-cache", Px.navigationId, Px.navigationInteractionId, Px.navigationURL, ig()), Eg(Zx)
                  })), setTimeout(Zx))
                })))
              }((px => {
                xx((xx => {
                  let px = {};
                  if (xx.entries.length) {
                    const gx = xx.entries.reduce(((xx, px) => xx.value > px.value ? xx : px));
                    if (gx?.sources?.length) {
                      const xx = wZ(gx.sources);
                      xx && (px = {
                        largestShiftTarget: Zx.get(xx),
                        largestShiftTime: gx.startTime,
                        largestShiftValue: gx.value,
                        largestShiftSource: xx,
                        largestShiftEntry: gx,
                        loadState: Og(gx.startTime)
                      })
                    }
                  }
                  return Object.assign(xx, {
                    attribution: px
                  })
                })(px))
              }), px)
          }((xx => {
            const {
              loadState: px,
              largestShiftValue: gx,
              largestShiftTime: Zx,
              largestShiftTarget: Px
            } = xx.attribution, Ux = this.buildInitialValues(xx);
            this.addIfPresent(Ux, "largest_shift_value", gx), this.addIfPresent(Ux, "largest_shift_time", Zx);
            const bx = this.buildInitialContext(xx);
            this.addIfPresent(bx, eZ, px), this.addIfPresent(bx, "largest_shift_target", Px), this.pushMeasurement(Ux, bx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureFCP() {
          var xx;
          ! function(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            const gx = Sg(px = Object.assign({}, px), fZ);
            UZ(px) && (gx.u = new Map), sZ((px => {
              xx((xx => {
                let px = {
                  timeToFirstByte: 0,
                  firstByteToFCP: xx.value,
                  loadState: Og(ig())
                };
                if ("soft-navigation" !== xx.navigationType) {
                  if (xx.entries.length) {
                    const gx = tg(),
                      Zx = xx.entries.at(-1);
                    if (gx) {
                      const Px = gx.responseStart,
                        Ux = gx.activationStart || 0,
                        bx = Math.max(0, Px - Ux);
                      px = {
                        timeToFirstByte: bx,
                        firstByteToFCP: xx.value - bx,
                        loadState: Og(xx.entries[0].startTime),
                        navigationEntry: gx,
                        fcpEntry: Zx
                      }
                    }
                  }
                } else {
                  const Zx = gx.u?.get(xx.navigationId);
                  Zx && (px = {
                    timeToFirstByte: 0,
                    firstByteToFCP: xx.value,
                    loadState: "complete",
                    navigationEntry: Zx
                  })
                }
                return Object.assign(xx, {
                  attribution: px
                })
              })(px))
            }), px)
          }((xx => {
            const {
              firstByteToFCP: px,
              timeToFirstByte: gx,
              loadState: Zx
            } = xx.attribution, Px = this.buildInitialValues(xx);
            this.addIfPresent(Px, "first_byte_to_fcp", px), this.addIfPresent(Px, XZ, gx);
            const Ux = this.buildInitialContext(xx);
            this.addIfPresent(Ux, eZ, Zx), this.pushMeasurement(Px, Ux)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureINP() {
          var xx;
          nZ((xx => {
            var px;
            const {
              interactionTime: gx,
              presentationDelay: Zx,
              inputDelay: Px,
              processingDuration: Ux,
              nextPaintTime: bx,
              loadState: Fx,
              interactionTarget: fx,
              interactionType: zx,
              totalScriptDuration: kx,
              totalStyleAndLayoutDuration: sx,
              totalPaintDuration: ax,
              totalUnattributedDuration: wx,
              longestScript: Nx
            } = xx.attribution, lx = this.buildInitialValues(xx);
            this.addIfPresent(lx, "interaction_time", gx), this.addIfPresent(lx, "presentation_delay", Zx), this.addIfPresent(lx, "input_delay", Px), this.addIfPresent(lx, "processing_duration", Ux), this.addIfPresent(lx, "next_paint_time", bx), this.addNumberIfDefined(lx, "total_script_duration", kx), this.addNumberIfDefined(lx, "total_style_and_layout_duration", sx), this.addNumberIfDefined(lx, "total_paint_duration", ax), this.addNumberIfDefined(lx, "total_unattributed_duration", wx), this.addNumberIfDefined(lx, "longest_script_intersecting_duration", null === Nx || void 0 === Nx ? void 0 : Nx.intersectingDuration);
            const Ix = this.buildInitialContext(xx);
            this.addIfPresent(Ix, eZ, Fx), this.addIfPresent(Ix, "interaction_target", fx), this.addIfPresent(Ix, "interaction_type", zx), this.addIfPresent(Ix, "longest_script_subpart", null === Nx || void 0 === Nx ? void 0 : Nx.subpart), this.addIfPresent(Ix, "longest_script_invoker_type", null === Nx || void 0 === Nx ? void 0 : Nx.entry.invokerType), (null === (px = this.webVitalConfig) || void 0 === px ? void 0 : px.trackAttributionSources) && (this.addIfPresent(Ix, "longest_script_invoker", null === Nx || void 0 === Nx ? void 0 : Nx.entry.invoker), this.addIfPresent(Ix, "longest_script_source_url", null === Nx || void 0 === Nx ? void 0 : Nx.entry.sourceURL), this.addIfPresent(Ix, "longest_script_source_function_name", null === Nx || void 0 === Nx ? void 0 : Nx.entry.sourceFunctionName), this.addIfPresent(Ix, "longest_script_source_char_position", void 0 !== (null === Nx || void 0 === Nx ? void 0 : Nx.entry.sourceCharPosition) ? String(Nx.entry.sourceCharPosition) : void 0)), this.pushMeasurement(lx, Ix)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureLCP() {
          var xx;
          ! function(xx) {
            let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            null != (px = Object.assign({}, px)).resourceBufferSize && (TZ = px.resourceBufferSize);
            const gx = Sg(px, oZ),
              Zx = new WeakMap;
            UZ(px) && (gx.u = new Map), gx.m = xx => {
                const gx = xx.element;
                if (gx) {
                  const Px = px.generateTarget?.(gx) ?? Mg(gx);
                  Zx.set(xx, Px)
                } else xx.id && Zx.set(xx, `#${xx.id}`)
              },
              function(xx) {
                let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
                  gx = !1;
                const Zx = UZ(px);
                zZ((() => {
                  let Px, Ux = gZ(),
                    bx = ZZ("LCP");
                  const Fx = Sg(px, oZ),
                    fx = (Zx, Fx, fx, zx, kx) => {
                      bx = ZZ("LCP", -1, Zx, Fx, fx, zx, kx), Px = mg(xx, bx, LZ, px.reportAllChanges), gx = !1, "soft-navigation" === Zx && (Ux = gZ(!0))
                    },
                    zx = xx => {
                      Fx.u && xx.navigationId && bZ(Fx.u, xx), gx || Px(!0), fx("soft-navigation", xx.navigationId, xx.interactionId, xx.name, xx.startTime);
                      const px = xx.getLargestInteractionContentfulPaint?.();
                      px && kx([px])
                    },
                    kx = xx => {
                      px.reportAllChanges || Zx || (xx = xx.slice(-1));
                      for (const px of xx) {
                        if (!px) continue;
                        if ("soft-navigation" === px.entryType) {
                          zx(px);
                          continue
                        }
                        let xx = 0,
                          gx = [],
                          Zx = px.startTime;
                        if ("largest-contentful-paint" === px.entryType) xx = Math.max(px.startTime - jg(), 0), Fx.l(px), gx = [px];
                        else if ("interaction-contentful-paint" === px.entryType) {
                          const Px = px;
                          if (!bx.navigationId) continue;
                          if ("interactionId" in Px && Px.interactionId != bx.navigationInteractionId) continue;
                          Zx = Px.largestContentfulPaint?.renderTime || 0, xx = Math.max(Zx - px.startTime, 0), Px.largestContentfulPaint && (Fx.l(Px.largestContentfulPaint), gx = [Px.largestContentfulPaint])
                        }
                        Zx < Ux.firstHiddenTime && (bx.value = xx, bx.entries = gx, Px())
                      }
                    },
                    sx = ["largest-contentful-paint"];
                  Zx && sx.push("interaction-contentful-paint", "soft-navigation");
                  const ax = PZ(sx, kx);
                  if (ax) {
                    Px = mg(xx, bx, LZ, px.reportAllChanges);
                    const Ux = ["keydown", "click", "visibilitychange"],
                      Fx = xx => {
                        if (xx.isTrusted && !gx) {
                          const xx = bx.id;
                          qZ((() => {
                            if (!gx) {
                              if (!Zx) {
                                ax.disconnect();
                                for (const xx of Ux) removeEventListener(xx, Fx, {
                                  capture: !0
                                })
                              }
                              xx === bx.id && (gx = !0, Px(!0))
                            }
                          }))
                        }
                      };
                    for (const xx of Ux) addEventListener(xx, Fx, {
                      capture: !0
                    });
                    rg((Zx => {
                      fx("back-forward-cache", bx.navigationId, bx.navigationInteractionId, bx.navigationURL, ig()), Px = mg(xx, bx, LZ, px.reportAllChanges), Eg((() => {
                        bx.value = performance.now() - Zx.timeStamp, gx = !0, Px(!0)
                      }))
                    }))
                  }
                }))
              }((px => {
                xx((xx => {
                  let px = {
                    timeToFirstByte: 0,
                    resourceLoadDelay: 0,
                    resourceLoadDuration: 0,
                    elementRenderDelay: xx.value
                  };
                  if (xx.entries.length) {
                    const Px = xx.entries.at(-1),
                      Ux = xx => xx.name === Px.url && (xx.requestStart || xx.startTime) <= Px.startTime,
                      bx = Px.url && (CZ.findLast(Ux) || performance.getEntriesByType("resource").findLast(Ux));
                    let Fx;
                    px.target = Zx.get(Px), px.lcpEntry = Px, Px.url && (px.url = Px.url), bx && (px.lcpResourceEntry = bx);
                    let fx = 0,
                      zx = 0;
                    if ("soft-navigation" !== xx.navigationType ? (Fx = tg(), fx = Fx?.activationStart ?? 0, zx = Fx?.responseStart ?? 0) : (fx = xx.navigationStartTime || 0, Fx = gx.u?.get(xx.navigationId)), Fx) {
                      const gx = Math.max(0, zx - fx),
                        Zx = Math.max(gx, bx ? (bx.requestStart || bx.startTime) - fx : 0),
                        Px = Math.min(xx.value, Math.max(Zx, bx ? bx.responseEnd - fx : 0));
                      px = {
                        ...px,
                        timeToFirstByte: gx,
                        resourceLoadDelay: Zx - gx,
                        resourceLoadDuration: Px - Zx,
                        elementRenderDelay: xx.value - Px,
                        navigationEntry: Fx
                      }
                    }
                  }
                  return Object.assign(xx, {
                    attribution: px
                  })
                })(px))
              }), px)
          }((xx => {
            var px;
            const {
              elementRenderDelay: gx,
              resourceLoadDelay: Zx,
              resourceLoadDuration: Px,
              timeToFirstByte: Ux,
              target: bx,
              url: Fx,
              lcpResourceEntry: fx
            } = xx.attribution, zx = this.buildInitialValues(xx);
            this.addIfPresent(zx, "element_render_delay", gx), this.addIfPresent(zx, "resource_load_delay", Zx), this.addIfPresent(zx, "resource_load_duration", Px), this.addIfPresent(zx, XZ, Ux);
            const kx = this.buildInitialContext(xx);
            this.addIfPresent(kx, "element", bx), (null === (px = this.webVitalConfig) || void 0 === px ? void 0 : px.trackAttributionSources) && (this.addIfPresent(kx, "resource_url", Fx), this.addIfPresent(kx, "resource_delivery_type", null === fx || void 0 === fx ? void 0 : fx.deliveryType), this.addIfPresent(kx, "resource_initiator_type", null === fx || void 0 === fx ? void 0 : fx.initiatorType)), this.pushMeasurement(zx, kx)
          }), {
            reportAllChanges: null === (xx = this.webVitalConfig) || void 0 === xx ? void 0 : xx.reportAllChanges
          })
        }
        measureTTFB() {
          var xx;
          ! function(xx) {
            ! function(xx) {
              let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
              const gx = UZ(px);
              let Zx = ZZ("TTFB"),
                Px = mg(xx, Zx, HZ, px.reportAllChanges);
              BZ((() => {
                const Ux = tg();
                if (Ux) {
                  const bx = Ux.responseStart;
                  Zx.value = Math.max(bx - jg(), 0), Zx.entries = [Ux], Px(!0), rg((() => {
                    Zx = ZZ("TTFB", 0, "back-forward-cache", Zx.navigationId, Zx.navigationInteractionId, Zx.navigationURL, ig()), Px = mg(xx, Zx, HZ, px.reportAllChanges), Px(!0)
                  })), gx && PZ(["soft-navigation"], (gx => {
                    gx.forEach((gx => {
                      gx.navigationId && (Zx = ZZ("TTFB", 0, "soft-navigation", gx.navigationId, gx.interactionId, gx.name, gx.startTime), Zx.entries = [gx], Px = mg(xx, Zx, HZ, px.reportAllChanges), Px(!0))
                    }))
                  }), px)
                }
              }))
            }((px => {
              xx((xx => {
                const px = xx.entries[0];
                let gx = {
                  waitingDuration: 0,
                  cacheDuration: 0,
                  dnsDuration: 0,
                  connectionDuration: 0,
                  requestDuration: 0,
                  navigationEntry: px
                };
                if (xx.entries.length && px instanceof PerformanceNavigationTiming) {
                  const Zx = px.activationStart || 0,
                    Px = Math.max((px.workerStart || px.fetchStart || 0) - Zx, 0),
                    Ux = Math.max(px.domainLookupStart - Zx, 0),
                    bx = Math.max(px.connectStart - Zx, 0),
                    Fx = Math.max(px.connectEnd - Zx, 0);
                  gx = {
                    waitingDuration: Px,
                    cacheDuration: Ux - Px,
                    dnsDuration: bx - Ux,
                    connectionDuration: Fx - bx,
                    requestDuration: xx.value - Fx,
                    navigationEntry: px
                  }
                }
                return Object.assign(xx, {
                  attribution: gx
                })
              })(px))
            }), arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
          }((xx => {
            const {
              dnsDuration: px,
              connectionDuration: gx,
              requestDuration: Zx,
              waitingDuration: Px,
              cacheDuration: Ux
            } = xx.attribution, bx = this.buildInitialValues(xx);
            this.addIfPresent(bx, "dns_duration", px), this.addIfPresent(bx, "connection_duration", gx), this.addIfPresent(bx, "request_duration", Zx), this.addIfPresent(bx, "waiting_duration", Px), this.addIfPresent(bx, "cache_duration", Ux);
            const Fx = this.buildInitialContext(xx);
            this.pushMeasurement(bx, Fx)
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
          var px;
          const gx = null !== (px = xp("com.grafana.faro.lastNavigationId", jx)) && void 0 !== px ? px : Qg;
          return {
            id: xx.id,
            rating: xx.rating,
            navigation_type: xx.navigationType,
            navigation_entry_id: gx
          }
        }
        pushMeasurement(xx, px) {
          this.corePushMeasurement({
            type: "web-vitals",
            values: xx
          }, {
            context: px
          })
        }
        addIfPresent(xx, px, gx) {
          gx && (xx[px] = gx)
        }
        addNumberIfDefined(xx, px, gx) {
          void 0 !== gx && (xx[px] = gx)
        }
      },
      DZ = class extends gg {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-web-vitals", this.version = Zg
        }
        initialize() {
          this.logDebug("Initializing"), new yZ(this.api.pushMeasurement, this.config.webVitalsInstrumentation).initialize()
        }
      };
    const JZ = /^00-[a-f0-9]{32}-[a-f0-9]{16}-[0-9]{1,2}$/;

    function QZ() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
      for (const px of xx)
        if ("traceparent" === px.name) {
          if (!JZ.test(px.description)) continue;
          const [, xx, gx] = px.description.split("-");
          if (null != xx && null != gx) return {
            traceId: xx,
            spanId: gx
          };
          break
        }
    }

    function KZ(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {
        wallNow: Date.now(),
        monoNow: performance.now()
      };
      const {
        wallNow: gx,
        monoNow: Zx
      } = px;
      return Math.min(gx, gx - (Zx - xx))
    }

    function WZ(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      for (const [gx, Zx] of Object.entries(px)) {
        const px = xx[gx];
        return null != px && (Bx(Zx) ? Zx.includes(px) : px === Zx)
      }
      return !0
    }

    function tZ(xx) {
      const {
        connectEnd: px,
        connectStart: gx,
        decodedBodySize: Zx,
        domainLookupEnd: Px,
        domainLookupStart: Ux,
        duration: bx,
        encodedBodySize: Fx,
        fetchStart: fx,
        initiatorType: zx,
        name: kx,
        nextHopProtocol: sx,
        redirectEnd: ax,
        redirectStart: wx,
        renderBlockingStatus: Nx,
        requestStart: lx,
        responseEnd: Ix,
        responseStart: cx,
        responseStatus: vx,
        secureConnectionStart: dx,
        transferSize: Yx,
        workerStart: qx
      } = xx;
      return {
        name: kx,
        httpHost: VZ(kx),
        duration: MZ(bx),
        tcpHandshakeTime: MZ(px - gx),
        dnsLookupTime: MZ(Px - Ux),
        tlsNegotiationTime: MZ(px - dx),
        responseStatus: MZ(vx),
        redirectTime: MZ(ax - wx),
        requestTime: MZ(cx - lx),
        responseTime: MZ(Ix - cx),
        fetchTime: MZ(Ix - fx),
        serviceWorkerTime: MZ(qx > 0 ? fx - qx : 0),
        decodedBodySize: MZ(Zx),
        encodedBodySize: MZ(Fx),
        cacheHitStatus: function() {
          let xx = "fullLoad";
          0 === Yx ? Zx > 0 && (xx = "cache") : null != vx ? 304 === vx && (xx = "conditionalFetch") : Fx > 0 && Yx < Fx && (xx = "conditionalFetch");
          return xx
        }(),
        renderBlockingStatus: MZ(Nx),
        protocol: sx,
        initiatorType: zx,
        visibilityState: document.visibilityState,
        ttfb: MZ(cx - lx),
        transferSize: MZ(Yx)
      }
    }

    function OZ(xx) {
      const {
        activationStart: px,
        domComplete: gx,
        domContentLoadedEventEnd: Zx,
        domContentLoadedEventStart: Px,
        domInteractive: Ux,
        fetchStart: bx,
        loadEventEnd: Fx,
        loadEventStart: fx,
        responseStart: zx,
        type: kx
      } = xx, sx = function() {
        var xx;
        return null != (null === (xx = performance.timing) || void 0 === xx ? void 0 : xx.domLoading) ? performance.timing.domLoading - performance.timeOrigin : null
      }();
      return kp(kp({}, tZ(xx)), {}, {
        pageLoadTime: MZ(gx - bx),
        documentParsingTime: MZ(sx ? Ux - sx : null),
        domProcessingTime: MZ(gx - Ux),
        domContentLoadHandlerTime: MZ(Zx - Px),
        onLoadTime: MZ(Fx - fx),
        ttfb: MZ(Math.max(zx - (null !== px && void 0 !== px ? px : 0), 0)),
        type: kx
      })
    }

    function VZ(xx) {
      try {
        return new URL(xx).host || Qg
      } catch (px) {
        return Qg
      }
    }

    function MZ(xx) {
      return null == xx ? Qg : "number" === typeof xx ? Math.round(xx > 0 ? xx : 0).toString() : xx.toString()
    }
    const GZ = {
      initiatorType: ["xmlhttprequest", "fetch"]
    };

    function SZ(xx, px, gx, Zx, Px, Ux, bx) {
      try {
        var Fx = xx[Ux](bx),
          fx = Fx.value
      } catch (xx) {
        return void gx(xx)
      }
      Fx.done ? px(fx) : Promise.resolve(fx).then(Zx, Px)
    }

    function uZ(xx) {
      return function() {
        var px = this,
          gx = arguments;
        return new Promise((function(Zx, Px) {
          var Ux = xx.apply(px, gx);

          function bx(xx) {
            SZ(Ux, Zx, Px, bx, Fx, "next", xx)
          }

          function Fx(xx) {
            SZ(Ux, Zx, Px, bx, Fx, "throw", xx)
          }
          bx(void 0)
        }))
      }
    }
    const iZ = new dg;
    var rZ = class extends gg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-performance", this.version = Zg
      }
      initialize() {
        var xx = this;
        if (!("PerformanceObserver" in window)) return void this.logDebug("performance observer not supported. Disable performance instrumentation.");
        let px = !1;
        const gx = () => {
          ! function(xx) {
            if ("complete" === document.readyState) xx();
            else {
              const px = () => {
                "complete" === document.readyState && (xx(), document.removeEventListener("readystatechange", px))
              };
              document.addEventListener("readystatechange", px)
            }
          }(uZ((function*() {
            if (px) return;
            const gx = xx.api.pushEvent,
              {
                faroNavigationId: Zx
              } = yield function(xx) {
                let px;
                const gx = new Promise((xx => {
                  px = xx
                }));
                return new PerformanceObserver((gx => {
                  var Zx;
                  const [Px] = gx.getEntries();
                  if (null == Px || mx(Px.name)) return;
                  const Ux = Px.toJSON();
                  let bx = QZ(null === Ux || void 0 === Ux ? void 0 : Ux.serverTiming);
                  const Fx = null !== (Zx = xp("com.grafana.faro.lastNavigationId", jx)) && void 0 !== Zx ? Zx : Qg,
                    fx = kp(kp({}, OZ(Ux)), {}, {
                      faroNavigationId: cp(),
                      faroPreviousNavigationId: Fx
                    });
                  pp("com.grafana.faro.lastNavigationId", fx.faroNavigationId, jx), xx("faro.performance.navigation", fx, void 0, {
                    spanContext: bx,
                    timestampOverwriteMs: KZ(Ux.startTime)
                  }), px(fx)
                })).observe({
                  type: "navigation",
                  buffered: !0
                }), gx
              }(gx);
            px || null == Zx || function(xx, px, gx, Zx) {
              const Px = Zx.trackResources;
              new PerformanceObserver((Zx => {
                const Ux = Zx.getEntries(),
                  bx = {
                    wallNow: Date.now(),
                    monoNow: performance.now()
                  };
                for (const Fx of Ux) {
                  if (mx(Fx.name)) continue;
                  null === gx || void 0 === gx || gx.notify({
                    type: "resource"
                  });
                  const Zx = Fx.toJSON();
                  let Ux = QZ(null === Zx || void 0 === Zx ? void 0 : Zx.serverTiming);
                  (null == Px && WZ(Zx, GZ) || Px) && px("faro.performance.resource", kp(kp({}, tZ(Zx)), {}, {
                    faroNavigationId: xx,
                    faroResourceId: cp()
                  }), void 0, {
                    spanContext: Ux,
                    timestampOverwriteMs: KZ(Zx.startTime, bx)
                  })
                }
              })).observe({
                type: "resource",
                buffered: !0
              })
            }(Zx, gx, iZ, xx.config)
          })))
        };
        this.cancelInitialization = () => {
          px = !0, document.removeEventListener("prerenderingchange", gx)
        }, document.prerendering ? document.addEventListener("prerenderingchange", gx, {
          once: !0
        }) : gx()
      }
      destroy() {
        var xx;
        null === (xx = this.cancelInitialization) || void 0 === xx || xx.call(this), this.cancelInitialization = void 0
      }
    };
    const mZ = "data-faro-user-action-name",
      EZ = mZ.replace(/-name$/, "-timeout"),
      jZ = 1e3;

    function RZ(xx) {
      return `data-${(xx.startsWith("data-")?xx.slice(5):xx).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`
    }

    function AZ(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 100,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gp;
      if (void 0 === xx) return px;
      let Zx = NaN;
      try {
        Zx = "string" === typeof xx && "" === xx.trim() ? NaN : Number(xx)
      } catch (Px) {}
      return !Number.isFinite(Zx) || Zx <= 0 ? (gx(`initialActivityTimeout must be a finite number greater than zero; using ${px} ms`), px) : Zx > 1e3 ? (gx(`initialActivityTimeout cannot exceed ${jZ} ms; clamping to the maximum`), jZ) : Zx
    }

    function xP(xx, px, gx) {
      return void 0 !== xx && window.clearTimeout(xx), window.setTimeout((() => {
        px()
      }), gx)
    }

    function pP(xx) {
      return xx.type === vg
    }
    let gP, ZP;

    function PP() {
      return gP || (gP = new dg), ZP || (ZP = new MutationObserver(((xx, px) => {
        gP.notify({
          type: "dom-mutation"
        })
      })), ZP.observe(document, {
        attributes: !0,
        childList: !0,
        subtree: !0,
        characterData: !0
      })), gP
    }
    const UP = "fetch",
      bP = "xhr";
    let FP, fP, zP, kP, sP = !1;

    function aP() {
      if (FP) return FP;

      function xx(xx) {
        FP.notify({
          type: cg,
          request: xx
        })
      }

      function px(xx) {
        FP.notify({
          type: vg,
          request: xx
        })
      }
      return FP = new dg, sP || (! function(xx) {
        let {
          onRequestEnd: px,
          onRequestStart: gx
        } = xx;
        zP || (zP = window.fetch);
        window.fetch = function() {
          var xx, Zx;
          const Px = null !== (xx = Ex(arguments[0])) && void 0 !== xx ? xx : "",
            Ux = mx(Px),
            bx = (null !== (Zx = arguments[1]) && void 0 !== Zx ? Zx : {}).method,
            Fx = cp();
          return Ux || gx({
            url: Px,
            method: bx,
            requestId: Fx,
            apiType: UP
          }), zP.apply(this, arguments).then((xx => (Ux || px({
            url: Px,
            method: bx,
            requestId: Fx,
            apiType: UP
          }), xx))).catch((xx => {
            throw Ux || px({
              url: Px,
              method: bx,
              requestId: Fx,
              apiType: UP
            }), xx
          }))
        }
      }({
        onRequestStart: xx,
        onRequestEnd: px
      }), function(xx) {
        let {
          onRequestStart: px,
          onRequestEnd: gx
        } = xx;
        fP || (fP = XMLHttpRequest.prototype.open);
        XMLHttpRequest.prototype.open = function() {
          const xx = arguments[1],
            Zx = mx(xx),
            Px = arguments[0],
            Ux = cp();
          this.addEventListener("loadstart", (function() {
            Zx || px({
              url: xx,
              method: Px,
              requestId: Ux,
              apiType: bP
            })
          })), this.addEventListener("load", (function() {
            Zx || gx({
              url: xx,
              method: Px,
              requestId: Ux,
              apiType: bP
            })
          })), this.addEventListener("error", (function() {
            Zx || gx({
              url: xx,
              method: Px,
              requestId: Ux,
              apiType: bP
            })
          })), this.addEventListener("abort", (function() {
            Zx || gx({
              url: xx,
              method: Px,
              requestId: Ux,
              apiType: bP
            })
          })), fP.apply(this, arguments)
        }
      }({
        onRequestStart: xx,
        onRequestEnd: px
      }), sP = !0), FP
    }
    let wP, NP = !1;
    let lP = function(xx) {
      return xx[xx.Started = 0] = "Started", xx[xx.Halted = 1] = "Halted", xx[xx.Cancelled = 2] = "Cancelled", xx[xx.Ended = 3] = "Ended", xx
    }({});
    var IP = class {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100;
        this.userAction = xx, this.logDebug = px, this.initialActivityTimeout = gx, this.http = aP(), this.dom = PP(), this.perf = (kP || (kP = new dg), NP || (wP = iZ.subscribe((xx => {
          "resource" === xx.type && kP.notify({
            type: "resource-entry"
          })
        })), NP = !0), kP), this.isValid = !1, this.runningRequests = new Map
      }
      attach() {
        this.allMonitorsSub = (new dg).merge(this.http, this.dom, this.perf).takeWhile((() => [lP.Started, lP.Halted].includes(this.userAction.getState()))).filter((xx => !!(this.userAction.getState() !== lP.Halted || pP(xx) && this.runningRequests.has(xx.request.requestId)))).subscribe((xx => {
          (function(xx) {
            return xx.type === cg
          })(xx) && this.runningRequests.set(xx.request.requestId, xx.request), pP(xx) && this.runningRequests.delete(xx.request.requestId), pP(xx) ? this.userAction.getState() === lP.Halted && 0 === this.runningRequests.size && this.endAction() : (this.isValid || (this.isValid = !0, this.clearTimer(this.startupTid)), this.scheduleFollowUp())
        })), this.stateSub = this.userAction.filter((xx => [lP.Ended, lP.Cancelled].includes(xx))).first().subscribe((() => this.cleanup())), this.startupTid = xP(this.startupTid, (() => {
          this.logDebug("User action not sent; no DOM, resource, or HTTP activity:", this.userAction.name), this.cancelAction()
        }), this.initialActivityTimeout)
      }
      scheduleFollowUp() {
        this.clearTimer(this.followUpTid), this.followUpTid = window.setTimeout((() => {
          this.userAction.getState() === lP.Started && this.runningRequests.size > 0 ? this.haltAction() : this.isValid ? this.endAction() : this.cancelAction()
        }), 100)
      }
      haltAction() {
        this.userAction.getState() === lP.Started && (this.userAction.halt(), this.startHaltTimeout())
      }
      startHaltTimeout() {
        this.clearTimer(this.haltTid), this.haltTid = xP(this.haltTid, (() => {
          this.userAction.getState() === lP.Halted && this.endAction()
        }), 1e4)
      }
      endAction() {
        this.userAction.end(), this.cleanup()
      }
      cancelAction() {
        this.userAction.cancel(), this.cleanup()
      }
      cleanup() {
        var xx, px;
        this.clearTimer(this.startupTid), this.clearTimer(this.followUpTid), this.clearTimer(this.haltTid), null === (xx = this.allMonitorsSub) || void 0 === xx || xx.unsubscribe(), null === (px = this.stateSub) || void 0 === px || px.unsubscribe(), this.allMonitorsSub = void 0, this.stateSub = void 0, this.runningRequests.clear()
      }
      clearTimer(xx) {
        void 0 !== xx && window.clearTimeout(xx)
      }
    };

    function cP(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gp;
      var gx;
      const {
        api: Zx,
        config: Px,
        internalLogger: Ux
      } = xx, bx = AZ(null === (gx = Px.userActionsInstrumentation) || void 0 === gx ? void 0 : gx.initialActivityTimeout, 100, px);
      return {
        processUserEvent: function(xx) {
          var px, gx;
          const Ux = null !== (px = null === (gx = Px.userActionsInstrumentation) || void 0 === gx ? void 0 : gx.dataAttributeName) && void 0 !== px ? px : mZ,
            bx = xx.target;
          if (!(bx instanceof Element)) return;
          const Fx = function(xx, px) {
              let gx = xx;
              for (; gx;) {
                if (gx.hasAttribute(px)) return gx;
                gx = gx.parentElement
              }
              return null
            }(bx, RZ(Ux)),
            fx = function(xx, px) {
              if (!xx) return;
              const gx = function(xx) {
                  return RZ(xx).slice(5).replace(/-(.)/g, ((xx, px) => px.toUpperCase()))
                }(px),
                Zx = xx.dataset;
              for (const Px in Zx)
                if (Px === gx) return Zx[Px]
            }(Fx, Ux);
          if (!Fx || !fx) return;
          const zx = function(xx, px) {
            const gx = xx.getAttribute(function(xx) {
              const px = RZ(xx);
              return px.endsWith("-name") ? `${px.slice(0,-5)}-timeout` : `${px}-timeout`
            }(px));
            return null === gx ? void 0 : Number(gx)
          }(Fx, Ux);
          Zx.startUserAction(fx, {}, {
            triggerName: xx.type,
            initialActivityTimeout: zx
          })
        },
        processUserActionStarted: function(xx, gx) {
          const Zx = xx,
            Px = AZ(gx, bx, px);
          new IP(Zx, Ux.debug, Px).attach()
        }
      }
    }
    const vP = "user_action_start",
      dP = {
        Normal: "normal",
        Critical: "critical"
      };
    var YP = class {
        constructor() {
          this.buffer = []
        }
        addItem(xx) {
          this.buffer.push(xx)
        }
        flushBuffer(xx) {
          if (Hx(xx))
            for (const px of this.buffer) xx(px);
          this.buffer.length = 0
        }
        size() {
          return this.buffer.length
        }
      },
      qP = class extends dg {
        constructor(xx) {
          let {
            name: px,
            parentId: gx,
            trigger: Zx,
            transports: Px,
            attributes: Ux,
            trackUserActionsExcludeItem: bx,
            importance: Fx = dP.Normal,
            pushEvent: fx
          } = xx;
          super(), this.name = px, this.attributes = Ux, this.id = cp(), this.trigger = Zx, this.parentId = null !== gx && void 0 !== gx ? gx : this.id, this.trackUserActionsExcludeItem = bx, this.importance = Fx, this._pushEvent = fx, this._itemBuffer = new YP, this._transports = Px, this._state = 0, this._start()
        }
        addItem(xx) {
          return 0 === this._state && (this._itemBuffer.addItem(xx), !0)
        }
        _start() {
          this._state = 0, 0 === this._state && (this.startTime = ap(), this._startTimeMono = wp())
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
          const xx = ap(),
            px = wp() - this._startTimeMono;
          this._state = 3, this._itemBuffer.flushBuffer((xx => {
            if (function(xx, px) {
                return (null === px || void 0 === px ? void 0 : px(xx)) || "measurement" === xx.type && "web-vitals" === xx.payload.type
              }(xx, this.trackUserActionsExcludeItem)) return void this._transports.execute(xx);
            const px = Ap(Ap({}, xx), {}, {
              payload: Ap(Ap({}, xx.payload), {}, {
                action: {
                  parentId: this.id,
                  name: this.name
                }
              })
            });
            this._transports.execute(px)
          })), this._state = 3, this.notify(this._state), this._pushEvent("faro.user.action", Ap({
            userActionName: this.name,
            userActionStartTime: this.startTime.toString(),
            userActionEndTime: xx.toString(),
            userActionDuration: px.toString(),
            userActionTrigger: this.trigger,
            userActionImportance: this.importance
          }, Qp(this.attributes)), void 0, {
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
    const hP = new dg;

    function nP(xx, px) {
      return !!xx && (0 === (null === xx || void 0 === xx ? void 0 : xx.getState()) && (xx.addItem(px), !0))
    }
    var oP = class extends gg {
        constructor() {
          super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-user-action", this.version = Zg
        }
        initialize() {
          const {
            processUserEvent: xx,
            processUserActionStarted: px
          } = cP(lx, (xx => this.logWarn(xx)));
          this._processUserEvent = xx, this._processKeydown = px => {
            [" ", "Enter"].includes(px.key) && xx(px)
          }, window.addEventListener("pointerdown", this._processUserEvent), window.addEventListener("keydown", this._processKeydown), this._userActionSub = hP.subscribe((xx => {
            let {
              type: gx,
              userAction: Zx,
              initialActivityTimeout: Px
            } = xx;
            "user_action_start" === gx && px(Zx, Px)
          }))
        }
        destroy() {
          var xx;
          this._processUserEvent && window.removeEventListener("pointerdown", this._processUserEvent), this._processKeydown && window.removeEventListener("keydown", this._processKeydown), null === (xx = this._userActionSub) || void 0 === xx || xx.unsubscribe()
        }
      },
      LP = class extends gg {
        constructor() {
          super(), this.name = "@grafana/faro-web-sdk:instrumentation-csp", this.version = Zg, this.boundSecuritypolicyviolationHandler = this.securitypolicyviolationHandler.bind(this)
        }
        initialize() {
          document.addEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        destroy() {
          document.removeEventListener("securitypolicyviolation", this.boundSecuritypolicyviolationHandler)
        }
        securitypolicyviolationHandler(xx) {
          const px = {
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
          this.api.pushEvent("securitypolicyviolation", Qp(px))
        }
      };
    var TP = class extends dg {
      constructor(xx, px) {
        var gx, Zx, Px, Ux;
        super(), this._tracking = !1, this.eventsObservable = xx, this._options = {
          inactivityMs: null !== (gx = null === px || void 0 === px ? void 0 : px.inactivityMs) && void 0 !== gx ? gx : 100,
          drainTimeoutMs: null !== (Zx = null === px || void 0 === px ? void 0 : px.drainTimeoutMs) && void 0 !== Zx ? Zx : 1e4,
          isOperationStart: null !== (Px = null === px || void 0 === px ? void 0 : px.isOperationStart) && void 0 !== Px ? Px : () => {},
          isOperationEnd: null !== (Ux = null === px || void 0 === px ? void 0 : px.isOperationEnd) && void 0 !== Ux ? Ux : () => {}
        }, this._initialize()
      }
      _initialize() {
        this.eventsObservable.filter((() => this._tracking)).subscribe((xx => {
          var px;
          this._lastEventTime = wp(), null === (px = this._currentEvents) || void 0 === px || px.push(xx);
          const gx = this._options.isOperationStart(xx);
          var Zx;
          gx && (null === (Zx = this._activeOperations) || void 0 === Zx || Zx.set(gx, !0));
          const Px = this._options.isOperationEnd(xx);
          var Ux;
          Px && (null === (Ux = this._activeOperations) || void 0 === Ux || Ux.delete(Px));
          this._scheduleInactivityCheck()
        }))
      }
      startTracking() {
        this._tracking || (this._tracking = !0, this._startTime = wp(), this._lastEventTime = this._startTime, this.notify({
          message: "tracking-started"
        }), this._currentEvents = [], this._activeOperations = new Map, this._scheduleInactivityCheck())
      }
      stopTracking() {
        let xx;
        this._tracking = !1, this._clearTimer(this._inactivityTid), this._clearTimer(this._drainTid), xx = this.hasActiveOperations() ? wp() - this._startTime : this._lastEventTime ? this._lastEventTime - this._startTime : 0, this.notify({
          message: "tracking-ended",
          events: this._currentEvents,
          duration: xx
        })
      }
      _scheduleInactivityCheck() {
        this._inactivityTid = CP(this._inactivityTid, (() => {
          this.hasActiveOperations() ? this._startDrainTimeout() : this.stopTracking()
        }), this._options.inactivityMs)
      }
      _startDrainTimeout() {
        this._drainTid = CP(this._drainTid, (() => {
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

    function CP(xx, px, gx) {
      return xx && clearTimeout(xx), xx = setTimeout((() => {
        px()
      }), gx)
    }
    let HP;
    const BP = new Set,
      eP = new Map;
    let XP, yP, DP, JP, QP, KP, WP, tP, OP = !1;
    var VP = class extends gg {
      constructor() {
        super(...arguments), this.name = "@grafana/faro-web-sdk:instrumentation-navigation", this.version = Zg
      }
      initialize() {
        const xx = aP(),
          px = PP(),
          gx = function() {
            function xx(xx, px) {
              const gx = null !== px && void 0 !== px ? px : location.href;
              gx !== yP && (XP.notify({
                type: "url-change",
                from: yP,
                to: gx,
                trigger: xx
              }), yP = gx)
            }
            if (XP || (XP = new dg, yP = location.href), !OP)
              if ("navigation" in window && "NavigateEvent" in window) {
                WP = px => {
                  try {
                    const gx = null === px || void 0 === px ? void 0 : px.destination;
                    (null === gx || void 0 === gx ? void 0 : gx.sameDocument) && "string" === typeof gx.url && xx("navigate", gx.url)
                  } catch (gx) {}
                }, window.navigation.addEventListener("navigate", WP);
                const px = window.NavigateEvent;
                px && px.prototype && "function" === typeof px.prototype.intercept && (tP || (tP = px.prototype.intercept), px.prototype.intercept = function(px) {
                  try {
                    const px = !!(null === this || void 0 === this ? void 0 : this.canIntercept),
                      gx = null === this || void 0 === this ? void 0 : this.destination;
                    px && gx && !1 === gx.sameDocument && "string" === typeof gx.url && xx("navigate-intercept", gx.url)
                  } catch (gx) {}
                  return tP.call(this, px)
                }), OP = !0
              } else DP || (DP = window.history.pushState), window.history.pushState = function() {
                for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
                const Px = DP.apply(window.history, gx);
                return xx("pushState"), Px
              }, JP || (JP = window.history.replaceState), window.history.replaceState = function() {
                for (var px = arguments.length, gx = new Array(px), Zx = 0; Zx < px; Zx++) gx[Zx] = arguments[Zx];
                const Px = JP.apply(window.history, gx);
                return xx("replaceState"), Px
              }, QP = () => xx("popstate"), KP = () => xx("hashchange"), window.addEventListener("popstate", QP), window.addEventListener("hashchange", KP), OP = !0;
            return XP
          }(),
          Zx = (Px = ["pointerdown", "keydown"], HP || (HP = new dg), Px.forEach((xx => {
            if (!BP.has(xx)) {
              const px = () => {
                HP.notify({
                  type: "interaction",
                  name: xx
                })
              };
              window.addEventListener(xx, px), BP.add(xx), eP.set(xx, px)
            }
          })), HP);
        var Px;
        const Ux = new TP((new dg).merge(xx, px, gx), {
          inactivityMs: 100,
          drainTimeoutMs: 1e4,
          isOperationStart: xx => function(xx) {
            return xx.type === cg
          }(xx) ? xx.request.requestId : void 0,
          isOperationEnd: xx => function(xx) {
            return xx.type === vg
          }(xx) ? xx.request.requestId : void 0
        });
        Ux.filter((xx => "tracking-ended" === xx.message)).subscribe((xx => {
          var px, gx;
          if ((null === (px = xx.events) || void 0 === px ? void 0 : px.some((xx => "url-change" === xx.type))) && (null === (gx = xx.events) || void 0 === gx ? void 0 : gx.some((xx => "dom-mutation" === xx.type)))) {
            var Zx;
            const px = null === (Zx = xx.events) || void 0 === Zx ? void 0 : Zx.find((xx => "url-change" === xx.type));
            lx.api.pushEvent("faro.navigation", {
              fromUrl: null === px || void 0 === px ? void 0 : px.from,
              toUrl: null === px || void 0 === px ? void 0 : px.to,
              sameDocument: String(!0),
              duration: xx.duration
            })
          }
        })), Zx.subscribe((() => {
          Ux.startTracking()
        }))
      }
    };

    function MP() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      const px = [new oP, new Jg, new DZ, new Pg, new Kg, new VP];
      return !1 !== xx.enablePerformanceInstrumentation && px.unshift(new rZ), !1 !== xx.enableContentSecurityPolicyInstrumentation && px.push(new LP), !1 !== xx.captureConsole && px.push(new yg), px
    }
    var GP = gx(8756);
    let SP, uP;

    function iP() {
      const xx = "undefined" !== typeof navigator ? navigator.userAgent : "";
      return SP === xx && uP || (uP = new GP.UAParser(xx).getResult(), SP = xx), uP
    }
    const rP = () => {
        const {
          browser: xx,
          os: px,
          ua: gx
        } = iP(), {
          name: Zx,
          version: Px
        } = xx, {
          name: Ux,
          version: bx
        } = px, Fx = navigator.language, fx = gx.includes("Mobi"), zx = function() {
          if (!Zx || !Px) return;
          if ("userAgentData" in navigator && navigator.userAgentData) return navigator.userAgentData.brands
        }();
        return {
          browser: {
            name: null !== Zx && void 0 !== Zx ? Zx : Qg,
            version: null !== Px && void 0 !== Px ? Px : Qg,
            os: `${null!==Ux&&void 0!==Ux?Ux:Qg} ${null!==bx&&void 0!==bx?bx:Qg}`,
            userAgent: null !== gx && void 0 !== gx ? gx : Qg,
            language: null !== Fx && void 0 !== Fx ? Fx : Qg,
            mobile: fx,
            brands: null !== zx && void 0 !== zx ? zx : Qg,
            viewportWidth: `${window.innerWidth}`,
            viewportHeight: `${window.innerHeight}`
          }
        }
      },
      mP = () => {
        const {
          name: xx,
          version: px
        } = iP().os;
        if (!xx && !px) return {};
        const gx = {};
        return xx && (gx.name = xx), px && (gx.version = px), {
          os: gx
        }
      };

    function EP(xx) {
      var px, gx, Zx;
      return {
        id: null !== (px = null === (gx = lx.config) || void 0 === gx || null === (gx = gx.sessionTracking) || void 0 === gx || null === (Zx = gx.generateSessionId) || void 0 === Zx ? void 0 : Zx.call(gx)) && void 0 !== px ? px : cp(),
        attributes: xx
      }
    }
    const jP = () => ({
      sdk: {
        name: "faro-web",
        version: Zg
      }
    });
    var RP = class extends pg {
      isBatched() {
        return !1
      }
      getIgnoreUrls() {
        return []
      }
    };
    let AP = function(xx) {
      return xx.EXCEPTION = "exception", xx.LOG = "log", xx.MEASUREMENT = "measurement", xx.TRACE = "trace", xx.EVENT = "event", xx
    }({});
    const xU = {
      exception: "exceptions",
      log: "logs",
      measurement: "measurements",
      trace: "traces",
      event: "events"
    };

    function pU(xx, px) {
      var gx, Zx;
      if (void 0 === px) return xx;
      if (void 0 === xx) return {
        resourceSpans: px
      };
      const Px = null === (gx = xx.resourceSpans) || void 0 === gx ? void 0 : gx[0];
      if (void 0 === Px) return xx;
      const Ux = (null === Px || void 0 === Px ? void 0 : Px.scopeSpans) || [],
        bx = (null === px || void 0 === px || null === (Zx = px[0]) || void 0 === Zx ? void 0 : Zx.scopeSpans) || [];
      return Ap(Ap({}, xx), {}, {
        resourceSpans: [Ap(Ap({}, Px), {}, {
          scopeSpans: [...Ux, ...bx]
        })]
      })
    }

    function gU(xx) {
      let px = {
        meta: {}
      };
      return void 0 !== xx[0] && (px.meta = xx[0].meta), xx.forEach((xx => {
        switch (xx.type) {
          case "log":
          case "event":
          case "exception":
          case "measurement": {
            const gx = xU[xx.type],
              Zx = px[gx];
            px = Ap(Ap({}, px), {}, {
              [gx]: void 0 === Zx ? [xx.payload] : [...Zx, xx.payload]
            });
            break
          }
          case "trace":
            px = Ap(Ap({}, px), {}, {
              traces: pU(px.traces, xx.payload.resourceSpans)
            })
        }
      })), px
    }
    var ZU = class extends RP {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        super(), this.options = xx, this.name = "@grafana/faro-web-sdk:transport-console", this.version = Zg
      }
      send(xx) {
        var px;
        return this.unpatchedConsole[null !== (px = this.options.level) && void 0 !== px ? px : Yg.DEBUG]("New event", gU([xx]))
      }
    };
    const PU = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun), ([0-9]{2}) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) ([0-9]{4}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      UU = /^(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday), ([0-9]{2})-(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)-([0-9]{2}) ([0-9]{2}):([0-9]{2}):([0-9]{2}) GMT$/,
      bU = /^(Mon|Tue|Wed|Thu|Fri|Sat|Sun) (Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec) (?:(?:([0-9]{2}))|(?: ([0-9]))) ([0-9]{2}):([0-9]{2}):([0-9]{2}) ([0-9]{4})$/,
      FU = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      fU = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      zU = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function kU(xx) {
      let {
        weekday: px,
        day: gx,
        month: Zx,
        year: Px,
        hour: Ux,
        minute: bx,
        second: Fx
      } = xx;
      if (Px < 1900 || gx < 1 || Ux > 23 || bx > 59 || Fx > 60) return;
      const fx = 60 === Fx,
        zx = new Date(0);
      return zx.setUTCFullYear(Px, Zx, gx), zx.setUTCHours(Ux, bx, fx ? 59 : Fx, 0), zx.getUTCDay() === px && zx.getUTCDate() === gx && zx.getUTCMonth() === Zx && zx.getUTCFullYear() === Px && zx.getUTCHours() === Ux && zx.getUTCMinutes() === bx && zx.getUTCSeconds() === (fx ? 59 : Fx) ? zx.getTime() + (fx ? 1e3 : 0) : void 0
    }
    var sU = class {
      constructor(xx) {
        this.options = xx, this.admitted = 0, this.inProgress = 0, this.sequence = 0, this.nextSendAt = 0, this.attemptQueue = [], this.waiting = [], this.unloading = !1
      }
      reserve() {
        var xx = this;
        if (this.admitted >= this.options.bufferSize) return;
        this.admitted++;
        const px = this.sequence++;
        let gx = !1;
        return {
          deliver: function() {
            var gx = uZ((function*(gx) {
              const Zx = xx.options.getNow();
              let Px, Ux = 0;
              for (;;) {
                var bx, Fx, fx;
                const zx = xx.options.retry.maxAttempts - Ux,
                  kx = yield xx.runAttempt((() => gx(zx, xx.unloading)), Ux > 0);
                if (Ux += kx.attemptsMade, "success" === kx.kind) return {
                  kind: "success",
                  attempts: Ux,
                  elapsedTimeMs: xx.options.getNow() - Zx
                };
                if (Px = kx.failure, "terminal" === kx.kind || xx.unloading) return {
                  kind: "terminal",
                  attempts: Ux,
                  elapsedTimeMs: xx.options.getNow() - Zx,
                  failure: Px
                };
                if (Ux >= xx.options.retry.maxAttempts) return {
                  kind: "terminal",
                  attempts: Ux,
                  elapsedTimeMs: xx.options.getNow() - Zx,
                  failure: Px,
                  reason: "retries-exhausted"
                };
                if (null != kx.retryAfterMs && kx.retryAfterMs > xx.options.retry.maxBackoffMs) return {
                  kind: "terminal",
                  attempts: Ux,
                  elapsedTimeMs: xx.options.getNow() - Zx,
                  failure: Px,
                  reason: "retry-after-too-long"
                };
                const sx = Math.min(null !== (bx = kx.retryAfterMs) && void 0 !== bx ? bx : xx.options.retry.initialBackoffMs * Math.pow(xx.options.retry.backoffMultiplier, Ux - 1), xx.options.retry.maxBackoffMs);
                if (null === (Fx = (fx = xx.options).onRetry) || void 0 === Fx || Fx.call(fx, sx, Ux + 1), yield xx.waitForTurn(px, sx)) {
                  const px = xx.options.retry.maxAttempts - Ux,
                    Px = yield xx.runAttempt((() => gx(px, !0)));
                  return Ux += Px.attemptsMade, {
                    kind: "success" === Px.kind ? "success" : "terminal",
                    attempts: Ux,
                    elapsedTimeMs: xx.options.getNow() - Zx,
                    failure: "success" === Px.kind ? void 0 : Px.failure
                  }
                }
              }
            }));
            return function(xx) {
              return gx.apply(this, arguments)
            }
          }(),
          release: () => {
            gx || (gx = !0, this.admitted--)
          }
        }
      }
      flush() {
        this.unloading = !0, this.nextSendAt = 0;
        const xx = this.waiting.splice(0);
        null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0);
        for (const px of xx) px.resolve(!0);
        this.runNextAttempt()
      }
      resume() {
        this.unloading = !1
      }
      runAttempt(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return new Promise(((gx, Zx) => {
          this.attemptQueue.push({
            run: () => {
              this.inProgress++;
              const px = () => {
                this.inProgress--, this.runNextAttempt()
              };
              xx().then((xx => {
                px(), gx(xx)
              }), (xx => {
                px(), Zx(xx)
              }))
            },
            isRedelivery: px
          }), this.runNextAttempt()
        }))
      }
      runNextAttempt() {
        for (null != this.redeliveryTimer && (clearTimeout(this.redeliveryTimer), this.redeliveryTimer = void 0); this.inProgress < this.options.concurrency && this.attemptQueue.length > 0;) {
          const xx = this.options.getNow(),
            px = this.attemptQueue.findIndex((px => {
              let {
                isRedelivery: gx
              } = px;
              return this.unloading || !gx || xx >= this.nextSendAt
            }));
          if (px < 0) return void(this.redeliveryTimer = setTimeout((() => {
            this.redeliveryTimer = void 0, this.runNextAttempt()
          }), Math.max(0, this.nextSendAt - xx)));
          const [gx] = this.attemptQueue.splice(px, 1);
          gx.isRedelivery && !this.unloading && (this.nextSendAt = xx + 1), gx.run()
        }
      }
      waitForTurn(xx, px) {
        const gx = Math.min(px * (1 + .2 * this.options.getRandom()), this.options.retry.maxBackoffMs);
        return new Promise((px => {
          this.waiting.push({
            sequence: xx,
            readyAt: this.options.getNow() + gx,
            resolve: px
          }), this.waiting.sort(((xx, px) => xx.readyAt === px.readyAt ? xx.sequence - px.sequence : xx.readyAt - px.readyAt)), null != this.waitingTimer && (clearTimeout(this.waitingTimer), this.waitingTimer = void 0), this.scheduleNext()
        }))
      }
      scheduleNext() {
        if (null != this.waitingTimer || 0 === this.waiting.length) return;
        const xx = this.waiting[0],
          px = xx.readyAt;
        this.waitingTimer = setTimeout((() => {
          this.waitingTimer = void 0;
          const px = this.waiting.indexOf(xx);
          px >= 0 && this.waiting.splice(px, 1), xx.resolve(!1), this.scheduleNext()
        }), Math.max(0, px - this.options.getNow()))
      }
    };

    function aU(xx, px) {
      if (null == xx) return {};
      var gx, Zx, Px = function(xx, px) {
        if (null == xx) return {};
        var gx = {};
        for (var Zx in xx)
          if ({}.hasOwnProperty.call(xx, Zx)) {
            if (px.includes(Zx)) continue;
            gx[Zx] = xx[Zx]
          } return gx
      }(xx, px);
      if (Object.getOwnPropertySymbols) {
        var Ux = Object.getOwnPropertySymbols(xx);
        for (Zx = 0; Zx < Ux.length; Zx++) gx = Ux[Zx], px.includes(gx) || {}.propertyIsEnumerable.call(xx, gx) && (Px[gx] = xx[gx])
      }
      return Px
    }

    function wU(xx) {
      const {
        size: px,
        concurrency: gx
      } = xx, Zx = [];
      let Px = 0;
      const Ux = () => {
        if (Px < gx && Zx.length) {
          const {
            producer: xx,
            resolve: px,
            reject: gx
          } = Zx.shift();
          Px++, xx().then((xx => {
            Px--, Ux(), px(xx)
          }), (xx => {
            Px--, Ux(), gx(xx)
          }))
        }
      };
      return {
        add: xx => {
          if (Zx.length + Px >= px) throw new Error("Task buffer full");
          return new Promise(((px, gx) => {
            Zx.push({
              producer: xx,
              resolve: px,
              reject: gx
            }), Ux()
          }))
        }
      }
    }
    const NU = ["headers"],
      lU = ["keepalive", "signal"],
      IU = new Set([408, 425, 429, 500, 502, 503, 504]),
      cU = new Set([429, 503]);
    let vU = 0,
      dU = 0;
    var YU = class extends Error {};
    var qU = class extends RP {
      constructor(xx) {
        var px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix, cx;
        super(), this.options = xx, this.name = "@grafana/faro-web-sdk:transport-fetch", this.version = Zg, this.pendingCustomSends = 0, this.getNow = null !== (px = xx.getNow) && void 0 !== px ? px : Date.now, this.requestTimeoutMs = null !== (gx = xx.requestTimeoutMs) && void 0 !== gx ? gx : 1e4, this.compressionEnabled = null !== (Zx = xx.requestCompression) && void 0 !== Zx && Zx && "undefined" !== typeof CompressionStream, xx.requestCompression && !this.compressionEnabled && this.logWarn("requestCompression is enabled but CompressionStream is not available. Falling back to uncompressed."), this.requestTimeoutMs > 0 && "undefined" === typeof AbortController && this.logWarn("AbortController is unavailable. Requests will be sent without the configured timeout."), this.deliveryQueue = new sU({
          bufferSize: null !== (Px = xx.bufferSize) && void 0 !== Px ? Px : 30,
          concurrency: null !== (Ux = xx.concurrency) && void 0 !== Ux ? Ux : 5,
          retry: {
            maxAttempts: null !== (bx = null === (Fx = xx.retry) || void 0 === Fx ? void 0 : Fx.maxAttempts) && void 0 !== bx ? bx : 3,
            initialBackoffMs: null !== (fx = null !== (zx = null === (kx = xx.retry) || void 0 === kx ? void 0 : kx.initialBackoffMs) && void 0 !== zx ? zx : xx.defaultRateLimitBackoffMs) && void 0 !== fx ? fx : 1e3,
            maxBackoffMs: null !== (sx = null === (ax = xx.retry) || void 0 === ax ? void 0 : ax.maxBackoffMs) && void 0 !== sx ? sx : 3e4,
            backoffMultiplier: null !== (wx = null === (Nx = xx.retry) || void 0 === Nx ? void 0 : Nx.backoffMultiplier) && void 0 !== wx ? wx : 2
          },
          getNow: this.getNow,
          getRandom: null !== (lx = xx.getRandom) && void 0 !== lx ? lx : Math.random,
          onRetry: (xx, px) => {
            this.logDebug(`Retrying failed request after ${xx}ms. Attempt ${px}.`)
          }
        }), this.customPromiseBuffer = wU({
          size: null !== (Ix = xx.bufferSize) && void 0 !== Ix ? Ix : 30,
          concurrency: null !== (cx = xx.concurrency) && void 0 !== cx ? cx : 5
        }), this.defaultPromiseBuffer = {
          add: xx => {
            if (this.promiseBuffer !== this.defaultPromiseBuffer || this.promiseBuffer.add !== this.defaultBufferAdd || this.pendingCustomSends > 0) return this.customPromiseBuffer.add(xx);
            const px = this.deliveryQueue.reserve();
            if (!px) throw new Error("Task buffer full");
            return this.runBufferedTask(px, xx)
          }
        }, this.defaultBufferAdd = this.defaultPromiseBuffer.add, this.promiseBuffer = this.defaultPromiseBuffer, "undefined" !== typeof window && (window.addEventListener("pagehide", (() => this.deliveryQueue.flush())), window.addEventListener("pageshow", (xx => {
          xx.persisted && this.deliveryQueue.resume()
        })))
      }
      send(xx) {
        var px = this;
        return uZ((function*() {
          const gx = px.promiseBuffer;
          if (gx !== px.defaultPromiseBuffer || gx.add !== px.defaultBufferAdd) {
            px.pendingCustomSends++;
            try {
              yield gx.add((() => px.deliver(xx)))
            } catch (Zx) {
              px.logError("Permanent delivery failure", {
                error: Zx,
                attempts: 0,
                elapsedTimeMs: 0
              })
            } finally {
              px.pendingCustomSends--
            }
          } else yield px.deliver(xx)
        }))()
      }
      runBufferedTask(xx, px) {
        return uZ((function*() {
          let gx;
          try {
            return yield xx.deliver(uZ((function*() {
              return gx = yield px(), {
                kind: "success",
                attemptsMade: 1
              }
            }))), gx
          } finally {
            xx.release()
          }
        }))()
      }
      deliver(xx) {
        var px = this;
        return uZ((function*() {
          const gx = px.deliveryQueue.reserve();
          if (gx) try {
            const Zx = yield px.prepareRequest(xx), Px = yield gx.deliver(((xx, gx) => px.performAttempt(Zx, xx, gx)));
            "terminal" === Px.kind && px.logError("retries-exhausted" === Px.reason ? "Delivery retries exhausted" : "Permanent delivery failure", kp(kp({}, Px.failure), {}, {
              reason: Px.reason,
              attempts: Px.attempts,
              elapsedTimeMs: Px.elapsedTimeMs
            }))
          } catch (Zx) {
            px.logError("Permanent delivery failure", {
              error: Zx,
              attempts: 0,
              elapsedTimeMs: 0
            })
          } finally {
            gx.release()
          } else px.logError("Permanent delivery failure", {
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
        var px = this;
        return uZ((function*() {
          var gx, Zx;
          const Px = gU(xx),
            Ux = null === (gx = Px.meta.session) || void 0 === gx ? void 0 : gx.id,
            bx = JSON.stringify(Px),
            Fx = null !== (Zx = px.options.requestOptions) && void 0 !== Zx ? Zx : {},
            {
              headers: fx = {}
            } = Fx,
            zx = aU(Fx, NU),
            {
              keepalive: kx,
              signal: sx
            } = zx,
            ax = aU(zx, lU),
            wx = {};
          for (const [xx, px] of Object.entries(fx)) wx[xx] = "function" === typeof px ? yield px(): px;
          let Nx = bx,
            lx = function(xx) {
              return "undefined" === typeof TextEncoder ? xx.length : (new TextEncoder).encode(xx).byteLength
            }(bx);
          const Ix = {};
          return px.compressionEnabled && (Nx = yield px.compress(bx), lx = Nx.size, Ix["Content-Encoding"] = "gzip"), {
            bodySize: lx,
            sessionId: Ux,
            requestInit: kp({
              method: "POST",
              headers: kp(kp(kp(kp(kp({
                "Content-Type": "application/json"
              }, Ix), wx), px.options.apiKey ? {
                "x-api-key": px.options.apiKey
              } : {}), Ux ? {
                "x-faro-session-id": Ux
              } : {}), {}, {
                "Idempotency-Key": cp(20)
              }),
              body: Nx
            }, ax)
          }
        }))()
      }
      performAttempt(xx, px, gx) {
        var Zx = this;
        return uZ((function*() {
          var Px;
          const Ux = null === (Px = Zx.options.requestOptions) || void 0 === Px ? void 0 : Px.signal;
          if (null === Ux || void 0 === Ux ? void 0 : Ux.aborted) return {
            kind: "terminal",
            failure: {
              error: Ux.reason
            },
            attemptsMade: 0
          };
          let bx = 0;
          try {
            var Fx;
            const Px = yield Zx.fetchWithKeepaliveFallback(xx.requestInit, xx.bodySize, !!gx || (null === (Fx = Zx.options.requestOptions) || void 0 === Fx ? void 0 : Fx.keepalive), px, (() => bx++));
            if (Zx.handleResponse(Px, xx.sessionId), Px.status >= 200 && Px.status < 300) return {
              kind: "success",
              attemptsMade: bx
            };
            const Ux = {
              status: Px.status
            };
            return !IU.has(Px.status) || gx ? {
              kind: "terminal",
              failure: Ux,
              attemptsMade: bx
            } : {
              kind: "retry",
              failure: Ux,
              attemptsMade: bx,
              retryAfterMs: cU.has(Px.status) ? Zx.getRetryAfterDelayMs(Px) : void 0
            }
          } catch (fx) {
            const xx = {
              error: fx
            };
            return (null === Ux || void 0 === Ux ? void 0 : Ux.aborted) || !Zx.isFetchNetworkError(fx) || gx ? {
              kind: "terminal",
              failure: xx,
              attemptsMade: bx
            } : {
              kind: "retry",
              failure: xx,
              attemptsMade: bx
            }
          }
        }))()
      }
      fetchWithKeepaliveFallback(xx, px, gx, Zx, Px) {
        var Ux = this;
        return uZ((function*() {
          const bx = Ux.getNow(),
            Fx = Ux.reserveKeepalive(px, gx);
          try {
            return yield Ux.fetchWithTimeout(kp(kp({}, xx), {}, {
              keepalive: Fx.keepalive
            }), Ux.requestTimeoutMs, Px)
          } catch (zx) {
            var fx;
            if (Fx.keepalive && Zx > 1 && Ux.isFetchNetworkError(zx) && !(zx instanceof YU) && !(null === (fx = Ux.options.requestOptions) || void 0 === fx || null === (fx = fx.signal) || void 0 === fx ? void 0 : fx.aborted)) {
              Ux.logDebug("Retrying failed keepalive request with keepalive disabled.");
              const px = Ux.requestTimeoutMs - (Ux.getNow() - bx);
              return Ux.fetchWithTimeout(kp(kp({}, xx), {}, {
                keepalive: !1
              }), px, Px)
            }
            throw zx
          } finally {
            Fx.release()
          }
        }))()
      }
      fetchWithTimeout(xx, px, gx) {
        var Zx = this;
        return uZ((function*() {
          var Px;
          const Ux = null === (Px = Zx.options.requestOptions) || void 0 === Px ? void 0 : Px.signal;
          if (Zx.requestTimeoutMs <= 0 || "undefined" === typeof AbortController) return gx(), fetch(Zx.options.url, kp(kp({}, xx), {}, {
            signal: Ux
          }));
          if (px <= 0) throw new YU("Request timed out");
          const bx = new AbortController,
            Fx = () => bx.abort(null === Ux || void 0 === Ux ? void 0 : Ux.reason);
          null === Ux || void 0 === Ux || Ux.addEventListener("abort", Fx, {
            once: !0
          });
          let fx = !1;
          const zx = setTimeout((() => {
            fx = !0, bx.abort()
          }), px);
          try {
            return gx(), yield fetch(Zx.options.url, kp(kp({}, xx), {}, {
              signal: bx.signal
            }))
          } catch (kx) {
            if (fx && !(null === Ux || void 0 === Ux ? void 0 : Ux.aborted)) throw new YU("Request timed out");
            throw kx
          } finally {
            clearTimeout(zx), null === Ux || void 0 === Ux || Ux.removeEventListener("abort", Fx)
          }
        }))()
      }
      getRetryAfterDelayMs(xx) {
        const px = xx.headers.get("Retry-After");
        if (!px) return;
        if (/^\d+$/.test(px)) {
          const xx = 1e3 * Number(px);
          return Number.isFinite(xx) ? xx : Number.POSITIVE_INFINITY
        }
        const gx = this.getNow(),
          Zx = function(xx, px) {
            const gx = PU.exec(xx);
            if (gx) {
              const [, xx, px, Zx, Px, Ux, bx, Fx] = gx;
              return kU({
                weekday: FU.indexOf(xx),
                day: Number(px),
                month: zU.indexOf(Zx),
                year: Number(Px),
                hour: Number(Ux),
                minute: Number(bx),
                second: Number(Fx)
              })
            }
            const Zx = UU.exec(xx);
            if (Zx) {
              const [, xx, gx, bx, Fx, fx, zx, kx] = Zx, sx = new Date(px);
              if (Number.isNaN(sx.getTime())) return;
              const ax = sx.getUTCFullYear();
              let wx = 100 * Math.floor(ax / 100) + Number(Fx);
              wx < ax && (wx += 100);
              const Nx = zU.indexOf(bx),
                lx = {
                  month: Nx,
                  day: Number(gx),
                  hour: Number(fx),
                  minute: Number(zx),
                  second: Number(kx),
                  millisecond: 0
                },
                Ix = {
                  month: sx.getUTCMonth(),
                  day: sx.getUTCDate(),
                  hour: sx.getUTCHours(),
                  minute: sx.getUTCMinutes(),
                  second: sx.getUTCSeconds(),
                  millisecond: sx.getUTCMilliseconds()
                };
              return (wx > ax + 50 || wx === ax + 50 && (Ux = Ix, ((Px = lx).month - Ux.month || Px.day - Ux.day || Px.hour - Ux.hour || Px.minute - Ux.minute || Px.second - Ux.second || Px.millisecond - Ux.millisecond) > 0)) && (wx -= 100), kU({
                weekday: fU.indexOf(xx),
                day: Number(gx),
                month: Nx,
                year: wx,
                hour: Number(fx),
                minute: Number(zx),
                second: Number(kx)
              })
            }
            var Px, Ux;
            const bx = bU.exec(xx);
            if (!bx) return;
            const [, Fx, fx, zx, kx, sx, ax, wx, Nx] = bx;
            return kU({
              weekday: FU.indexOf(Fx),
              day: Number(null !== zx && void 0 !== zx ? zx : kx),
              month: zU.indexOf(fx),
              year: Number(Nx),
              hour: Number(sx),
              minute: Number(ax),
              second: Number(wx)
            })
          }(px, gx);
        return null == Zx ? void 0 : Math.max(0, Zx - gx)
      }
      reserveKeepalive(xx, px) {
        if (!1 === px || xx > 6e4 || vU + xx > 6e4 || dU >= 9) return {
          keepalive: !1,
          release: Gp
        };
        vU += xx, dU++;
        let gx = !1;
        return {
          keepalive: !0,
          release: () => {
            gx || (gx = !0, vU -= xx, dU--)
          }
        }
      }
      handleResponse(xx, px) {
        202 === xx.status && "invalid" === xx.headers.get("X-Faro-Session-Status") && this.extendFaroSession(this.config, this.logDebug.bind(this), px), xx.text().catch(Gp)
      }
      isFetchNetworkError(xx) {
        return xx instanceof TypeError || xx instanceof YU || xx instanceof DOMException && "AbortError" === xx.name
      }
      compress(xx) {
        return uZ((function*() {
          const px = [],
            gx = new ReadableStream({
              start(px) {
                px.enqueue((new TextEncoder).encode(xx)), px.close()
              }
            }).pipeThrough(new CompressionStream("gzip")).getReader();
          for (;;) {
            const {
              done: xx,
              value: Zx
            } = yield gx.read();
            if (xx) return new Blob(px);
            px.push(Zx)
          }
        }))()
      }
      extendFaroSession(xx, px, gx) {
        var Zx, Px;
        const Ux = xx.sessionTracking;
        if (!(null === Ux || void 0 === Ux ? void 0 : Ux.enabled)) return void px("Session expired.");
        const {
          fetchUserSession: bx,
          storeUserSession: Fx
        } = Mp(Ux), fx = null === (Zx = this.metas.value.session) || void 0 === Zx ? void 0 : Zx.id, zx = null === (Px = bx()) || void 0 === Px ? void 0 : Px.sessionId;
        gx && gx === fx && gx === zx ? (Bp({
          fetchUserSession: bx,
          storeUserSession: Fx
        })({
          forceSessionExtend: !0
        }), px("Session expired; created new session.")) : px("Ignoring stale or cross-tab session-invalid response; request session no longer current.")
      }
    };
    const hU = () => {
      const xx = window.k6;
      return {
        k6: kp({
          isK6Browser: !0
        }, (null === xx || void 0 === xx ? void 0 : xx.testRunId) && {
          testRunId: null === xx || void 0 === xx ? void 0 : xx.testRunId
        })
      }
    };
    let nU, oU;

    function LU() {
      let {
        generatePageId: xx,
        initialPageMeta: px
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return () => {
        const gx = location.href;
        return Hx(xx) && nU !== gx && (nU = gx, oU = xx(location)), {
          page: kp(kp({
            url: gx
          }, oU ? {
            id: oU
          } : {}), px)
        }
      }
    }

    function TU() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xg,
        px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const gx = ip;
      return px > 0 && (gx.error = px >= 1 ? function() {
        for (var px = arguments.length, Zx = new Array(px), Px = 0; Px < px; Px++) Zx[Px] = arguments[Px];
        xx.error(`${gx.prefix}\n`, ...Zx)
      } : Gp, gx.warn = px >= 2 ? function() {
        for (var px = arguments.length, Zx = new Array(px), Px = 0; Px < px; Px++) Zx[Px] = arguments[Px];
        xx.warn(`${gx.prefix}\n`, ...Zx)
      } : Gp, gx.info = px >= 3 ? function() {
        for (var px = arguments.length, Zx = new Array(px), Px = 0; Px < px; Px++) Zx[Px] = arguments[Px];
        xx.info(`${gx.prefix}\n`, ...Zx)
      } : Gp, gx.debug = px >= 4 ? function() {
        for (var px = arguments.length, Zx = new Array(px), Px = 0; Px < px; Px++) Zx[Px] = arguments[Px];
        xx.debug(`${gx.prefix}\n`, ...Zx)
      } : Gp), gx
    }
    const CU = "faro",
      HU = {
        enabled: !0,
        sendTimeout: 250,
        itemLimit: 50
      },
      BU = ["dedupe", "eventDomain", "globalObjectKey", "instrumentations", "internalLoggerLevel", "isolate", "logArgsSerializer", "metas", "paused", "preventGlobalExposure", "unpatchedConsole", "url", "experimental"];

    function eU(xx) {
      var px, gx, Px, Ux, bx, Fx;
      const fx = [],
        kx = TU(xx.unpatchedConsole, xx.internalLoggerLevel);
      xx.transports ? ((xx.url || xx.apiKey) && kx.error('if "transports" is defined, "url" and "apiKey" should not be defined'), fx.push(...xx.transports)) : xx.url ? fx.push(new qU({
        url: xx.url,
        apiKey: xx.apiKey,
        requestCompression: xx.requestCompression
      })) : kx.error('either "url" or "transports" must be defined');
      const {
        dedupe: sx = !0,
        eventDomain: ax = Zx,
        globalObjectKey: wx = CU,
        instrumentations: Nx = MP(),
        internalLoggerLevel: lx = rp,
        isolate: Ix = !1,
        logArgsSerializer: cx = Xg,
        metas: vx = yU(xx),
        paused: dx = !1,
        preventGlobalExposure: Yx = !1,
        unpatchedConsole: qx = xg,
        url: hx,
        experimental: nx
      } = xx, ox = aU(xx, BU), Lx = null !== (px = null === nx || void 0 === nx ? void 0 : nx.trackNavigation) && void 0 !== px && px, Tx = {
        dataAttributeName: RZ(null !== (gx = null === (Px = xx.userActionsInstrumentation) || void 0 === Px ? void 0 : Px.dataAttributeName) && void 0 !== gx ? gx : mZ),
        excludeItem: null === (Ux = xx.userActionsInstrumentation) || void 0 === Ux ? void 0 : Ux.excludeItem,
        initialActivityTimeout: AZ(null === (bx = xx.userActionsInstrumentation) || void 0 === bx ? void 0 : bx.initialActivityTimeout, 100, (xx => kx.warn(xx)))
      };
      return kp(kp({}, ox), {}, {
        batching: kp(kp({}, HU), xx.batching),
        dedupe: sx,
        globalObjectKey: wx,
        instrumentations: XU(Nx, xx),
        internalLoggerLevel: lx,
        isolate: Ix,
        logArgsSerializer: cx,
        metas: vx,
        parseStacktrace: Ig,
        paused: dx,
        preventGlobalExposure: Yx,
        transports: fx,
        unpatchedConsole: qx,
        eventDomain: ax,
        ignoreUrls: [...null !== (Fx = xx.ignoreUrls) && void 0 !== Fx ? Fx : [], ...hx ? [hx] : [], /\/collect(?:\/[\w]*)?$/],
        sessionTracking: kp(kp(kp({}, zx), xx.sessionTracking), DU({
          trackGeolocation: xx.trackGeolocation,
          sessionTracking: xx.sessionTracking
        })),
        userActionsInstrumentation: Tx,
        experimental: {
          trackNavigation: Lx
        }
      })
    }

    function XU(xx, px) {
      let {
        experimental: gx
      } = px;
      var Zx;
      const Px = null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.trackNavigation) && void 0 !== Zx && Zx;
      return xx.filter((xx => !("@grafana/faro-web-sdk:instrumentation-navigation" === xx.name && !Px)))
    }

    function yU(xx) {
      var px, gx, Zx;
      const {
        page: Px,
        generatePageId: Ux
      } = null !== (px = null === xx || void 0 === xx ? void 0 : xx.pageTracking) && void 0 !== px ? px : {}, bx = [rP, mP, LU({
        generatePageId: Ux,
        initialPageMeta: Px
      }), ...null !== (gx = xx.metas) && void 0 !== gx ? gx : [], jP];
      return Cx(null === (Zx = window) || void 0 === Zx ? void 0 : Zx.k6) ? [...bx, hU] : bx
    }

    function DU(xx) {
      let {
        trackGeolocation: px,
        sessionTracking: gx
      } = xx;
      var Zx;
      const Px = {};
      return Lx(px) && (Px.geoLocationTrackingEnabled = px), ix(Px) ? {} : {
        session: kp(kp({}, null !== (Zx = null === gx || void 0 === gx ? void 0 : gx.session) && void 0 !== Zx ? Zx : {}), {}, {
          overrides: Px
        })
      }
    }
    const JU = new WeakSet;

    function QU(xx) {
      return JU.add(xx), xx
    }

    function KU(xx, px) {
      if (xx.capture) return QU(xx.capture(px));
      const gx = QU(xx.value);
      return null === px || void 0 === px || px(), gx
    }

    function WU(xx) {
      const px = `__faroBundleId_${xx}`,
        gx = null === kx || void 0 === kx ? void 0 : kx[px];
      if ("string" === typeof gx && "" !== gx) return gx;
      const Zx = "undefined" !== typeof window ? window[px] : void 0;
      return "string" === typeof Zx && "" !== Zx ? Zx : void 0
    }

    function tU(xx) {
      var px, gx;
      const Zx = xx.config.app.name,
        Px = Zx ? function(xx) {
          return null === kx || void 0 === kx ? void 0 : kx[`__faroGitHash_${xx}`]
        }(Zx) : void 0,
        Ux = {
          sdk: {
            version: Zg,
            name: "faro"
          },
          app: Ap({
            bundleId: Zx && WU(Zx)
          }, void 0 !== Px ? {
            gitHash: Px
          } : {})
        },
        bx = null === (px = xx.config.sessionTracking) || void 0 === px ? void 0 : px.session;
      bx && xx.api.setSession(bx), xx.config.app && (Ux.app = Ap(Ap({}, xx.config.app), Ux.app)), xx.config.user && (Ux.user = xx.config.user), xx.config.view && (Ux.view = xx.config.view), xx.metas.add(Ux, ...null !== (gx = xx.config.metas) && void 0 !== gx ? gx : [])
    }
    var OU = class {
      constructor(xx, px) {
        var gx, Zx;
        this.signalBuffer = [], this.itemLimit = null !== (gx = null === px || void 0 === px ? void 0 : px.itemLimit) && void 0 !== gx ? gx : 50, this.sendTimeout = null !== (Zx = null === px || void 0 === px ? void 0 : px.sendTimeout) && void 0 !== Zx ? Zx : 250, this.paused = (null === px || void 0 === px ? void 0 : px.paused) || !1, this.sendFn = xx, this.paused || this.start(), "undefined" !== typeof document && document.addEventListener("visibilitychange", (() => {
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
        const px = new Map;
        return xx.forEach((xx => {
          const gx = JSON.stringify(xx.meta);
          let Zx = px.get(gx);
          Zx = void 0 === Zx ? [xx] : [...Zx, xx], px.set(gx, Zx)
        })), Array.from(px.values())
      }
      flush() {
        if (this.paused || 0 === this.signalBuffer.length) return;
        const xx = this.signalBuffer;
        this.signalBuffer = [];
        try {
          this.groupItems(xx).forEach(this.sendFn)
        } catch (px) {
          throw this.signalBuffer = [...xx, ...this.signalBuffer], this.trimBufferToLimit(), px
        }
      }
      trimBufferToLimit() {
        this.signalBuffer.length > this.itemLimit && (this.signalBuffer = this.signalBuffer.slice(0, this.itemLimit))
      }
    };

    function VU(xx, px, gx, Zx) {
      var Px;
      px.debug("Initializing transports");
      const Ux = [];
      let bx = [];
      const Fx = xx => {
        let px = xx;
        for (const Zx of bx) {
          const xx = px.map(Zx).filter(Boolean);
          if (0 === xx.length) return [];
          px = MU(xx, gx)
        }
        return px
      };
      let fx;
      (null === (Px = gx.batching) || void 0 === Px ? void 0 : Px.enabled) && (fx = new OU((xx => {
        const gx = Fx(xx);
        if (0 !== gx.length)
          for (const Zx of Ux) px.debug(`Transporting item using ${Zx.name}\n`, gx), Zx.isBatched() && Zx.send(gx)
      }), {
        sendTimeout: gx.batching.sendTimeout,
        itemLimit: gx.batching.itemLimit,
        paused: gx.paused
      }));
      return {
        add: function() {
          px.debug("Adding transports");
          for (var Px = arguments.length, bx = new Array(Px), Fx = 0; Fx < Px; Fx++) bx[Fx] = arguments[Fx];
          bx.forEach((Px => {
            px.debug(`Adding "${Px.name}" transport`), Ux.some((xx => xx === Px)) ? px.warn(`Transport ${Px.name} is already added`) : (Px.unpatchedConsole = xx, Px.internalLogger = px, Px.config = gx, Px.metas = Zx, Ux.push(Px))
          }))
        },
        addBeforeSendHooks: function() {
          px.debug("Adding beforeSendHooks\n", bx);
          for (var xx = arguments.length, gx = new Array(xx), Zx = 0; Zx < xx; Zx++) gx[Zx] = arguments[Zx];
          gx.forEach((xx => {
            xx && bx.push(xx)
          }))
        },
        getBeforeSendHooks: () => [...bx],
        execute: xx => {
          var Px;
          if (!gx.paused && Op(Zx).shouldCapture()) {
            if (sx = xx.meta, !JU.has(sx)) {
              var bx, zx, kx;
              const px = null === (bx = Zx.value.session) || void 0 === bx ? void 0 : bx.id,
                Px = KU(Zx);
              if (gx.paused) return;
              const Ux = Ap({}, xx.meta);
              (null === (zx = Ux.session) || void 0 === zx ? void 0 : zx.id) === px && (null === (kx = Px.session) || void 0 === kx ? void 0 : kx.id) !== px && (void 0 === Px.session ? delete Ux.session : Ux.session = Px.session), xx = Ap(Ap({}, xx), {}, {
                meta: QU(Ux)
              })
            }
            var sx;
            (null === (Px = gx.batching) || void 0 === Px ? void 0 : Px.enabled) && (null === fx || void 0 === fx || fx.addItem(xx)), (xx => {
              var Zx;
              if ((null === (Zx = gx.batching) || void 0 === Zx ? void 0 : Zx.enabled) && Ux.every((xx => xx.isBatched()))) return;
              const [Px] = Fx([xx]);
              if (void 0 !== Px)
                for (const Fx of Ux) {
                  var bx;
                  px.debug(`Transporting item using ${Fx.name}\n`, Px), Fx.isBatched() ? (null === (bx = gx.batching) || void 0 === bx ? void 0 : bx.enabled) || Fx.send([Px]) : Fx.send(Px)
                }
            })(xx)
          }
        },
        isPaused: () => gx.paused,
        pause: () => {
          px.debug("Pausing transports"), null === fx || void 0 === fx || fx.pause(), gx.paused = !0
        },
        remove: function() {
          px.debug("Removing transports");
          for (var xx = arguments.length, gx = new Array(xx), Zx = 0; Zx < xx; Zx++) gx[Zx] = arguments[Zx];
          gx.forEach((xx => {
            px.debug(`Removing "${xx.name}" transport`);
            const gx = Ux.indexOf(xx); - 1 !== gx ? Ux.splice(gx, 1) : px.warn(`Transport "${xx.name}" is not added`)
          }))
        },
        removeBeforeSendHooks: function() {
          for (var xx = arguments.length, gx = new Array(xx), Zx = 0; Zx < xx; Zx++) gx[Zx] = arguments[Zx];
          px.debug("Removing beforeSendHooks"), bx = bx.filter((xx => !gx.includes(xx)))
        },
        get transports() {
          return [...Ux]
        },
        unpause: () => {
          px.debug("Unpausing transports"), null === fx || void 0 === fx || fx.start(), gx.paused = !1
        }
      }
    }

    function MU(xx, px) {
      if (px.preserveOriginalError)
        for (const gx of xx) "exception" === gx.type && delete gx.payload.originalError;
      return xx
    }
    let GU = xg;

    function SU(xx) {
      var px;
      return GU = null !== (px = xx.unpatchedConsole) && void 0 !== px ? px : GU, GU
    }
    let uU, iU = ip;

    function rU(xx, px) {
      return iU = TU(xx, px.internalLoggerLevel), iU
    }

    function mU(xx) {
      let {
        internalLogger: px,
        config: gx,
        metas: Zx,
        transports: Px,
        tracesApi: Ux,
        userActionsApi: bx
      } = xx;
      var Fx;
      px.debug("Initializing exceptions API");
      let fx = null;
      uU = null !== (Fx = gx.parseStacktrace) && void 0 !== Fx ? Fx : uU;
      const zx = xx => {
          px.debug("Changing stacktrace parser"), uU = null !== xx && void 0 !== xx ? xx : uU
        },
        {
          ignoreErrors: kx = [],
          preserveOriginalError: sx
        } = gx;
      return zx(gx.parseStacktrace), {
        changeStacktraceParser: zx,
        getStacktraceParser: () => uU,
        pushError: function(xx) {
          let {
            skipDedupe: Fx,
            stackFrames: zx,
            type: ax,
            context: wx,
            spanContext: Nx,
            timestampOverwriteMs: lx,
            originalError: Ix,
            fingerprint: cx,
            fatal: vx
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (! function(xx, px) {
              const {
                message: gx,
                name: Zx,
                stack: Px
              } = px;
              return Ux = xx, bx = gx + " " + Zx + " " + Px, Ux.some((xx => hx(xx) ? bx.includes(xx) : !!bx.match(xx)));
              var Ux, bx
            }(kx, null !== Ix && void 0 !== Ix ? Ix : xx)) try {
            var dx, Yx;
            if (!Op(Zx).shouldCapture()) return;
            const kx = Qp(Ap(Ap({}, function(xx) {
                let px = xx.cause;
                Kx(px) ? px = xx.cause.toString() : null !== px && (Cx(xx.cause) || Bx(xx.cause)) ? px = Jp(xx.cause) : null != px && (px = xx.cause.toString());
                return null == px ? {} : {
                  cause: px
                }
              }(null !== Ix && void 0 !== Ix ? Ix : xx)), null !== wx && void 0 !== wx ? wx : {})),
              hx = Ap(Ap(Ap(Ap({
                type: ax || xx.name || "Error",
                value: xx.message,
                timestamp: lx ? lp(lx) : Np(),
                trace: Nx ? {
                  trace_id: Nx.traceId,
                  span_id: Nx.spanId
                } : Ux.getTraceContext()
              }, ix(kx) ? {} : {
                context: kx
              }), sx ? {
                originalError: Ix
              } : {}), cx ? {
                fingerprint: cx
              } : {}), void 0 !== vx ? {
                fatal: vx
              } : {});
            zx = null !== (dx = zx) && void 0 !== dx ? dx : xx.stack ? null === uU || void 0 === uU ? void 0 : uU(xx).frames : void 0, (null === zx || void 0 === zx ? void 0 : zx.length) && (hx.stacktrace = {
              frames: zx
            });
            const nx = {
              type: hx.type,
              value: hx.value,
              stacktrace: hx.stacktrace,
              context: hx.context,
              fingerprint: hx.fingerprint,
              fatal: null !== (Yx = hx.fatal) && void 0 !== Yx && Yx
            };
            if (!Fx && gx.dedupe && !qx(fx) && vp(nx, fx)) return void px.debug("Skipping error push because it is the same as the last one\n", hx);
            const ox = fx,
              Lx = KU(Zx);
            if (fx !== ox && !Fx && gx.dedupe && vp(nx, fx)) return;
            fx = nx;
            const Tx = {
              meta: Lx,
              payload: hx,
              type: "exception"
            };
            px.debug("Pushing exception\n", Tx), nP(bx.getActiveUserAction(), Tx) || Px.execute(Tx)
          } catch (nx) {
            px.error("Error pushing event", nx)
          }
        }
      }
    }

    function EU(xx, px, gx, Zx, Px) {
      px.debug("Initializing API");
      let Ux = null;
      const bx = function(xx) {
          let {
            transports: px,
            internalLogger: gx,
            config: Zx,
            pushEvent: Px
          } = xx;
          var Ux;
          const bx = null === (Ux = Zx.userActionsInstrumentation) || void 0 === Ux ? void 0 : Ux.excludeItem;
          let Fx;
          const fx = () => Fx;
          return {
            startUserAction: (xx, Zx, Ux) => {
              if (void 0 === fx()) {
                const gx = new qP({
                  name: xx,
                  transports: px,
                  attributes: Zx,
                  trigger: (null === Ux || void 0 === Ux ? void 0 : Ux.triggerName) || "faroApiCall",
                  importance: (null === Ux || void 0 === Ux ? void 0 : Ux.importance) || dP.Normal,
                  trackUserActionsExcludeItem: bx,
                  pushEvent: Px
                });
                return gx.filter((xx => [3, 2].includes(xx))).first().subscribe((() => {
                  Fx = void 0
                })), hP.notify({
                  type: vP,
                  userAction: gx,
                  initialActivityTimeout: null === Ux || void 0 === Ux ? void 0 : Ux.initialActivityTimeout
                }), Fx = gx, Fx
              }
              gx.error("Attempted to create a new user action while one is already running. This is not possible.")
            },
            getActiveUserAction: fx
          }
        }({
          transports: Px,
          config: gx,
          internalLogger: px,
          pushEvent: (xx, gx, Zx, Px) => {
            Ux ? Ux(xx, gx, Zx, Px) : px.warn("pushEventImpl is not initialized. Event dropped:", {
              name: xx,
              attributes: gx,
              domain: Zx,
              options: Px
            })
          }
        }),
        Fx = function(xx, px, gx, Zx, Px) {
          let Ux;
          return px.debug("Initializing traces API"), {
            getOTEL: () => Ux,
            getTraceContext: () => {
              const xx = null === Ux || void 0 === Ux ? void 0 : Ux.trace.getSpanContext(Ux.context.active());
              return xx ? {
                trace_id: xx.traceId,
                span_id: xx.spanId
              } : void 0
            },
            initOTEL: (xx, gx) => {
              px.debug("Initializing OpenTelemetry"), Ux = {
                trace: xx,
                context: gx
              }
            },
            isOTELInitialized: () => !!Ux,
            pushTraces: xx => {
              try {
                if (!Op(Zx).shouldCapture()) return;
                const gx = {
                  type: "trace",
                  payload: xx,
                  meta: KU(Zx)
                };
                px.debug("Pushing trace\n", gx), Px.execute(gx)
              } catch (gx) {
                px.error("Error pushing trace\n", gx)
              }
            }
          }
        }(0, px, 0, Zx, Px),
        fx = {
          unpatchedConsole: xx,
          internalLogger: px,
          userActionsApi: bx,
          config: gx,
          metas: Zx,
          transports: Px,
          tracesApi: Fx
        },
        zx = function(xx) {
          let {
            internalLogger: px,
            config: gx,
            metas: Zx,
            transports: Px,
            tracesApi: Ux,
            userActionsApi: bx
          } = xx, Fx = null;
          return {
            pushEvent: function(xx, fx, zx) {
              let {
                skipDedupe: kx,
                spanContext: sx,
                timestampOverwriteMs: ax,
                customPayloadTransformer: wx = xx => xx
              } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
              try {
                if (!Op(Zx).shouldCapture()) return;
                const Nx = Qp(fx),
                  lx = wx({
                    name: xx,
                    domain: null !== zx && void 0 !== zx ? zx : gx.eventDomain,
                    attributes: ix(Nx) ? void 0 : Nx,
                    timestamp: ax ? lp(ax) : Np(),
                    trace: sx ? {
                      trace_id: sx.traceId,
                      span_id: sx.spanId
                    } : Ux.getTraceContext()
                  }),
                  Ix = {
                    name: lx.name,
                    attributes: lx.attributes,
                    domain: lx.domain
                  };
                if (!kx && gx.dedupe && !qx(Fx) && vp(Ix, Fx)) return void px.debug("Skipping event push because it is the same as the last one\n", lx);
                const cx = Fx,
                  vx = KU(Zx);
                if (Fx !== cx && !kx && gx.dedupe && vp(Ix, Fx)) return;
                Fx = Ix;
                const dx = {
                  meta: vx,
                  payload: lx,
                  type: "event"
                };
                px.debug("Pushing event\n", dx), nP(bx.getActiveUserAction(), dx) || Px.execute(dx)
              } catch (Nx) {
                px.error("Error pushing event", Nx)
              }
            }
          }
        }(fx);
      return Ux = zx.pushEvent, Ap(Ap(Ap(Ap(Ap(Ap(Ap({}, Fx), mU(fx)), function(xx) {
        let px, gx, Zx, Px, {
          internalLogger: Ux,
          metas: bx
        } = xx;
        Ux.debug("Initializing meta API");
        const Fx = xx => {
            gx && bx.remove(gx), gx = {
              user: xx
            }, bx.add(gx)
          },
          fx = (xx, gx) => {
            var Zx;
            const Px = null === gx || void 0 === gx ? void 0 : gx.overrides,
              Ux = Px ? {
                overrides: Ap(Ap({}, null === px || void 0 === px || null === (Zx = px.session) || void 0 === Zx ? void 0 : Zx.overrides), Px)
              } : {};
            px && bx.remove(px), px = {
              session: Ap(Ap({}, ix(xx) ? void 0 : xx), Ux)
            }, bx.add(px)
          },
          zx = (xx, px) => {
            Op(bx).notifySessionUpdate({
              type: "replace",
              session: xx,
              overrides: null === px || void 0 === px ? void 0 : px.overrides
            }), fx(xx, px)
          },
          kx = () => bx.value.session,
          sx = () => bx.value.page;
        return {
          setUser: Fx,
          resetUser: Fx,
          setSession: zx,
          resetSession: zx,
          getSession: kx,
          setView: (xx, px) => {
            var gx;
            if ((null === px || void 0 === px ? void 0 : px.overrides) && (Op(bx).notifySessionUpdate({
                type: "overrides",
                overrides: px.overrides
              }), fx(kx(), {
                overrides: px.overrides
              })), (null === Zx || void 0 === Zx || null === (gx = Zx.view) || void 0 === gx ? void 0 : gx.name) === (null === xx || void 0 === xx ? void 0 : xx.name)) return;
            const Px = Zx;
            Zx = {
              view: xx
            }, bx.add(Zx), Px && bx.remove(Px)
          },
          getView: () => bx.value.view,
          setPage: xx => {
            var px;
            const gx = hx(xx) ? Ap(Ap({}, null !== (px = null === Px || void 0 === Px ? void 0 : Px.page) && void 0 !== px ? px : sx()), {}, {
              id: xx
            }) : xx;
            Px && bx.remove(Px), Px = {
              page: gx
            }, bx.add(Px)
          },
          getPage: sx
        }
      }(fx)), function(xx) {
        let {
          internalLogger: px,
          config: gx,
          metas: Zx,
          transports: Px,
          tracesApi: Ux,
          userActionsApi: bx
        } = xx;
        var Fx;
        px.debug("Initializing logs API");
        let fx = null;
        const zx = null !== (Fx = gx.logArgsSerializer) && void 0 !== Fx ? Fx : Xg;
        return {
          pushLog: function(xx) {
            let {
              context: Fx,
              level: kx,
              skipDedupe: sx,
              spanContext: ax,
              timestampOverwriteMs: wx
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Op(Zx).shouldCapture()) return;
              const Nx = Qp(Fx),
                lx = {
                  message: zx(xx),
                  level: null !== kx && void 0 !== kx ? kx : "log",
                  context: ix(Nx) ? void 0 : Nx,
                  timestamp: wx ? lp(wx) : Np(),
                  trace: ax ? {
                    trace_id: ax.traceId,
                    span_id: ax.spanId
                  } : Ux.getTraceContext()
                },
                Ix = {
                  message: lx.message,
                  level: lx.level,
                  context: lx.context
                };
              if (!sx && gx.dedupe && !qx(fx) && vp(Ix, fx)) return void px.debug("Skipping log push because it is the same as the last one\n", lx);
              const cx = fx,
                vx = KU(Zx);
              if (fx !== cx && !sx && gx.dedupe && vp(Ix, fx)) return;
              fx = Ix;
              const dx = {
                type: "log",
                payload: lx,
                meta: vx
              };
              px.debug("Pushing log\n", dx), nP(bx.getActiveUserAction(), dx) || Px.execute(dx)
            } catch (Nx) {
              px.error("Error pushing log\n", Nx)
            }
          }
        }
      }(fx)), function(xx) {
        let {
          internalLogger: px,
          config: gx,
          metas: Zx,
          transports: Px,
          tracesApi: Ux,
          userActionsApi: bx
        } = xx;
        px.debug("Initializing measurements API");
        let Fx = null;
        return {
          pushMeasurement: function(xx) {
            let {
              skipDedupe: fx,
              context: zx,
              spanContext: kx,
              timestampOverwriteMs: sx
            } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
            try {
              if (!Op(Zx).shouldCapture()) return;
              const ax = Qp(zx),
                wx = Ap(Ap({}, xx), {}, {
                  trace: kx ? {
                    trace_id: kx.traceId,
                    span_id: kx.spanId
                  } : Ux.getTraceContext(),
                  timestamp: sx ? lp(sx) : Np(),
                  context: ix(ax) ? void 0 : ax
                }),
                Nx = {
                  type: wx.type,
                  values: wx.values,
                  context: wx.context
                };
              if (!fx && gx.dedupe && !qx(Fx) && vp(Nx, Fx)) return void px.debug("Skipping measurement push because it is the same as the last one\n", wx);
              const lx = Fx,
                Ix = KU(Zx);
              if (Fx !== lx && !fx && gx.dedupe && vp(Nx, Fx)) return;
              Fx = Nx;
              const cx = {
                type: "measurement",
                payload: wx,
                meta: Ix
              };
              px.debug("Pushing measurement\n", cx), nP(bx.getActiveUserAction(), cx) || Px.execute(cx)
            } catch (ax) {
              px.error("Error pushing measurement\n", ax)
            }
          }
        }
      }(fx)), zx), bx)
    }

    function jU(xx) {
      const px = SU(xx),
        gx = rU(px, xx);
      if (Nx() && !xx.isolate) return void gx.error('Faro is already registered. Either add instrumentations, transports etc. to the global faro instance or use the "isolate" property');
      gx.debug("Initializing");
      const Zx = function(xx, px) {
          let gx, Zx = [],
            Px = [],
            Ux = [],
            bx = 0,
            Fx = 0;
          const fx = () => Zx.reduce(((xx, px) => Object.assign(xx, Hx(px) ? px() : px)), {}),
            zx = () => {
              if (Px.length) {
                const xx = fx();
                Px.forEach((px => px(xx)))
              }
            };
          return {
            add: function() {
              for (var xx = arguments.length, gx = new Array(xx), Px = 0; Px < xx; Px++) gx[Px] = arguments[Px];
              px.debug("Adding metas\n", gx), Zx.push(...gx), zx()
            },
            remove: function() {
              for (var xx = arguments.length, gx = new Array(xx), Px = 0; Px < xx; Px++) gx[Px] = arguments[Px];
              px.debug("Removing metas\n", gx), Zx = Zx.filter((xx => !gx.includes(xx))), zx()
            },
            addListener: xx => {
              px.debug("Adding metas listener\n", xx), Px.push(xx)
            },
            removeListener: xx => {
              px.debug("Removing metas listener\n", xx), Px = Px.filter((px => px !== xx))
            },
            capture: xx => {
              var px;
              const Zx = void 0 !== gx,
                Px = null !== (px = gx) && void 0 !== px ? px : Ux;
              Zx || (gx = Px, bx = 0, Fx = Px.length);
              try {
                for (; bx < Fx;) {
                  const xx = Px[bx++];
                  null === xx || void 0 === xx || xx()
                }
                const px = QU(fx());
                return null === xx || void 0 === xx || xx(), px
              } finally {
                Zx || (gx = void 0)
              }
            },
            addCaptureListener: xx => {
              Ux.push(xx)
            },
            removeCaptureListener: xx => {
              Ux = Ux.filter((px => px !== xx))
            },
            get value() {
              return fx()
            }
          }
        }(0, gx),
        Px = VU(px, gx, xx, Zx),
        Ux = EU(px, gx, xx, Zx, Px),
        bx = function(xx, px, gx, Zx, Px, Ux) {
          px.debug("Initializing instrumentations");
          const bx = [];
          return {
            add: function() {
              px.debug("Adding instrumentations");
              for (var Fx = arguments.length, fx = new Array(Fx), zx = 0; zx < Fx; zx++) fx[zx] = arguments[zx];
              fx.forEach((Fx => {
                px.debug(`Adding "${Fx.name}" instrumentation`), bx.some((xx => xx.name === Fx.name)) ? px.warn(`Instrumentation ${Fx.name} is already added`) : (Fx.unpatchedConsole = xx, Fx.internalLogger = px, Fx.config = gx, Fx.metas = Zx, Fx.transports = Px, Fx.api = Ux, bx.push(Fx), Fx.initialize())
              }))
            },
            get instrumentations() {
              return [...bx]
            },
            remove: function() {
              px.debug("Removing instrumentations");
              for (var xx = arguments.length, gx = new Array(xx), Zx = 0; Zx < xx; Zx++) gx[Zx] = arguments[Zx];
              gx.forEach((xx => {
                var gx, Zx;
                px.debug(`Removing "${xx.name}" instrumentation`);
                const Px = bx.reduce(((px, gx, Zx) => null === px && gx.name === xx.name ? Zx : null), null);
                null !== Px ? (null === (gx = (Zx = bx[Px]).destroy) || void 0 === gx || gx.call(Zx), bx.splice(Px, 1)) : px.warn(`Instrumentation "${xx.name}" is not added`)
              }))
            }
          }
        }(px, gx, xx, Zx, Px, Ux),
        Fx = Ix(px, gx, xx, Zx, Px, Ux, bx);
      return tU(Fx),
        function(xx) {
          xx.transports.add(...xx.config.transports), xx.transports.addBeforeSendHooks(xx.config.beforeSend)
        }(Fx),
        function(xx) {
          xx.instrumentations.add(...xx.config.instrumentations)
        }(Fx), Fx
    }

    function RU(xx) {
      const px = eU(xx);
      if (px) return jU(px)
    }
  },
  8756: function(xx, px, gx) {
    var Zx;
    ! function(Px, Ux) {
      var bx = "function",
        Fx = "undefined",
        fx = "object",
        zx = "string",
        kx = "major",
        sx = "model",
        ax = "name",
        wx = "type",
        Nx = "vendor",
        lx = "version",
        Ix = "architecture",
        cx = "console",
        vx = "mobile",
        dx = "tablet",
        Yx = "smarttv",
        qx = "wearable",
        hx = "embedded",
        nx = "Amazon",
        ox = "Apple",
        Lx = "ASUS",
        Tx = "BlackBerry",
        Cx = "Browser",
        Hx = "Chrome",
        Bx = "Firefox",
        ex = "Google",
        Xx = "Honor",
        yx = "Huawei",
        Dx = "LG",
        Jx = "Microsoft",
        Qx = "Motorola",
        Kx = "Nvidia",
        Wx = "OnePlus",
        tx = "Opera",
        Ox = "OPPO",
        Vx = "Samsung",
        Mx = "Sharp",
        Gx = "Sony",
        Sx = "Xiaomi",
        ux = "Zebra",
        ix = "Facebook",
        rx = "Chromium OS",
        mx = "Mac OS",
        Ex = " Browser",
        jx = function(xx) {
          for (var px = {}, gx = 0; gx < xx.length; gx++) px[xx[gx].toUpperCase()] = xx[gx];
          return px
        },
        Rx = function(xx, px) {
          return typeof xx === zx && -1 !== Ax(px).indexOf(Ax(xx))
        },
        Ax = function(xx) {
          return xx.toLowerCase()
        },
        xp = function(xx, px) {
          if (typeof xx === zx) return xx = xx.replace(/^\s\s*/, ""), typeof px === Fx ? xx : xx.substring(0, 500)
        },
        pp = function(xx, px) {
          for (var gx, Zx, Px, Fx, zx, kx, sx = 0; sx < px.length && !zx;) {
            var ax = px[sx],
              wx = px[sx + 1];
            for (gx = Zx = 0; gx < ax.length && !zx && ax[gx];)
              if (zx = ax[gx++].exec(xx))
                for (Px = 0; Px < wx.length; Px++) kx = zx[++Zx], typeof(Fx = wx[Px]) === fx && Fx.length > 0 ? 2 === Fx.length ? typeof Fx[1] == bx ? this[Fx[0]] = Fx[1].call(this, kx) : this[Fx[0]] = Fx[1] : 3 === Fx.length ? typeof Fx[1] !== bx || Fx[1].exec && Fx[1].test ? this[Fx[0]] = kx ? kx.replace(Fx[1], Fx[2]) : Ux : this[Fx[0]] = kx ? Fx[1].call(this, kx, Fx[2]) : Ux : 4 === Fx.length && (this[Fx[0]] = kx ? Fx[3].call(this, kx.replace(Fx[1], Fx[2])) : Ux) : this[Fx] = kx || Ux;
            sx += 2
          }
        },
        gp = function(xx, px) {
          for (var gx in px)
            if (typeof px[gx] === fx && px[gx].length > 0) {
              for (var Zx = 0; Zx < px[gx].length; Zx++)
                if (Rx(px[gx][Zx], xx)) return "?" === gx ? Ux : gx
            } else if (Rx(px[gx], xx)) return "?" === gx ? Ux : gx;
          return px.hasOwnProperty("*") ? px["*"] : xx
        },
        Zp = {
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
        Pp = {
          browser: [
            [/\b(?:crmo|crios)\/([\w\.]+)/i],
            [lx, [ax, "Chrome"]],
            [/edg(?:e|ios|a)?\/([\w\.]+)/i],
            [lx, [ax, "Edge"]],
            [/(opera mini)\/([-\w\.]+)/i, /(opera [mobiletab]{3,6})\b.+version\/([-\w\.]+)/i, /(opera)(?:.+version\/|[\/ ]+)([\w\.]+)/i],
            [ax, lx],
            [/opios[\/ ]+([\w\.]+)/i],
            [lx, [ax, tx + " Mini"]],
            [/\bop(?:rg)?x\/([\w\.]+)/i],
            [lx, [ax, tx + " GX"]],
            [/\bopr\/([\w\.]+)/i],
            [lx, [ax, tx]],
            [/\bb[ai]*d(?:uhd|[ub]*[aekoprswx]{5,6})[\/ ]?([\w\.]+)/i],
            [lx, [ax, "Baidu"]],
            [/\b(?:mxbrowser|mxios|myie2)\/?([-\w\.]*)\b/i],
            [lx, [ax, "Maxthon"]],
            [/(kindle)\/([\w\.]+)/i, /(lunascape|maxthon|netfront|jasmine|blazer|sleipnir)[\/ ]?([\w\.]*)/i, /(avant|iemobile|slim(?:browser|boat|jet))[\/ ]?([\d\.]*)/i, /(?:ms|\()(ie) ([\w\.]+)/i, /(flock|rockmelt|midori|epiphany|silk|skyfire|ovibrowser|bolt|iron|vivaldi|iridium|phantomjs|bowser|qupzilla|falkon|rekonq|puffin|brave|whale(?!.+naver)|qqbrowserlite|duckduckgo|klar|helio|(?=comodo_)?dragon)\/([-\w\.]+)/i, /(heytap|ovi|115)browser\/([\d\.]+)/i, /(weibo)__([\d\.]+)/i],
            [ax, lx],
            [/quark(?:pc)?\/([-\w\.]+)/i],
            [lx, [ax, "Quark"]],
            [/\bddg\/([\w\.]+)/i],
            [lx, [ax, "DuckDuckGo"]],
            [/(?:\buc? ?browser|(?:juc.+)ucweb)[\/ ]?([\w\.]+)/i],
            [lx, [ax, "UC" + Cx]],
            [/microm.+\bqbcore\/([\w\.]+)/i, /\bqbcore\/([\w\.]+).+microm/i, /micromessenger\/([\w\.]+)/i],
            [lx, [ax, "WeChat"]],
            [/konqueror\/([\w\.]+)/i],
            [lx, [ax, "Konqueror"]],
            [/trident.+rv[: ]([\w\.]{1,9})\b.+like gecko/i],
            [lx, [ax, "IE"]],
            [/ya(?:search)?browser\/([\w\.]+)/i],
            [lx, [ax, "Yandex"]],
            [/slbrowser\/([\w\.]+)/i],
            [lx, [ax, "Smart Lenovo " + Cx]],
            [/(avast|avg)\/([\w\.]+)/i],
            [
              [ax, /(.+)/, "$1 Secure " + Cx], lx
            ],
            [/\bfocus\/([\w\.]+)/i],
            [lx, [ax, Bx + " Focus"]],
            [/\bopt\/([\w\.]+)/i],
            [lx, [ax, tx + " Touch"]],
            [/coc_coc\w+\/([\w\.]+)/i],
            [lx, [ax, "Coc Coc"]],
            [/dolfin\/([\w\.]+)/i],
            [lx, [ax, "Dolphin"]],
            [/coast\/([\w\.]+)/i],
            [lx, [ax, tx + " Coast"]],
            [/miuibrowser\/([\w\.]+)/i],
            [lx, [ax, "MIUI" + Ex]],
            [/fxios\/([\w\.-]+)/i],
            [lx, [ax, Bx]],
            [/\bqihoobrowser\/?([\w\.]*)/i],
            [lx, [ax, "360"]],
            [/\b(qq)\/([\w\.]+)/i],
            [
              [ax, /(.+)/, "$1Browser"], lx
            ],
            [/(oculus|sailfish|huawei|vivo|pico)browser\/([\w\.]+)/i],
            [
              [ax, /(.+)/, "$1" + Ex], lx
            ],
            [/samsungbrowser\/([\w\.]+)/i],
            [lx, [ax, Vx + " Internet"]],
            [/metasr[\/ ]?([\d\.]+)/i],
            [lx, [ax, "Sogou Explorer"]],
            [/(sogou)mo\w+\/([\d\.]+)/i],
            [
              [ax, "Sogou Mobile"], lx
            ],
            [/(electron)\/([\w\.]+) safari/i, /(tesla)(?: qtcarbrowser|\/(20\d\d\.[-\w\.]+))/i, /m?(qqbrowser|2345(?=browser|chrome|explorer))\w*[\/ ]?v?([\w\.]+)/i],
            [ax, lx],
            [/(lbbrowser|rekonq)/i, /\[(linkedin)app\]/i],
            [ax],
            [/ome\/([\w\.]+) \w* ?(iron) saf/i, /ome\/([\w\.]+).+qihu (360)[es]e/i],
            [lx, ax],
            [/((?:fban\/fbios|fb_iab\/fb4a)(?!.+fbav)|;fbav\/([\w\.]+);)/i],
            [
              [ax, ix], lx
            ],
            [/(Klarna)\/([\w\.]+)/i, /(kakao(?:talk|story))[\/ ]([\w\.]+)/i, /(naver)\(.*?(\d+\.[\w\.]+).*\)/i, /(daum)apps[\/ ]([\w\.]+)/i, /safari (line)\/([\w\.]+)/i, /\b(line)\/([\w\.]+)\/iab/i, /(alipay)client\/([\w\.]+)/i, /(twitter)(?:and| f.+e\/([\w\.]+))/i, /(chromium|instagram|snapchat)[\/ ]([-\w\.]+)/i],
            [ax, lx],
            [/\bgsa\/([\w\.]+) .*safari\//i],
            [lx, [ax, "GSA"]],
            [/musical_ly(?:.+app_?version\/|_)([\w\.]+)/i],
            [lx, [ax, "TikTok"]],
            [/headlesschrome(?:\/([\w\.]+)| )/i],
            [lx, [ax, Hx + " Headless"]],
            [/ wv\).+(chrome)\/([\w\.]+)/i],
            [
              [ax, Hx + " WebView"], lx
            ],
            [/droid.+ version\/([\w\.]+)\b.+(?:mobile safari|safari)/i],
            [lx, [ax, "Android " + Cx]],
            [/(chrome|omniweb|arora|[tizenoka]{5} ?browser)\/v?([\w\.]+)/i],
            [ax, lx],
            [/version\/([\w\.\,]+) .*mobile\/\w+ (safari)/i],
            [lx, [ax, "Mobile Safari"]],
            [/version\/([\w(\.|\,)]+) .*(mobile ?safari|safari)/i],
            [lx, ax],
            [/webkit.+?(mobile ?safari|safari)(\/[\w\.]+)/i],
            [ax, [lx, gp, {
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
            [ax, lx],
            [/(navigator|netscape\d?)\/([-\w\.]+)/i],
            [
              [ax, "Netscape"], lx
            ],
            [/(wolvic|librewolf)\/([\w\.]+)/i],
            [ax, lx],
            [/mobile vr; rv:([\w\.]+)\).+firefox/i],
            [lx, [ax, Bx + " Reality"]],
            [/ekiohf.+(flow)\/([\w\.]+)/i, /(swiftfox)/i, /(icedragon|iceweasel|camino|chimera|fennec|maemo browser|minimo|conkeror)[\/ ]?([\w\.\+]+)/i, /(seamonkey|k-meleon|icecat|iceape|firebird|phoenix|palemoon|basilisk|waterfox)\/([-\w\.]+)$/i, /(firefox)\/([\w\.]+)/i, /(mozilla)\/([\w\.]+) .+rv\:.+gecko\/\d+/i, /(amaya|dillo|doris|icab|ladybird|lynx|mosaic|netsurf|obigo|polaris|w3m|(?:go|ice|up)[\. ]?browser)[-\/ ]?v?([\w\.]+)/i, /\b(links) \(([\w\.]+)/i],
            [ax, [lx, /_/g, "."]],
            [/(cobalt)\/([\w\.]+)/i],
            [ax, [lx, /master.|lts./, ""]]
          ],
          cpu: [
            [/\b((amd|x|x86[-_]?|wow|win)64)\b/i],
            [
              [Ix, "amd64"]
            ],
            [/(ia32(?=;))/i, /\b((i[346]|x)86)(pc)?\b/i],
            [
              [Ix, "ia32"]
            ],
            [/\b(aarch64|arm(v?[89]e?l?|_?64))\b/i],
            [
              [Ix, "arm64"]
            ],
            [/\b(arm(v[67])?ht?n?[fl]p?)\b/i],
            [
              [Ix, "armhf"]
            ],
            [/( (ce|mobile); ppc;|\/[\w\.]+arm\b)/i],
            [
              [Ix, "arm"]
            ],
            [/((ppc|powerpc)(64)?)( mac|;|\))/i],
            [
              [Ix, /ower/, "", Ax]
            ],
            [/ sun4\w[;\)]/i],
            [
              [Ix, "sparc"]
            ],
            [/\b(avr32|ia64(?=;)|68k(?=\))|\barm(?=v([1-7]|[5-7]1)l?|;|eabi)|(irix|mips|sparc)(64)?\b|pa-risc)/i],
            [
              [Ix, Ax]
            ]
          ],
          device: [
            [/\b(sch-i[89]0\d|shw-m380s|sm-[ptx]\w{2,4}|gt-[pn]\d{2,4}|sgh-t8[56]9|nexus 10)/i],
            [sx, [Nx, Vx],
              [wx, dx]
            ],
            [/\b((?:s[cgp]h|gt|sm)-(?![lr])\w+|sc[g-]?[\d]+a?|galaxy nexus)/i, /samsung[- ]((?!sm-[lr])[-\w]+)/i, /sec-(sgh\w+)/i],
            [sx, [Nx, Vx],
              [wx, vx]
            ],
            [/(?:\/|\()(ip(?:hone|od)[\w, ]*)(?:\/|;)/i],
            [sx, [Nx, ox],
              [wx, vx]
            ],
            [/\((ipad);[-\w\),; ]+apple/i, /applecoremedia\/[\w\.]+ \((ipad)/i, /\b(ipad)\d\d?,\d\d?[;\]].+ios/i],
            [sx, [Nx, ox],
              [wx, dx]
            ],
            [/(macintosh);/i],
            [sx, [Nx, ox]],
            [/\b(sh-?[altvz]?\d\d[a-ekm]?)/i],
            [sx, [Nx, Mx],
              [wx, vx]
            ],
            [/\b((?:brt|eln|hey2?|gdi|jdn)-a?[lnw]09|(?:ag[rm]3?|jdn2|kob2)-a?[lw]0[09]hn)(?: bui|\)|;)/i],
            [sx, [Nx, Xx],
              [wx, dx]
            ],
            [/honor([-\w ]+)[;\)]/i],
            [sx, [Nx, Xx],
              [wx, vx]
            ],
            [/\b((?:ag[rs][2356]?k?|bah[234]?|bg[2o]|bt[kv]|cmr|cpn|db[ry]2?|jdn2|got|kob2?k?|mon|pce|scm|sht?|[tw]gr|vrd)-[ad]?[lw][0125][09]b?|605hw|bg2-u03|(?:gem|fdr|m2|ple|t1)-[7a]0[1-4][lu]|t1-a2[13][lw]|mediapad[\w\. ]*(?= bui|\)))\b(?!.+d\/s)/i],
            [sx, [Nx, yx],
              [wx, dx]
            ],
            [/(?:huawei)([-\w ]+)[;\)]/i, /\b(nexus 6p|\w{2,4}e?-[atu]?[ln][\dx][012359c][adn]?)\b(?!.+d\/s)/i],
            [sx, [Nx, yx],
              [wx, vx]
            ],
            [/oid[^\)]+; (2[\dbc]{4}(182|283|rp\w{2})[cgl]|m2105k81a?c)(?: bui|\))/i, /\b((?:red)?mi[-_ ]?pad[\w- ]*)(?: bui|\))/i],
            [
              [sx, /_/g, " "],
              [Nx, Sx],
              [wx, dx]
            ],
            [/\b(poco[\w ]+|m2\d{3}j\d\d[a-z]{2})(?: bui|\))/i, /\b; (\w+) build\/hm\1/i, /\b(hm[-_ ]?note?[_ ]?(?:\d\w)?) bui/i, /\b(redmi[\-_ ]?(?:note|k)?[\w_ ]+)(?: bui|\))/i, /oid[^\)]+; (m?[12][0-389][01]\w{3,6}[c-y])( bui|; wv|\))/i, /\b(mi[-_ ]?(?:a\d|one|one[_ ]plus|note lte|max|cc)?[_ ]?(?:\d?\w?)[_ ]?(?:plus|se|lite|pro)?)(?: bui|\))/i, / ([\w ]+) miui\/v?\d/i],
            [
              [sx, /_/g, " "],
              [Nx, Sx],
              [wx, vx]
            ],
            [/; (\w+) bui.+ oppo/i, /\b(cph[12]\d{3}|p(?:af|c[al]|d\w|e[ar])[mt]\d0|x9007|a101op)\b/i],
            [sx, [Nx, Ox],
              [wx, vx]
            ],
            [/\b(opd2(\d{3}a?))(?: bui|\))/i],
            [sx, [Nx, gp, {
                OnePlus: ["304", "403", "203"],
                "*": Ox
              }],
              [wx, dx]
            ],
            [/vivo (\w+)(?: bui|\))/i, /\b(v[12]\d{3}\w?[at])(?: bui|;)/i],
            [sx, [Nx, "Vivo"],
              [wx, vx]
            ],
            [/\b(rmx[1-3]\d{3})(?: bui|;|\))/i],
            [sx, [Nx, "Realme"],
              [wx, vx]
            ],
            [/\b(milestone|droid(?:[2-4x]| (?:bionic|x2|pro|razr))?:?( 4g)?)\b[\w ]+build\//i, /\bmot(?:orola)?[- ](\w*)/i, /((?:moto(?! 360)[\w\(\) ]+|xt\d{3,4}|nexus 6)(?= bui|\)))/i],
            [sx, [Nx, Qx],
              [wx, vx]
            ],
            [/\b(mz60\d|xoom[2 ]{0,2}) build\//i],
            [sx, [Nx, Qx],
              [wx, dx]
            ],
            [/((?=lg)?[vl]k\-?\d{3}) bui| 3\.[-\w; ]{10}lg?-([06cv9]{3,4})/i],
            [sx, [Nx, Dx],
              [wx, dx]
            ],
            [/(lm(?:-?f100[nv]?|-[\w\.]+)(?= bui|\))|nexus [45])/i, /\blg[-e;\/ ]+((?!browser|netcast|android tv|watch)\w+)/i, /\blg-?([\d\w]+) bui/i],
            [sx, [Nx, Dx],
              [wx, vx]
            ],
            [/(ideatab[-\w ]+|602lv|d-42a|a101lv|a2109a|a3500-hv|s[56]000|pb-6505[my]|tb-?x?\d{3,4}(?:f[cu]|xu|[av])|yt\d?-[jx]?\d+[lfmx])( bui|;|\)|\/)/i, /lenovo ?(b[68]0[08]0-?[hf]?|tab(?:[\w- ]+?)|tb[\w-]{6,7})( bui|;|\)|\/)/i],
            [sx, [Nx, "Lenovo"],
              [wx, dx]
            ],
            [/(nokia) (t[12][01])/i],
            [Nx, sx, [wx, dx]],
            [/(?:maemo|nokia).*(n900|lumia \d+|rm-\d+)/i, /nokia[-_ ]?(([-\w\. ]*))/i],
            [
              [sx, /_/g, " "],
              [wx, vx],
              [Nx, "Nokia"]
            ],
            [/(pixel (c|tablet))\b/i],
            [sx, [Nx, ex],
              [wx, dx]
            ],
            [/droid.+; (pixel[\daxl ]{0,6})(?: bui|\))/i],
            [sx, [Nx, ex],
              [wx, vx]
            ],
            [/droid.+; (a?\d[0-2]{2}so|[c-g]\d{4}|so[-gl]\w+|xq-a\w[4-7][12])(?= bui|\).+chrome\/(?![1-6]{0,1}\d\.))/i],
            [sx, [Nx, Gx],
              [wx, vx]
            ],
            [/sony tablet [ps]/i, /\b(?:sony)?sgp\w+(?: bui|\))/i],
            [
              [sx, "Xperia Tablet"],
              [Nx, Gx],
              [wx, dx]
            ],
            [/ (kb2005|in20[12]5|be20[12][59])\b/i, /(?:one)?(?:plus)? (a\d0\d\d)(?: b|\))/i],
            [sx, [Nx, Wx],
              [wx, vx]
            ],
            [/(alexa)webm/i, /(kf[a-z]{2}wi|aeo(?!bc)\w\w)( bui|\))/i, /(kf[a-z]+)( bui|\)).+silk\//i],
            [sx, [Nx, nx],
              [wx, dx]
            ],
            [/((?:sd|kf)[0349hijorstuw]+)( bui|\)).+silk\//i],
            [
              [sx, /(.+)/g, "Fire Phone $1"],
              [Nx, nx],
              [wx, vx]
            ],
            [/(playbook);[-\w\),; ]+(rim)/i],
            [sx, Nx, [wx, dx]],
            [/\b((?:bb[a-f]|st[hv])100-\d)/i, /\(bb10; (\w+)/i],
            [sx, [Nx, Tx],
              [wx, vx]
            ],
            [/(?:\b|asus_)(transfo[prime ]{4,10} \w+|eeepc|slider \w+|nexus 7|padfone|p00[cj])/i],
            [sx, [Nx, Lx],
              [wx, dx]
            ],
            [/ (z[bes]6[027][012][km][ls]|zenfone \d\w?)\b/i],
            [sx, [Nx, Lx],
              [wx, vx]
            ],
            [/(nexus 9)/i],
            [sx, [Nx, "HTC"],
              [wx, dx]
            ],
            [/(htc)[-;_ ]{1,2}([\w ]+(?=\)| bui)|\w+)/i, /(zte)[- ]([\w ]+?)(?: bui|\/|\))/i, /(alcatel|geeksphone|nexian|panasonic(?!(?:;|\.))|sony(?!-bra))[-_ ]?([-\w]*)/i],
            [Nx, [sx, /_/g, " "],
              [wx, vx]
            ],
            [/droid [\w\.]+; ((?:8[14]9[16]|9(?:0(?:48|60|8[01])|1(?:3[27]|66)|2(?:6[69]|9[56])|466))[gqswx])\w*(\)| bui)/i],
            [sx, [Nx, "TCL"],
              [wx, dx]
            ],
            [/(itel) ((\w+))/i],
            [
              [Nx, Ax], sx, [wx, gp, {
                tablet: ["p10001l", "w7001"],
                "*": "mobile"
              }]
            ],
            [/droid.+; ([ab][1-7]-?[0178a]\d\d?)/i],
            [sx, [Nx, "Acer"],
              [wx, dx]
            ],
            [/droid.+; (m[1-5] note) bui/i, /\bmz-([-\w]{2,})/i],
            [sx, [Nx, "Meizu"],
              [wx, vx]
            ],
            [/; ((?:power )?armor(?:[\w ]{0,8}))(?: bui|\))/i],
            [sx, [Nx, "Ulefone"],
              [wx, vx]
            ],
            [/; (energy ?\w+)(?: bui|\))/i, /; energizer ([\w ]+)(?: bui|\))/i],
            [sx, [Nx, "Energizer"],
              [wx, vx]
            ],
            [/; cat (b35);/i, /; (b15q?|s22 flip|s48c|s62 pro)(?: bui|\))/i],
            [sx, [Nx, "Cat"],
              [wx, vx]
            ],
            [/((?:new )?andromax[\w- ]+)(?: bui|\))/i],
            [sx, [Nx, "Smartfren"],
              [wx, vx]
            ],
            [/droid.+; (a(?:015|06[35]|142p?))/i],
            [sx, [Nx, "Nothing"],
              [wx, vx]
            ],
            [/; (x67 5g|tikeasy \w+|ac[1789]\d\w+)( b|\))/i, /archos ?(5|gamepad2?|([\w ]*[t1789]|hello) ?\d+[\w ]*)( b|\))/i],
            [sx, [Nx, "Archos"],
              [wx, dx]
            ],
            [/archos ([\w ]+)( b|\))/i, /; (ac[3-6]\d\w{2,8})( b|\))/i],
            [sx, [Nx, "Archos"],
              [wx, vx]
            ],
            [/(imo) (tab \w+)/i, /(infinix) (x1101b?)/i],
            [Nx, sx, [wx, dx]],
            [/(blackberry|benq|palm(?=\-)|sonyericsson|acer|asus(?! zenw)|dell|jolla|meizu|motorola|polytron|infinix|tecno|micromax|advan)[-_ ]?([-\w]*)/i, /; (hmd|imo) ([\w ]+?)(?: bui|\))/i, /(hp) ([\w ]+\w)/i, /(microsoft); (lumia[\w ]+)/i, /(lenovo)[-_ ]?([-\w ]+?)(?: bui|\)|\/)/i, /(oppo) ?([\w ]+) bui/i],
            [Nx, sx, [wx, vx]],
            [/(kobo)\s(ereader|touch)/i, /(hp).+(touchpad(?!.+tablet)|tablet)/i, /(kindle)\/([\w\.]+)/i, /(nook)[\w ]+build\/(\w+)/i, /(dell) (strea[kpr\d ]*[\dko])/i, /(le[- ]+pan)[- ]+(\w{1,9}) bui/i, /(trinity)[- ]*(t\d{3}) bui/i, /(gigaset)[- ]+(q\w{1,9}) bui/i, /(vodafone) ([\w ]+)(?:\)| bui)/i],
            [Nx, sx, [wx, dx]],
            [/(surface duo)/i],
            [sx, [Nx, Jx],
              [wx, dx]
            ],
            [/droid [\d\.]+; (fp\du?)(?: b|\))/i],
            [sx, [Nx, "Fairphone"],
              [wx, vx]
            ],
            [/(u304aa)/i],
            [sx, [Nx, "AT&T"],
              [wx, vx]
            ],
            [/\bsie-(\w*)/i],
            [sx, [Nx, "Siemens"],
              [wx, vx]
            ],
            [/\b(rct\w+) b/i],
            [sx, [Nx, "RCA"],
              [wx, dx]
            ],
            [/\b(venue[\d ]{2,7}) b/i],
            [sx, [Nx, "Dell"],
              [wx, dx]
            ],
            [/\b(q(?:mv|ta)\w+) b/i],
            [sx, [Nx, "Verizon"],
              [wx, dx]
            ],
            [/\b(?:barnes[& ]+noble |bn[rt])([\w\+ ]*) b/i],
            [sx, [Nx, "Barnes & Noble"],
              [wx, dx]
            ],
            [/\b(tm\d{3}\w+) b/i],
            [sx, [Nx, "NuVision"],
              [wx, dx]
            ],
            [/\b(k88) b/i],
            [sx, [Nx, "ZTE"],
              [wx, dx]
            ],
            [/\b(nx\d{3}j) b/i],
            [sx, [Nx, "ZTE"],
              [wx, vx]
            ],
            [/\b(gen\d{3}) b.+49h/i],
            [sx, [Nx, "Swiss"],
              [wx, vx]
            ],
            [/\b(zur\d{3}) b/i],
            [sx, [Nx, "Swiss"],
              [wx, dx]
            ],
            [/\b((zeki)?tb.*\b) b/i],
            [sx, [Nx, "Zeki"],
              [wx, dx]
            ],
            [/\b([yr]\d{2}) b/i, /\b(dragon[- ]+touch |dt)(\w{5}) b/i],
            [
              [Nx, "Dragon Touch"], sx, [wx, dx]
            ],
            [/\b(ns-?\w{0,9}) b/i],
            [sx, [Nx, "Insignia"],
              [wx, dx]
            ],
            [/\b((nxa|next)-?\w{0,9}) b/i],
            [sx, [Nx, "NextBook"],
              [wx, dx]
            ],
            [/\b(xtreme\_)?(v(1[045]|2[015]|[3469]0|7[05])) b/i],
            [
              [Nx, "Voice"], sx, [wx, vx]
            ],
            [/\b(lvtel\-)?(v1[12]) b/i],
            [
              [Nx, "LvTel"], sx, [wx, vx]
            ],
            [/\b(ph-1) /i],
            [sx, [Nx, "Essential"],
              [wx, vx]
            ],
            [/\b(v(100md|700na|7011|917g).*\b) b/i],
            [sx, [Nx, "Envizen"],
              [wx, dx]
            ],
            [/\b(trio[-\w\. ]+) b/i],
            [sx, [Nx, "MachSpeed"],
              [wx, dx]
            ],
            [/\btu_(1491) b/i],
            [sx, [Nx, "Rotor"],
              [wx, dx]
            ],
            [/((?:tegranote|shield t(?!.+d tv))[\w- ]*?)(?: b|\))/i],
            [sx, [Nx, Kx],
              [wx, dx]
            ],
            [/(sprint) (\w+)/i],
            [Nx, sx, [wx, vx]],
            [/(kin\.[onetw]{3})/i],
            [
              [sx, /\./g, " "],
              [Nx, Jx],
              [wx, vx]
            ],
            [/droid.+; (cc6666?|et5[16]|mc[239][23]x?|vc8[03]x?)\)/i],
            [sx, [Nx, ux],
              [wx, dx]
            ],
            [/droid.+; (ec30|ps20|tc[2-8]\d[kx])\)/i],
            [sx, [Nx, ux],
              [wx, vx]
            ],
            [/smart-tv.+(samsung)/i],
            [Nx, [wx, Yx]],
            [/hbbtv.+maple;(\d+)/i],
            [
              [sx, /^/, "SmartTV"],
              [Nx, Vx],
              [wx, Yx]
            ],
            [/(nux; netcast.+smarttv|lg (netcast\.tv-201\d|android tv))/i],
            [
              [Nx, Dx],
              [wx, Yx]
            ],
            [/(apple) ?tv/i],
            [Nx, [sx, ox + " TV"],
              [wx, Yx]
            ],
            [/crkey/i],
            [
              [sx, Hx + "cast"],
              [Nx, ex],
              [wx, Yx]
            ],
            [/droid.+aft(\w+)( bui|\))/i],
            [sx, [Nx, nx],
              [wx, Yx]
            ],
            [/(shield \w+ tv)/i],
            [sx, [Nx, Kx],
              [wx, Yx]
            ],
            [/\(dtv[\);].+(aquos)/i, /(aquos-tv[\w ]+)\)/i],
            [sx, [Nx, Mx],
              [wx, Yx]
            ],
            [/(bravia[\w ]+)( bui|\))/i],
            [sx, [Nx, Gx],
              [wx, Yx]
            ],
            [/(mi(tv|box)-?\w+) bui/i],
            [sx, [Nx, Sx],
              [wx, Yx]
            ],
            [/Hbbtv.*(technisat) (.*);/i],
            [Nx, sx, [wx, Yx]],
            [/\b(roku)[\dx]*[\)\/]((?:dvp-)?[\d\.]*)/i, /hbbtv\/\d+\.\d+\.\d+ +\([\w\+ ]*; *([\w\d][^;]*);([^;]*)/i],
            [
              [Nx, xp],
              [sx, xp],
              [wx, Yx]
            ],
            [/droid.+; ([\w- ]+) (?:android tv|smart[- ]?tv)/i],
            [sx, [wx, Yx]],
            [/\b(android tv|smart[- ]?tv|opera tv|tv; rv:)\b/i],
            [
              [wx, Yx]
            ],
            [/(ouya)/i, /(nintendo) ([wids3utch]+)/i],
            [Nx, sx, [wx, cx]],
            [/droid.+; (shield)( bui|\))/i],
            [sx, [Nx, Kx],
              [wx, cx]
            ],
            [/(playstation \w+)/i],
            [sx, [Nx, Gx],
              [wx, cx]
            ],
            [/\b(xbox(?: one)?(?!; xbox))[\); ]/i],
            [sx, [Nx, Jx],
              [wx, cx]
            ],
            [/\b(sm-[lr]\d\d[0156][fnuw]?s?|gear live)\b/i],
            [sx, [Nx, Vx],
              [wx, qx]
            ],
            [/((pebble))app/i, /(asus|google|lg|oppo) ((pixel |zen)?watch[\w ]*)( bui|\))/i],
            [Nx, sx, [wx, qx]],
            [/(ow(?:19|20)?we?[1-3]{1,3})/i],
            [sx, [Nx, Ox],
              [wx, qx]
            ],
            [/(watch)(?: ?os[,\/]|\d,\d\/)[\d\.]+/i],
            [sx, [Nx, ox],
              [wx, qx]
            ],
            [/(opwwe\d{3})/i],
            [sx, [Nx, Wx],
              [wx, qx]
            ],
            [/(moto 360)/i],
            [sx, [Nx, Qx],
              [wx, qx]
            ],
            [/(smartwatch 3)/i],
            [sx, [Nx, Gx],
              [wx, qx]
            ],
            [/(g watch r)/i],
            [sx, [Nx, Dx],
              [wx, qx]
            ],
            [/droid.+; (wt63?0{2,3})\)/i],
            [sx, [Nx, ux],
              [wx, qx]
            ],
            [/droid.+; (glass) \d/i],
            [sx, [Nx, ex],
              [wx, qx]
            ],
            [/(pico) (4|neo3(?: link|pro)?)/i],
            [Nx, sx, [wx, qx]],
            [/; (quest( \d| pro)?)/i],
            [sx, [Nx, ix],
              [wx, qx]
            ],
            [/(tesla)(?: qtcarbrowser|\/[-\w\.]+)/i],
            [Nx, [wx, hx]],
            [/(aeobc)\b/i],
            [sx, [Nx, nx],
              [wx, hx]
            ],
            [/(homepod).+mac os/i],
            [sx, [Nx, ox],
              [wx, hx]
            ],
            [/windows iot/i],
            [
              [wx, hx]
            ],
            [/droid .+?; ([^;]+?)(?: bui|; wv\)|\) applew).+? mobile safari/i],
            [sx, [wx, vx]],
            [/droid .+?; ([^;]+?)(?: bui|\) applew).+?(?! mobile) safari/i],
            [sx, [wx, dx]],
            [/\b((tablet|tab)[;\/]|focus\/\d(?!.+mobile))/i],
            [
              [wx, dx]
            ],
            [/(phone|mobile(?:[;\/]| [ \w\/\.]*safari)|pda(?=.+windows ce))/i],
            [
              [wx, vx]
            ],
            [/droid .+?; ([\w\. -]+)( bui|\))/i],
            [sx, [Nx, "Generic"]]
          ],
          engine: [
            [/windows.+ edge\/([\w\.]+)/i],
            [lx, [ax, "EdgeHTML"]],
            [/(arkweb)\/([\w\.]+)/i],
            [ax, lx],
            [/webkit\/537\.36.+chrome\/(?!27)([\w\.]+)/i],
            [lx, [ax, "Blink"]],
            [/(presto)\/([\w\.]+)/i, /(webkit|trident|netfront|netsurf|amaya|lynx|w3m|goanna|servo)\/([\w\.]+)/i, /ekioh(flow)\/([\w\.]+)/i, /(khtml|tasman|links)[\/ ]\(?([\w\.]+)/i, /(icab)[\/ ]([23]\.[\d\.]+)/i, /\b(libweb)/i],
            [ax, lx],
            [/ladybird\//i],
            [
              [ax, "LibWeb"]
            ],
            [/rv\:([\w\.]{1,9})\b.+(gecko)/i],
            [lx, ax]
          ],
          os: [
            [/microsoft (windows) (vista|xp)/i],
            [ax, lx],
            [/(windows (?:phone(?: os)?|mobile|iot))[\/ ]?([\d\.\w ]*)/i],
            [ax, [lx, gp, Zp]],
            [/windows nt 6\.2; (arm)/i, /windows[\/ ]([ntce\d\. ]+\w)(?!.+xbox)/i, /(?:win(?=3|9|n)|win 9x )([nt\d\.]+)/i],
            [
              [lx, gp, Zp],
              [ax, "Windows"]
            ],
            [/[adehimnop]{4,7}\b(?:.*os ([\w]+) like mac|; opera)/i, /(?:ios;fbsv\/|iphone.+ios[\/ ])([\d\.]+)/i, /cfnetwork\/.+darwin/i],
            [
              [lx, /_/g, "."],
              [ax, "iOS"]
            ],
            [/(mac os x) ?([\w\. ]*)/i, /(macintosh|mac_powerpc\b)(?!.+haiku)/i],
            [
              [ax, mx],
              [lx, /_/g, "."]
            ],
            [/droid ([\w\.]+)\b.+(android[- ]x86|harmonyos)/i],
            [lx, ax],
            [/(ubuntu) ([\w\.]+) like android/i],
            [
              [ax, /(.+)/, "$1 Touch"], lx
            ],
            [/(android|bada|blackberry|kaios|maemo|meego|openharmony|qnx|rim tablet os|sailfish|series40|symbian|tizen|webos)\w*[-\/; ]?([\d\.]*)/i],
            [ax, lx],
            [/\(bb(10);/i],
            [lx, [ax, Tx]],
            [/(?:symbian ?os|symbos|s60(?=;)|series ?60)[-\/ ]?([\w\.]*)/i],
            [lx, [ax, "Symbian"]],
            [/mozilla\/[\d\.]+ \((?:mobile|tablet|tv|mobile; [\w ]+); rv:.+ gecko\/([\w\.]+)/i],
            [lx, [ax, Bx + " OS"]],
            [/web0s;.+rt(tv)/i, /\b(?:hp)?wos(?:browser)?\/([\w\.]+)/i],
            [lx, [ax, "webOS"]],
            [/watch(?: ?os[,\/]|\d,\d\/)([\d\.]+)/i],
            [lx, [ax, "watchOS"]],
            [/crkey\/([\d\.]+)/i],
            [lx, [ax, Hx + "cast"]],
            [/(cros) [\w]+(?:\)| ([\w\.]+)\b)/i],
            [
              [ax, rx], lx
            ],
            [/panasonic;(viera)/i, /(netrange)mmh/i, /(nettv)\/(\d+\.[\w\.]+)/i, /(nintendo|playstation) ([wids345portablevuch]+)/i, /(xbox); +xbox ([^\);]+)/i, /\b(joli|palm)\b ?(?:os)?\/?([\w\.]*)/i, /(mint)[\/\(\) ]?(\w*)/i, /(mageia|vectorlinux)[; ]/i, /([kxln]?ubuntu|debian|suse|opensuse|gentoo|arch(?= linux)|slackware|fedora|mandriva|centos|pclinuxos|red ?hat|zenwalk|linpus|raspbian|plan 9|minix|risc os|contiki|deepin|manjaro|elementary os|sabayon|linspire)(?: gnu\/linux)?(?: enterprise)?(?:[- ]linux)?(?:-gnu)?[-\/ ]?(?!chrom|package)([-\w\.]*)/i, /(hurd|linux)(?: arm\w*| x86\w*| ?)([\w\.]*)/i, /(gnu) ?([\w\.]*)/i, /\b([-frentopcghs]{0,5}bsd|dragonfly)[\/ ]?(?!amd|[ix346]{1,2}86)([\w\.]*)/i, /(haiku) (\w+)/i],
            [ax, lx],
            [/(sunos) ?([\w\.\d]*)/i],
            [
              [ax, "Solaris"], lx
            ],
            [/((?:open)?solaris)[-\/ ]?([\w\.]*)/i, /(aix) ((\d)(?=\.|\)| )[\w\.])*/i, /\b(beos|os\/2|amigaos|morphos|openvms|fuchsia|hp-ux|serenityos)/i, /(unix) ?([\w\.]*)/i],
            [ax, lx]
          ]
        },
        Up = function(xx, px) {
          if (typeof xx === fx && (px = xx, xx = Ux), !(this instanceof Up)) return new Up(xx, px).getResult();
          var gx = typeof Px !== Fx && Px.navigator ? Px.navigator : Ux,
            Zx = xx || (gx && gx.userAgent ? gx.userAgent : ""),
            cx = gx && gx.userAgentData ? gx.userAgentData : Ux,
            Yx = px ? function(xx, px) {
              var gx = {};
              for (var Zx in xx) px[Zx] && px[Zx].length % 2 === 0 ? gx[Zx] = px[Zx].concat(xx[Zx]) : gx[Zx] = xx[Zx];
              return gx
            }(Pp, px) : Pp,
            qx = gx && gx.userAgent == Zx;
          return this.getBrowser = function() {
            var xx, px = {};
            return px[ax] = Ux, px[lx] = Ux, pp.call(px, Zx, Yx.browser), px[kx] = typeof(xx = px[lx]) === zx ? xx.replace(/[^\d\.]/g, "").split(".")[0] : Ux, qx && gx && gx.brave && typeof gx.brave.isBrave == bx && (px[ax] = "Brave"), px
          }, this.getCPU = function() {
            var xx = {};
            return xx[Ix] = Ux, pp.call(xx, Zx, Yx.cpu), xx
          }, this.getDevice = function() {
            var xx = {};
            return xx[Nx] = Ux, xx[sx] = Ux, xx[wx] = Ux, pp.call(xx, Zx, Yx.device), qx && !xx[wx] && cx && cx.mobile && (xx[wx] = vx), qx && "Macintosh" == xx[sx] && gx && typeof gx.standalone !== Fx && gx.maxTouchPoints && gx.maxTouchPoints > 2 && (xx[sx] = "iPad", xx[wx] = dx), xx
          }, this.uN = function() {
            var xx = {};
            return xx[ax] = Ux, xx[lx] = Ux, pp.call(xx, Zx, Yx.engine), xx
          }, this.getOS = function() {
            var xx = {};
            return xx[ax] = Ux, xx[lx] = Ux, pp.call(xx, Zx, Yx.os), qx && !xx[ax] && cx && cx.platform && "Unknown" != cx.platform && (xx[ax] = cx.platform.replace(/chrome os/i, rx).replace(/macos/i, mx)), xx
          }, this.getResult = function() {
            return {
              ua: this.getUA(),
              browser: this.getBrowser(),
              engine: this.uN(),
              os: this.getOS(),
              device: this.getDevice(),
              cpu: this.getCPU()
            }
          }, this.getUA = function() {
            return Zx
          }, this.setUA = function(xx) {
            return Zx = typeof xx === zx && xx.length > 500 ? xp(xx, 500) : xx, this
          }, this.setUA(Zx), this
        };
      Up.VERSION = "1.0.41", Up.BROWSER = jx([ax, lx, kx]), Up.CPU = jx([Ix]), Up.DEVICE = jx([sx, Nx, wx, cx, vx, Yx, dx, qx, hx]), Up.ENGINE = Up.OS = jx([ax, lx]), typeof px !== Fx ? (xx.exports && (px = xx.exports = Up), px.UAParser = Up) : gx.amdO ? (Zx = function() {
        return Up
      }.call(px, gx, px, xx)) === Ux || (xx.exports = Zx) : typeof Px !== Fx && (Px.UAParser = Up);
      var bp = typeof Px !== Fx && (Px.jQuery || Px.Zepto);
      if (bp && !bp.ua) {
        var Fp = new Up;
        bp.ua = Fp.getResult(), bp.ua.get = function() {
          return Fp.getUA()
        }, bp.ua.set = function(xx) {
          Fp.setUA(xx);
          var px = Fp.getResult();
          for (var gx in px) bp.ua[gx] = px[gx]
        }
      }
    }("object" === typeof window ? window : this)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);