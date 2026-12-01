export const id = 273;
export const ids = [273];
export const modules = {
  39456: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(39463);
    class Kx {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Kx.Instances = [], Kx.OnEnginesDisposedObservable = new rx.c, Kx._LastCreatedScene = null, Kx.UseFallbackTexture = !0, Kx.FallbackTexture = ""
  },
  41062: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(41066);
    const Kx = (xx, Hx, Ox) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : Ox && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(Hx) : null;
    class hx {
      static DeepCopy(xx, Hx, Ox, hx) {
        let cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Jx = function(xx) {
          const Hx = [];
          do {
            const Ox = Object.getOwnPropertyNames(xx);
            for (const xx of Ox) - 1 === Hx.indexOf(xx) && Hx.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return Hx
        }(xx);
        for (const Sx of Jx) {
          if ("_" === Sx[0] && (!hx || -1 === hx.indexOf(Sx))) continue;
          if (Sx.endsWith("Observable")) continue;
          if (Ox && -1 !== Ox.indexOf(Sx)) continue;
          const Jx = xx[Sx],
            Dx = typeof Jx;
          if ("function" !== Dx) try {
            if ("object" === Dx)
              if (Jx instanceof Uint8Array) Hx[Sx] = Uint8Array.from(Jx);
              else if (Jx instanceof Array) {
              if (Hx[Sx] = [], Jx.length > 0)
                if ("object" == typeof Jx[0])
                  for (let xx = 0; xx < Jx.length; xx++) {
                    const Ox = Kx(Jx[xx], Hx, cx); - 1 === Hx[Sx].indexOf(Ox) && Hx[Sx].push(Ox)
                  } else Hx[Sx] = Jx.slice(0)
            } else Hx[Sx] = Kx(Jx, Hx, cx);
            else Hx[Sx] = Jx
          } catch (tx) {
            rx.d.Warn(tx.message)
          }
        }
      }
    }
  },
  40270: (xx, Hx, Ox) => {
    function rx() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (xx => {
        const Hx = 16 * Math.random() | 0;
        return ("x" === xx ? Hx : 3 & Hx | 8).toString(16)
      }))
    }
    Ox.d(Hx, {
      d: () => rx
    })
  },
  41066: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      static _CheckLimit(xx, Hx) {
        let Ox = rx._LogLimitOutputs[xx];
        return Ox ? Ox.current++ : (Ox = {
          limit: Hx,
          current: 1
        }, rx._LogLimitOutputs[xx] = Ox), Ox.current <= Ox.limit
      }
      static _GenerateLimitMessage(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ox = rx._LogLimitOutputs[xx];
        if (!Ox || !rx.MessageLimitReached) return;
        const Kx = this._Levels[Hx];
        Ox.current === Ox.limit && rx[Kx.name](rx.MessageLimitReached.replace(/%LIMIT%/g, "" + Ox.limit).replace(/%TYPE%/g, Kx.name ?? ""))
      }
      static _AddLogEntry(xx) {
        rx._LogCache = xx + rx._LogCache, rx.OnNewCacheEntry && rx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const Hx = xx => xx < 10 ? "0" + xx : "" + xx,
          Ox = new Date;
        return "[" + Hx(Ox.getHours()) + ":" + Hx(Ox.getMinutes()) + ":" + Hx(Ox.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, Hx) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = Array.isArray(Hx) ? Hx[0] : Hx;
        if (void 0 !== Ox && !rx._CheckLimit(Kx, Ox)) return;
        const hx = rx._FormatMessage(Kx),
          cx = this._Levels[xx],
          Jx = Array.isArray(Hx) ? Hx.slice(1) : [];
        cx.logFunc && cx.logFunc("BJS - " + hx, ...Jx);
        const tx = `<div style='color:${cx.color}'>${hx}</div><br>`;
        rx._AddLogEntry(tx), rx._GenerateLimitMessage(Kx, xx)
      }
      static get LogCache() {
        return rx._LogCache
      }
      static ClearLogCache() {
        rx._LogCache = "", rx._LogLimitOutputs = {}, rx.errorsCount = 0
      }
      static set LogLevels(xx) {
        rx.Log = rx._LogDisabled, rx.Warn = rx._LogDisabled, rx.Error = rx._LogDisabled;
        const Hx = [rx.MessageLogLevel, rx.WarningLogLevel, rx.ErrorLogLevel];
        for (const Ox of Hx)
          if ((xx & Ox) === Ox) {
            const xx = this._Levels[Ox];
            rx[xx.name] = rx._LogEnabled.bind(rx, Ox)
          }
      }
    }
    rx.NoneLogLevel = 0, rx.MessageLogLevel = 1, rx.WarningLogLevel = 2, rx.ErrorLogLevel = 4, rx.AllLogLevel = 7, rx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", rx._LogCache = "", rx._LogLimitOutputs = {}, rx._Levels = [{}, {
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
    }], rx.errorsCount = 0, rx.Log = rx._LogEnabled.bind(rx, rx.MessageLogLevel), rx.Warn = rx._LogEnabled.bind(rx, rx.WarningLogLevel), rx.Error = rx._LogEnabled.bind(rx, rx.ErrorLogLevel)
  },
  39463: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    const rx = "undefined" !== typeof WeakRef;
    class Kx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(xx, Hx, Ox, rx)
      }
      initialize(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = xx, this.skipNextObservers = Hx, this.target = Ox, this.currentTarget = rx, this
      }
    }
    class hx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = xx, this.mask = Hx, this.scope = Ox, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(xx)
      }
    }
    class cx {
      static FromPromise(xx, Hx) {
        const Ox = new cx;
        return xx.then((xx => {
          Ox.notifyObservers(xx)
        })).catch((xx => {
          if (!Hx) throw xx;
          Hx.notifyObservers(xx)
        })), Ox
      }
      get observers() {
        return this._observers
      }
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Hx, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Kx(0), xx && (this._onObserverAdded = xx)
      }
      add(xx) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ox = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!xx) return null;
        const Kx = new hx(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Kx.unregisterOnNextCall = Ox, Hx ? this._observers.unshift(Kx) : this._observers.push(Kx), this._onObserverAdded && this._onObserverAdded(Kx), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Kx, this._lastNotifiedValue);
        const cx = rx ? new WeakRef(this) : {
          deref: () => this
        };
        return Kx._remove = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Hx = cx.deref();
          Hx && (xx ? Hx.remove(Kx) : Hx._remove(Kx))
        }, Kx
      }
      addOnce(xx) {
        return this.add(xx, void 0, void 0, void 0, !0)
      }
      remove(xx) {
        if (!xx) return !1;
        xx._remove = null;
        return -1 !== this._observers.indexOf(xx) && (this._deferUnregister(xx), !0)
      }
      removeCallback(xx, Hx) {
        for (let Ox = 0; Ox < this._observers.length; Ox++) {
          const rx = this._observers[Ox];
          if (!rx._willBeUnregistered && (rx.callback === xx && (!Hx || Hx === rx.scope))) return this._deferUnregister(rx), !0
        }
        return !1
      }
      _deferUnregister(xx) {
        xx._willBeUnregistered || (this._numObserversMarkedAsDeleted++, xx.unregisterOnNextCall = !1, xx._willBeUnregistered = !0, setTimeout((() => {
          this._remove(xx)
        }), 0))
      }
      _remove(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!xx) return !1;
        const Ox = this._observers.indexOf(xx);
        return -1 !== Ox && (Hx && this._numObserversMarkedAsDeleted--, this._observers.splice(Ox, 1), !0)
      }
      makeObserverTopPriority(xx) {
        this._remove(xx, !1), this._observers.unshift(xx)
      }
      makeObserverBottomPriority(xx) {
        this._remove(xx, !1), this._observers.push(xx)
      }
      notifyObservers(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0,
          Kx = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = xx), !this._observers.length) return !0;
        const hx = this._eventState;
        hx.mask = Hx, hx.target = Ox, hx.currentTarget = rx, hx.skipNextObservers = !1, hx.lastReturnValue = xx, hx.userInfo = Kx;
        for (const cx of this._observers)
          if (!cx._willBeUnregistered && (cx.mask & Hx && (cx.unregisterOnNextCall && this._deferUnregister(cx), cx.scope ? hx.lastReturnValue = cx.callback.apply(cx.scope, [xx, hx]) : hx.lastReturnValue = cx.callback(xx, hx)), hx.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Hx), xx._willBeUnregistered) return;
        const rx = this._eventState;
        rx.mask = Ox, rx.skipNextObservers = !1, xx.unregisterOnNextCall && this._deferUnregister(xx), xx.callback(Hx, rx)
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
        const xx = new cx;
        return xx._observers = this._observers.slice(0), xx
      }
      hasSpecificMask() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Hx of this._observers)
          if (Hx.mask & xx || Hx.mask === xx) return !0;
        return !1
      }
    }
  },
  65459: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      AsyncLoop: () => rx.d,
      RegisterTools: () => rx.g,
      Tools: () => rx.h,
      className: () => rx.j
    });
    var rx = Ox(42853);
    (0, rx.g)()
  },
  39478: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      f: () => Kx
    });
    const rx = {};

    function Kx(xx, Hx) {
      rx[xx] = Hx
    }

    function hx(xx) {
      return rx[xx]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);