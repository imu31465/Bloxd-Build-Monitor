export const id = 292;
export const ids = [292];
export const modules = {
  40091: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(40093);
    class as {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    as.Instances = [], as.OnEnginesDisposedObservable = new Ps.d, as._LastCreatedScene = null, as.UseFallbackTexture = !0, as.FallbackTexture = ""
  },
  41785: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(41789);
    const as = (ss, Ms, qs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : qs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Ms) : null;
    class Ys {
      static DeepCopy(ss, Ms, qs, Ys) {
        let bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gs = function(ss) {
          const Ms = [];
          do {
            const qs = Object.getOwnPropertyNames(ss);
            for (const ss of qs) - 1 === Ms.indexOf(ss) && Ms.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Ms
        }(ss);
        for (const Fs of gs) {
          if ("_" === Fs[0] && (!Ys || -1 === Ys.indexOf(Fs))) continue;
          if (Fs.endsWith("Observable")) continue;
          if (qs && -1 !== qs.indexOf(Fs)) continue;
          const gs = ss[Fs],
            zs = typeof gs;
          if ("function" !== zs) try {
            if ("object" === zs)
              if (gs instanceof Uint8Array) Ms[Fs] = Uint8Array.from(gs);
              else if (gs instanceof Array) {
              if (Ms[Fs] = [], gs.length > 0)
                if ("object" == typeof gs[0])
                  for (let ss = 0; ss < gs.length; ss++) {
                    const qs = as(gs[ss], Ms, bs); - 1 === Ms[Fs].indexOf(qs) && Ms[Fs].push(qs)
                  } else Ms[Fs] = gs.slice(0)
            } else Ms[Fs] = as(gs, Ms, bs);
            else Ms[Fs] = gs
          } catch (vs) {
            Ps.e.Warn(vs.message)
          }
        }
      }
    }
  },
  40945: (ss, Ms, qs) => {
    function Ps() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Ms = 16 * Math.random() | 0;
        return ("x" === ss ? Ms : 3 & Ms | 8).toString(16)
      }))
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  41789: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      static _CheckLimit(ss, Ms) {
        let qs = Ps._LogLimitOutputs[ss];
        return qs ? qs.current++ : (qs = {
          limit: Ms,
          current: 1
        }, Ps._LogLimitOutputs[ss] = qs), qs.current <= qs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const qs = Ps._LogLimitOutputs[ss];
        if (!qs || !Ps.MessageLimitReached) return;
        const as = this._Levels[Ms];
        qs.current === qs.limit && Ps[as.name](Ps.MessageLimitReached.replace(/%LIMIT%/g, "" + qs.limit).replace(/%TYPE%/g, as.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ps._LogCache = ss + Ps._LogCache, Ps.OnNewCacheEntry && Ps.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Ms = ss => ss < 10 ? "0" + ss : "" + ss,
          qs = new Date;
        return "[" + Ms(qs.getHours()) + ":" + Ms(qs.getMinutes()) + ":" + Ms(qs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Ms) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const as = Array.isArray(Ms) ? Ms[0] : Ms;
        if (void 0 !== qs && !Ps._CheckLimit(as, qs)) return;
        const Ys = Ps._FormatMessage(as),
          bs = this._Levels[ss],
          gs = Array.isArray(Ms) ? Ms.slice(1) : [];
        bs.logFunc && bs.logFunc("BJS - " + Ys, ...gs);
        const vs = `<div style='color:${bs.color}'>${Ys}</div><br>`;
        Ps._AddLogEntry(vs), Ps._GenerateLimitMessage(as, ss)
      }
      static get LogCache() {
        return Ps._LogCache
      }
      static ClearLogCache() {
        Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ps.Log = Ps._LogDisabled, Ps.Warn = Ps._LogDisabled, Ps.Error = Ps._LogDisabled;
        const Ms = [Ps.MessageLogLevel, Ps.WarningLogLevel, Ps.ErrorLogLevel];
        for (const qs of Ms)
          if ((ss & qs) === qs) {
            const ss = this._Levels[qs];
            Ps[ss.name] = Ps._LogEnabled.bind(Ps, qs)
          }
      }
    }
    Ps.NoneLogLevel = 0, Ps.MessageLogLevel = 1, Ps.WarningLogLevel = 2, Ps.ErrorLogLevel = 4, Ps.AllLogLevel = 7, Ps.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps._Levels = [{}, {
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
    }], Ps.errorsCount = 0, Ps.Log = Ps._LogEnabled.bind(Ps, Ps.MessageLogLevel), Ps.Warn = Ps._LogEnabled.bind(Ps, Ps.WarningLogLevel), Ps.Error = Ps._LogEnabled.bind(Ps, Ps.ErrorLogLevel)
  },
  40093: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => bs
    });
    const Ps = "undefined" !== typeof WeakRef;
    class as {
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ss, Ms, qs, Ps)
      }
      initialize(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ss, this.skipNextObservers = Ms, this.target = qs, this.currentTarget = Ps, this
      }
    }
    class Ys {
      constructor(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ss, this.mask = Ms, this.scope = qs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ss)
      }
    }
    class bs {
      static FromPromise(ss, Ms) {
        const qs = new bs;
        return ss.then((ss => {
          qs.notifyObservers(ss)
        })).catch((ss => {
          if (!Ms) throw ss;
          Ms.notifyObservers(ss)
        })), qs
      }
      get observers() {
        return this._observers
      }
      constructor(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Ms, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new as(0), ss && (this._onObserverAdded = ss)
      }
      add(ss) {
        let Ms = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          qs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ss) return null;
        const as = new Ys(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        as.unregisterOnNextCall = qs, Ms ? this._observers.unshift(as) : this._observers.push(as), this._onObserverAdded && this._onObserverAdded(as), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(as, this._lastNotifiedValue);
        const bs = Ps ? new WeakRef(this) : {
          deref: () => this
        };
        return as._remove = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Ms = bs.deref();
          Ms && (ss ? Ms.remove(as) : Ms._remove(as))
        }, as
      }
      addOnce(ss) {
        return this.add(ss, void 0, void 0, void 0, !0)
      }
      remove(ss) {
        if (!ss) return !1;
        ss._remove = null;
        return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
      }
      removeCallback(ss, Ms) {
        for (let qs = 0; qs < this._observers.length; qs++) {
          const Ps = this._observers[qs];
          if (!Ps._willBeUnregistered && (Ps.callback === ss && (!Ms || Ms === Ps.scope))) return this._deferUnregister(Ps), !0
        }
        return !1
      }
      _deferUnregister(ss) {
        ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ss)
        }), 0))
      }
      _remove(ss) {
        let Ms = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss) return !1;
        const qs = this._observers.indexOf(ss);
        return -1 !== qs && (Ms && this._numObserversMarkedAsDeleted--, this._observers.splice(qs, 1), !0)
      }
      makeObserverTopPriority(ss) {
        this._remove(ss, !1), this._observers.unshift(ss)
      }
      makeObserverBottomPriority(ss) {
        this._remove(ss, !1), this._observers.push(ss)
      }
      notifyObservers(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          qs = arguments.length > 2 ? arguments[2] : void 0,
          Ps = arguments.length > 3 ? arguments[3] : void 0,
          as = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
        const Ys = this._eventState;
        Ys.mask = Ms, Ys.target = qs, Ys.currentTarget = Ps, Ys.skipNextObservers = !1, Ys.lastReturnValue = ss, Ys.userInfo = as;
        for (const bs of this._observers)
          if (!bs._willBeUnregistered && (bs.mask & Ms && (bs.unregisterOnNextCall && this._deferUnregister(bs), bs.scope ? Ys.lastReturnValue = bs.callback.apply(bs.scope, [ss, Ys]) : Ys.lastReturnValue = bs.callback(ss, Ys)), Ys.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Ms), ss._willBeUnregistered) return;
        const Ps = this._eventState;
        Ps.mask = qs, Ps.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(Ms, Ps)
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
        const ss = new bs;
        return ss._observers = this._observers.slice(0), ss
      }
      hasSpecificMask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Ms of this._observers)
          if (Ms.mask & ss || Ms.mask === ss) return !0;
        return !1
      }
    }
  },
  67260: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      AsyncLoop: () => Ps.e,
      RegisterTools: () => Ps.h,
      Tools: () => Ps.j,
      className: () => Ps.l
    });
    var Ps = qs(43637);
    (0, Ps.h)()
  },
  40115: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      e: () => as
    });
    const Ps = {};

    function as(ss, Ms) {
      Ps[ss] = Ms
    }

    function Ys(ss) {
      return Ps[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);