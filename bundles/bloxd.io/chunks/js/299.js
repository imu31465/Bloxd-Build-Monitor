export const id = 299;
export const ids = [299];
export const modules = {
  40687: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(40693);
    class Px {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Px.Instances = [], Px.OnEnginesDisposedObservable = new Zx.d, Px._LastCreatedScene = null, Px.UseFallbackTexture = !0, Px.FallbackTexture = ""
  },
  42396: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(42401);
    const Px = (xx, px, gx) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : gx && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(px) : null;
    class Ux {
      static DeepCopy(xx, px, gx, Ux) {
        let bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Fx = function(xx) {
          const px = [];
          do {
            const gx = Object.getOwnPropertyNames(xx);
            for (const xx of gx) - 1 === px.indexOf(xx) && px.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return px
        }(xx);
        for (const zx of Fx) {
          if ("_" === zx[0] && (!Ux || -1 === Ux.indexOf(zx))) continue;
          if (zx.endsWith("Observable")) continue;
          if (gx && -1 !== gx.indexOf(zx)) continue;
          const Fx = xx[zx],
            kx = typeof Fx;
          if ("function" !== kx) try {
            if ("object" === kx)
              if (Fx instanceof Uint8Array) px[zx] = Uint8Array.from(Fx);
              else if (Fx instanceof Array) {
              if (px[zx] = [], Fx.length > 0)
                if ("object" == typeof Fx[0])
                  for (let xx = 0; xx < Fx.length; xx++) {
                    const gx = Px(Fx[xx], px, bx); - 1 === px[zx].indexOf(gx) && px[zx].push(gx)
                  } else px[zx] = Fx.slice(0)
            } else px[zx] = Px(Fx, px, bx);
            else px[zx] = Fx
          } catch (fx) {
            Zx.c.Warn(fx.message)
          }
        }
      }
    }
  },
  41539: (xx, px, gx) => {
    function Zx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const px = 16 * Math.random() | 0;
        return ("x" === xx ? px : 3 & px | 8).toString(16)
      }))
    }
    gx.d(px, {
      d: () => Zx
    })
  },
  42401: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      static _CheckLimit(xx, px) {
        let gx = Zx._LogLimitOutputs[xx];
        return gx ? gx.current++ : (gx = {
          limit: px,
          current: 1
        }, Zx._LogLimitOutputs[xx] = gx), gx.current <= gx.limit
      }
      static _GenerateLimitMessage(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const gx = Zx._LogLimitOutputs[xx];
        if (!gx || !Zx.MessageLimitReached) return;
        const Px = this._Levels[px];
        gx.current === gx.limit && Zx[Px.name](Zx.MessageLimitReached.replace(/%LIMIT%/g, "" + gx.limit).replace(/%TYPE%/g, Px.name ?? ""))
      }
      static _AddLogEntry(xx) {
        Zx._LogCache = xx + Zx._LogCache, Zx.OnNewCacheEntry && Zx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const px = xx => xx < 10 ? "0" + xx : "" + xx,
          gx = new Date;
        return "[" + px(gx.getHours()) + ":" + px(gx.getMinutes()) + ":" + px(gx.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, px) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Px = Array.isArray(px) ? px[0] : px;
        if (void 0 !== gx && !Zx._CheckLimit(Px, gx)) return;
        const Ux = Zx._FormatMessage(Px),
          bx = this._Levels[xx],
          Fx = Array.isArray(px) ? px.slice(1) : [];
        bx.logFunc && bx.logFunc("BJS - " + Ux, ...Fx);
        const fx = `<div style='color:${bx.color}'>${Ux}</div><br>`;
        Zx._AddLogEntry(fx), Zx._GenerateLimitMessage(Px, xx)
      }
      static get LogCache() {
        return Zx._LogCache
      }
      static ClearLogCache() {
        Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx.errorsCount = 0
      }
      static set LogLevels(xx) {
        Zx.Log = Zx._LogDisabled, Zx.Warn = Zx._LogDisabled, Zx.Error = Zx._LogDisabled;
        const px = [Zx.MessageLogLevel, Zx.WarningLogLevel, Zx.ErrorLogLevel];
        for (const gx of px)
          if ((xx & gx) === gx) {
            const xx = this._Levels[gx];
            Zx[xx.name] = Zx._LogEnabled.bind(Zx, gx)
          }
      }
    }
    Zx.NoneLogLevel = 0, Zx.MessageLogLevel = 1, Zx.WarningLogLevel = 2, Zx.ErrorLogLevel = 4, Zx.AllLogLevel = 7, Zx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx._Levels = [{}, {
      color: "white",
      logFunc: console.log,
      name: "Log"
    }, {
      color: "orange",
      logFunc: console.warn,
      name: "Warn"
    }, {}, {
      color: "red",
      logFunc: console.error,
      name: "Error"
    }], Zx.errorsCount = 0, Zx.Log = Zx._LogEnabled.bind(Zx, Zx.MessageLogLevel), Zx.Warn = Zx._LogEnabled.bind(Zx, Zx.WarningLogLevel), Zx.Error = Zx._LogEnabled.bind(Zx, Zx.ErrorLogLevel)
  },
  40693: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx
    });
    const Zx = "undefined" !== typeof WeakRef;
    class Px {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(xx, px, gx, Zx)
      }
      initialize(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = xx, this.skipNextObservers = px, this.target = gx, this.currentTarget = Zx, this
      }
    }
    class Ux {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = xx, this.mask = px, this.scope = gx, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(xx)
      }
    }
    class bx {
      static FromPromise(xx, px) {
        const gx = new bx;
        return xx.then((xx => {
          gx.notifyObservers(xx)
        })).catch((xx => {
          if (!px) throw xx;
          px.notifyObservers(xx)
        })), gx
      }
      get observers() {
        return this._observers
      }
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = px, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Px(0), xx && (this._onObserverAdded = xx)
      }
      add(xx) {
        let px = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          gx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!xx) return null;
        const Px = new Ux(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Px.unregisterOnNextCall = gx, px ? this._observers.unshift(Px) : this._observers.push(Px), this._onObserverAdded && this._onObserverAdded(Px), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Px, this._lastNotifiedValue);
        const bx = Zx ? new WeakRef(this) : {
          deref: () => this
        };
        return Px._remove = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const px = bx.deref();
          px && (xx ? px.remove(Px) : px._remove(Px))
        }, Px
      }
      addOnce(xx) {
        return this.add(xx, void 0, void 0, void 0, !0)
      }
      remove(xx) {
        if (!xx) return !1;
        xx._remove = null;
        return -1 !== this._observers.indexOf(xx) && (this._deferUnregister(xx), !0)
      }
      removeCallback(xx, px) {
        for (let gx = 0; gx < this._observers.length; gx++) {
          const Zx = this._observers[gx];
          if (!Zx._willBeUnregistered && (Zx.callback === xx && (!px || px === Zx.scope))) return this._deferUnregister(Zx), !0
        }
        return !1
      }
      _deferUnregister(xx) {
        xx._willBeUnregistered || (this._numObserversMarkedAsDeleted++, xx.unregisterOnNextCall = !1, xx._willBeUnregistered = !0, setTimeout((() => {
          this._remove(xx)
        }), 0))
      }
      _remove(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!xx) return !1;
        const gx = this._observers.indexOf(xx);
        return -1 !== gx && (px && this._numObserversMarkedAsDeleted--, this._observers.splice(gx, 1), !0)
      }
      makeObserverTopPriority(xx) {
        this._remove(xx, !1), this._observers.unshift(xx)
      }
      makeObserverBottomPriority(xx) {
        this._remove(xx, !1), this._observers.push(xx)
      }
      notifyObservers(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          Px = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = xx), !this._observers.length) return !0;
        const Ux = this._eventState;
        Ux.mask = px, Ux.target = gx, Ux.currentTarget = Zx, Ux.skipNextObservers = !1, Ux.lastReturnValue = xx, Ux.userInfo = Px;
        for (const bx of this._observers)
          if (!bx._willBeUnregistered && (bx.mask & px && (bx.unregisterOnNextCall && this._deferUnregister(bx), bx.scope ? Ux.lastReturnValue = bx.callback.apply(bx.scope, [xx, Ux]) : Ux.lastReturnValue = bx.callback(xx, Ux)), Ux.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = px), xx._willBeUnregistered) return;
        const Zx = this._eventState;
        Zx.mask = gx, Zx.skipNextObservers = !1, xx.unregisterOnNextCall && this._deferUnregister(xx), xx.callback(px, Zx)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const xx = this._observers.pop();
          xx && (xx._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const xx = new bx;
        return xx._observers = this._observers.slice(0), xx
      }
      hasSpecificMask() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const px of this._observers)
          if (px.mask & xx || px.mask === xx) return !0;
        return !1
      }
    }
  },
  67602: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      AsyncLoop: () => Zx.c,
      RegisterTools: () => Zx.d,
      Tools: () => Zx.e,
      className: () => Zx.h
    });
    var Zx = gx(44214);
    (0, Zx.d)()
  },
  40711: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => Px
    });
    const Zx = {};

    function Px(xx, px) {
      Zx[xx] = px
    }

    function Ux(xx) {
      return Zx[xx]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);