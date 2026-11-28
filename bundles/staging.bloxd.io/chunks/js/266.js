export const id = 266;
export const ids = [266];
export const modules = {
  38570: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(38578);
    class qt {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    qt.Instances = [], qt.OnEnginesDisposedObservable = new dt.d, qt._LastCreatedScene = null, qt.UseFallbackTexture = !0, qt.FallbackTexture = ""
  },
  40185: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(40187);
    const qt = (tt, jt, bt) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : bt && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(jt) : null;
    class Kt {
      static DeepCopy(tt, jt, bt, Kt) {
        let Wt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Dt = function(tt) {
          const jt = [];
          do {
            const bt = Object.getOwnPropertyNames(tt);
            for (const tt of bt) - 1 === jt.indexOf(tt) && jt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return jt
        }(tt);
        for (const Ct of Dt) {
          if ("_" === Ct[0] && (!Kt || -1 === Kt.indexOf(Ct))) continue;
          if (Ct.endsWith("Observable")) continue;
          if (bt && -1 !== bt.indexOf(Ct)) continue;
          const Dt = tt[Ct],
            Jt = typeof Dt;
          if ("function" !== Jt) try {
            if ("object" === Jt)
              if (Dt instanceof Uint8Array) jt[Ct] = Uint8Array.from(Dt);
              else if (Dt instanceof Array) {
              if (jt[Ct] = [], Dt.length > 0)
                if ("object" == typeof Dt[0])
                  for (let tt = 0; tt < Dt.length; tt++) {
                    const bt = qt(Dt[tt], jt, Wt); - 1 === jt[Ct].indexOf(bt) && jt[Ct].push(bt)
                  } else jt[Ct] = Dt.slice(0)
            } else jt[Ct] = qt(Dt, jt, Wt);
            else jt[Ct] = Dt
          } catch (Qt) {
            dt.d.Warn(Qt.message)
          }
        }
      }
    }
  },
  39409: (tt, jt, bt) => {
    function dt() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
        const jt = 16 * Math.random() | 0;
        return ("x" === tt ? jt : 3 & jt | 8).toString(16)
      }))
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  40187: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      static _CheckLimit(tt, jt) {
        let bt = dt._LogLimitOutputs[tt];
        return bt ? bt.current++ : (bt = {
          limit: jt,
          current: 1
        }, dt._LogLimitOutputs[tt] = bt), bt.current <= bt.limit
      }
      static _GenerateLimitMessage(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const bt = dt._LogLimitOutputs[tt];
        if (!bt || !dt.MessageLimitReached) return;
        const qt = this._Levels[jt];
        bt.current === bt.limit && dt[qt.name](dt.MessageLimitReached.replace(/%LIMIT%/g, "" + bt.limit).replace(/%TYPE%/g, qt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        dt._LogCache = tt + dt._LogCache, dt.OnNewCacheEntry && dt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const jt = tt => tt < 10 ? "0" + tt : "" + tt,
          bt = new Date;
        return "[" + jt(bt.getHours()) + ":" + jt(bt.getMinutes()) + ":" + jt(bt.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, jt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const qt = Array.isArray(jt) ? jt[0] : jt;
        if (void 0 !== bt && !dt._CheckLimit(qt, bt)) return;
        const Kt = dt._FormatMessage(qt),
          Wt = this._Levels[tt],
          Dt = Array.isArray(jt) ? jt.slice(1) : [];
        Wt.logFunc && Wt.logFunc("BJS - " + Kt, ...Dt);
        const Qt = `<div style='color:${Wt.color}'>${Kt}</div><br>`;
        dt._AddLogEntry(Qt), dt._GenerateLimitMessage(qt, tt)
      }
      static get LogCache() {
        return dt._LogCache
      }
      static ClearLogCache() {
        dt._LogCache = "", dt._LogLimitOutputs = {}, dt.errorsCount = 0
      }
      static set LogLevels(tt) {
        dt.Log = dt._LogDisabled, dt.Warn = dt._LogDisabled, dt.Error = dt._LogDisabled;
        const jt = [dt.MessageLogLevel, dt.WarningLogLevel, dt.ErrorLogLevel];
        for (const bt of jt)
          if ((tt & bt) === bt) {
            const tt = this._Levels[bt];
            dt[tt.name] = dt._LogEnabled.bind(dt, bt)
          }
      }
    }
    dt.NoneLogLevel = 0, dt.MessageLogLevel = 1, dt.WarningLogLevel = 2, dt.ErrorLogLevel = 4, dt.AllLogLevel = 7, dt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", dt._LogCache = "", dt._LogLimitOutputs = {}, dt._Levels = [{}, {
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
    }], dt.errorsCount = 0, dt.Log = dt._LogEnabled.bind(dt, dt.MessageLogLevel), dt.Warn = dt._LogEnabled.bind(dt, dt.WarningLogLevel), dt.Error = dt._LogEnabled.bind(dt, dt.ErrorLogLevel)
  },
  38578: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    const dt = "undefined" !== typeof WeakRef;
    class qt {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(tt, jt, bt, dt)
      }
      initialize(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = tt, this.skipNextObservers = jt, this.target = bt, this.currentTarget = dt, this
      }
    }
    class Kt {
      constructor(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = tt, this.mask = jt, this.scope = bt, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(tt)
      }
    }
    class Wt {
      static FromPromise(tt, jt) {
        const bt = new Wt;
        return tt.then((tt => {
          bt.notifyObservers(tt)
        })).catch((tt => {
          if (!jt) throw tt;
          jt.notifyObservers(tt)
        })), bt
      }
      get observers() {
        return this._observers
      }
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = jt, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new qt(0), tt && (this._onObserverAdded = tt)
      }
      add(tt) {
        let jt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!tt) return null;
        const qt = new Kt(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        qt.unregisterOnNextCall = bt, jt ? this._observers.unshift(qt) : this._observers.push(qt), this._onObserverAdded && this._onObserverAdded(qt), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(qt, this._lastNotifiedValue);
        const Wt = dt ? new WeakRef(this) : {
          deref: () => this
        };
        return qt._remove = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const jt = Wt.deref();
          jt && (tt ? jt.remove(qt) : jt._remove(qt))
        }, qt
      }
      addOnce(tt) {
        return this.add(tt, void 0, void 0, void 0, !0)
      }
      remove(tt) {
        if (!tt) return !1;
        tt._remove = null;
        return -1 !== this._observers.indexOf(tt) && (this._deferUnregister(tt), !0)
      }
      removeCallback(tt, jt) {
        for (let bt = 0; bt < this._observers.length; bt++) {
          const dt = this._observers[bt];
          if (!dt._willBeUnregistered && (dt.callback === tt && (!jt || jt === dt.scope))) return this._deferUnregister(dt), !0
        }
        return !1
      }
      _deferUnregister(tt) {
        tt._willBeUnregistered || (this._numObserversMarkedAsDeleted++, tt.unregisterOnNextCall = !1, tt._willBeUnregistered = !0, setTimeout((() => {
          this._remove(tt)
        }), 0))
      }
      _remove(tt) {
        let jt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!tt) return !1;
        const bt = this._observers.indexOf(tt);
        return -1 !== bt && (jt && this._numObserversMarkedAsDeleted--, this._observers.splice(bt, 1), !0)
      }
      makeObserverTopPriority(tt) {
        this._remove(tt, !1), this._observers.unshift(tt)
      }
      makeObserverBottomPriority(tt) {
        this._remove(tt, !1), this._observers.push(tt)
      }
      notifyObservers(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          bt = arguments.length > 2 ? arguments[2] : void 0,
          dt = arguments.length > 3 ? arguments[3] : void 0,
          qt = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = tt), !this._observers.length) return !0;
        const Kt = this._eventState;
        Kt.mask = jt, Kt.target = bt, Kt.currentTarget = dt, Kt.skipNextObservers = !1, Kt.lastReturnValue = tt, Kt.userInfo = qt;
        for (const Wt of this._observers)
          if (!Wt._willBeUnregistered && (Wt.mask & jt && (Wt.unregisterOnNextCall && this._deferUnregister(Wt), Wt.scope ? Kt.lastReturnValue = Wt.callback.apply(Wt.scope, [tt, Kt]) : Kt.lastReturnValue = Wt.callback(tt, Kt)), Kt.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = jt), tt._willBeUnregistered) return;
        const dt = this._eventState;
        dt.mask = bt, dt.skipNextObservers = !1, tt.unregisterOnNextCall && this._deferUnregister(tt), tt.callback(jt, dt)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const tt = this._observers.pop();
          tt && (tt._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const tt = new Wt;
        return tt._observers = this._observers.slice(0), tt
      }
      hasSpecificMask() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const jt of this._observers)
          if (jt.mask & tt || jt.mask === tt) return !0;
        return !1
      }
    }
  },
  64646: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      AsyncLoop: () => dt.b,
      RegisterTools: () => dt.c,
      Tools: () => dt.e,
      className: () => dt.g
    });
    var dt = bt(41912);
    (0, dt.c)()
  },
  38591: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      g: () => qt
    });
    const dt = {};

    function qt(tt, jt) {
      dt[tt] = jt
    }

    function Kt(tt) {
      return dt[tt]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);