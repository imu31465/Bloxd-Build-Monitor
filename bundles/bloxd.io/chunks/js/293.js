export const id = 293;
export const ids = [293];
export const modules = {
  40293: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Bs
    });
    var fs = xs(40298);
    class Bs {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Bs.Instances = [], Bs.OnEnginesDisposedObservable = new fs.c, Bs._LastCreatedScene = null, Bs.UseFallbackTexture = !0, Bs.FallbackTexture = ""
  },
  42002: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(42004);
    const Bs = (ss, ds, xs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : xs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ds) : null;
    class Gs {
      static DeepCopy(ss, ds, xs, Gs) {
        let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Xs = function(ss) {
          const ds = [];
          do {
            const xs = Object.getOwnPropertyNames(ss);
            for (const ss of xs) - 1 === ds.indexOf(ss) && ds.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ds
        }(ss);
        for (const Es of Xs) {
          if ("_" === Es[0] && (!Gs || -1 === Gs.indexOf(Es))) continue;
          if (Es.endsWith("Observable")) continue;
          if (xs && -1 !== xs.indexOf(Es)) continue;
          const Xs = ss[Es],
            qs = typeof Xs;
          if ("function" !== qs) try {
            if ("object" === qs)
              if (Xs instanceof Uint8Array) ds[Es] = Uint8Array.from(Xs);
              else if (Xs instanceof Array) {
              if (ds[Es] = [], Xs.length > 0)
                if ("object" == typeof Xs[0])
                  for (let ss = 0; ss < Xs.length; ss++) {
                    const xs = Bs(Xs[ss], ds, Ys); - 1 === ds[Es].indexOf(xs) && ds[Es].push(xs)
                  } else ds[Es] = Xs.slice(0)
            } else ds[Es] = Bs(Xs, ds, Ys);
            else ds[Es] = Xs
          } catch (rs) {
            fs.d.Warn(rs.message)
          }
        }
      }
    }
  },
  41150: (ss, ds, xs) => {
    function fs() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ds = 16 * Math.random() | 0;
        return ("x" === ss ? ds : 3 & ds | 8).toString(16)
      }))
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  42004: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static _CheckLimit(ss, ds) {
        let xs = fs._LogLimitOutputs[ss];
        return xs ? xs.current++ : (xs = {
          limit: ds,
          current: 1
        }, fs._LogLimitOutputs[ss] = xs), xs.current <= xs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const xs = fs._LogLimitOutputs[ss];
        if (!xs || !fs.MessageLimitReached) return;
        const Bs = this._Levels[ds];
        xs.current === xs.limit && fs[Bs.name](fs.MessageLimitReached.replace(/%LIMIT%/g, "" + xs.limit).replace(/%TYPE%/g, Bs.name ?? ""))
      }
      static _AddLogEntry(ss) {
        fs._LogCache = ss + fs._LogCache, fs.OnNewCacheEntry && fs.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ds = ss => ss < 10 ? "0" + ss : "" + ss,
          xs = new Date;
        return "[" + ds(xs.getHours()) + ":" + ds(xs.getMinutes()) + ":" + ds(xs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ds) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const Bs = Array.isArray(ds) ? ds[0] : ds;
        if (void 0 !== xs && !fs._CheckLimit(Bs, xs)) return;
        const Gs = fs._FormatMessage(Bs),
          Ys = this._Levels[ss],
          Xs = Array.isArray(ds) ? ds.slice(1) : [];
        Ys.logFunc && Ys.logFunc("BJS - " + Gs, ...Xs);
        const rs = `<div style='color:${Ys.color}'>${Gs}</div><br>`;
        fs._AddLogEntry(rs), fs._GenerateLimitMessage(Bs, ss)
      }
      static get LogCache() {
        return fs._LogCache
      }
      static ClearLogCache() {
        fs._LogCache = "", fs._LogLimitOutputs = {}, fs.errorsCount = 0
      }
      static set LogLevels(ss) {
        fs.Log = fs._LogDisabled, fs.Warn = fs._LogDisabled, fs.Error = fs._LogDisabled;
        const ds = [fs.MessageLogLevel, fs.WarningLogLevel, fs.ErrorLogLevel];
        for (const xs of ds)
          if ((ss & xs) === xs) {
            const ss = this._Levels[xs];
            fs[ss.name] = fs._LogEnabled.bind(fs, xs)
          }
      }
    }
    fs.NoneLogLevel = 0, fs.MessageLogLevel = 1, fs.WarningLogLevel = 2, fs.ErrorLogLevel = 4, fs.AllLogLevel = 7, fs.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fs._LogCache = "", fs._LogLimitOutputs = {}, fs._Levels = [{}, {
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
    }], fs.errorsCount = 0, fs.Log = fs._LogEnabled.bind(fs, fs.MessageLogLevel), fs.Warn = fs._LogEnabled.bind(fs, fs.WarningLogLevel), fs.Error = fs._LogEnabled.bind(fs, fs.ErrorLogLevel)
  },
  40298: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys
    });
    const fs = "undefined" !== typeof WeakRef;
    class Bs {
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ss, ds, xs, fs)
      }
      initialize(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ss, this.skipNextObservers = ds, this.target = xs, this.currentTarget = fs, this
      }
    }
    class Gs {
      constructor(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ss, this.mask = ds, this.scope = xs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ss)
      }
    }
    class Ys {
      static FromPromise(ss, ds) {
        const xs = new Ys;
        return ss.then((ss => {
          xs.notifyObservers(ss)
        })).catch((ss => {
          if (!ds) throw ss;
          ds.notifyObservers(ss)
        })), xs
      }
      get observers() {
        return this._observers
      }
      constructor(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = ds, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Bs(0), ss && (this._onObserverAdded = ss)
      }
      add(ss) {
        let ds = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          xs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ss) return null;
        const Bs = new Gs(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Bs.unregisterOnNextCall = xs, ds ? this._observers.unshift(Bs) : this._observers.push(Bs), this._onObserverAdded && this._onObserverAdded(Bs), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Bs, this._lastNotifiedValue);
        const Ys = fs ? new WeakRef(this) : {
          deref: () => this
        };
        return Bs._remove = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const ds = Ys.deref();
          ds && (ss ? ds.remove(Bs) : ds._remove(Bs))
        }, Bs
      }
      addOnce(ss) {
        return this.add(ss, void 0, void 0, void 0, !0)
      }
      remove(ss) {
        if (!ss) return !1;
        ss._remove = null;
        return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
      }
      removeCallback(ss, ds) {
        for (let xs = 0; xs < this._observers.length; xs++) {
          const fs = this._observers[xs];
          if (!fs._willBeUnregistered && (fs.callback === ss && (!ds || ds === fs.scope))) return this._deferUnregister(fs), !0
        }
        return !1
      }
      _deferUnregister(ss) {
        ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ss)
        }), 0))
      }
      _remove(ss) {
        let ds = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss) return !1;
        const xs = this._observers.indexOf(ss);
        return -1 !== xs && (ds && this._numObserversMarkedAsDeleted--, this._observers.splice(xs, 1), !0)
      }
      makeObserverTopPriority(ss) {
        this._remove(ss, !1), this._observers.unshift(ss)
      }
      makeObserverBottomPriority(ss) {
        this._remove(ss, !1), this._observers.push(ss)
      }
      notifyObservers(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          xs = arguments.length > 2 ? arguments[2] : void 0,
          fs = arguments.length > 3 ? arguments[3] : void 0,
          Bs = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
        const Gs = this._eventState;
        Gs.mask = ds, Gs.target = xs, Gs.currentTarget = fs, Gs.skipNextObservers = !1, Gs.lastReturnValue = ss, Gs.userInfo = Bs;
        for (const Ys of this._observers)
          if (!Ys._willBeUnregistered && (Ys.mask & ds && (Ys.unregisterOnNextCall && this._deferUnregister(Ys), Ys.scope ? Gs.lastReturnValue = Ys.callback.apply(Ys.scope, [ss, Gs]) : Gs.lastReturnValue = Ys.callback(ss, Gs)), Gs.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ds), ss._willBeUnregistered) return;
        const fs = this._eventState;
        fs.mask = xs, fs.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(ds, fs)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const ss = this._observers.pop();
          ss && (ss._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const ss = new Ys;
        return ss._observers = this._observers.slice(0), ss
      }
      hasSpecificMask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const ds of this._observers)
          if (ds.mask & ss || ds.mask === ss) return !0;
        return !1
      }
    }
  },
  67169: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      AsyncLoop: () => fs.b,
      RegisterTools: () => fs.e,
      Tools: () => fs.f,
      className: () => fs.j
    });
    var fs = xs(43823);
    (0, fs.e)()
  },
  40317: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      e: () => Bs
    });
    const fs = {};

    function Bs(ss, ds) {
      fs[ss] = ds
    }

    function Gs(ss) {
      return fs[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);