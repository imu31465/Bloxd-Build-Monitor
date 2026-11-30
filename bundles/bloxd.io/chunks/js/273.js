export const id = 273;
export const ids = [273];
export const modules = {
  39074: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39081);
    class ws {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    ws.Instances = [], ws.OnEnginesDisposedObservable = new Ts.e, ws._LastCreatedScene = null, ws.UseFallbackTexture = !0, ws.FallbackTexture = ""
  },
  40750: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(40759);
    const ws = (ss, Qs, fs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : fs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Qs) : null;
    class Ds {
      static DeepCopy(ss, Qs, fs, Ds) {
        let Ks = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ls = function(ss) {
          const Qs = [];
          do {
            const fs = Object.getOwnPropertyNames(ss);
            for (const ss of fs) - 1 === Qs.indexOf(ss) && Qs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Qs
        }(ss);
        for (const vs of ls) {
          if ("_" === vs[0] && (!Ds || -1 === Ds.indexOf(vs))) continue;
          if (vs.endsWith("Observable")) continue;
          if (fs && -1 !== fs.indexOf(vs)) continue;
          const ls = ss[vs],
            Us = typeof ls;
          if ("function" !== Us) try {
            if ("object" === Us)
              if (ls instanceof Uint8Array) Qs[vs] = Uint8Array.from(ls);
              else if (ls instanceof Array) {
              if (Qs[vs] = [], ls.length > 0)
                if ("object" == typeof ls[0])
                  for (let ss = 0; ss < ls.length; ss++) {
                    const fs = ws(ls[ss], Qs, Ks); - 1 === Qs[vs].indexOf(fs) && Qs[vs].push(fs)
                  } else Qs[vs] = ls.slice(0)
            } else Qs[vs] = ws(ls, Qs, Ks);
            else Qs[vs] = ls
          } catch (Fs) {
            Ts.e.Warn(Fs.message)
          }
        }
      }
    }
  },
  39913: (ss, Qs, fs) => {
    function Ts() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Qs = 16 * Math.random() | 0;
        return ("x" === ss ? Qs : 3 & Qs | 8).toString(16)
      }))
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  40759: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      static _CheckLimit(ss, Qs) {
        let fs = Ts._LogLimitOutputs[ss];
        return fs ? fs.current++ : (fs = {
          limit: Qs,
          current: 1
        }, Ts._LogLimitOutputs[ss] = fs), fs.current <= fs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const fs = Ts._LogLimitOutputs[ss];
        if (!fs || !Ts.MessageLimitReached) return;
        const ws = this._Levels[Qs];
        fs.current === fs.limit && Ts[ws.name](Ts.MessageLimitReached.replace(/%LIMIT%/g, "" + fs.limit).replace(/%TYPE%/g, ws.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ts._LogCache = ss + Ts._LogCache, Ts.OnNewCacheEntry && Ts.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Qs = ss => ss < 10 ? "0" + ss : "" + ss,
          fs = new Date;
        return "[" + Qs(fs.getHours()) + ":" + Qs(fs.getMinutes()) + ":" + Qs(fs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Qs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const ws = Array.isArray(Qs) ? Qs[0] : Qs;
        if (void 0 !== fs && !Ts._CheckLimit(ws, fs)) return;
        const Ds = Ts._FormatMessage(ws),
          Ks = this._Levels[ss],
          ls = Array.isArray(Qs) ? Qs.slice(1) : [];
        Ks.logFunc && Ks.logFunc("BJS - " + Ds, ...ls);
        const Fs = `<div style='color:${Ks.color}'>${Ds}</div><br>`;
        Ts._AddLogEntry(Fs), Ts._GenerateLimitMessage(ws, ss)
      }
      static get LogCache() {
        return Ts._LogCache
      }
      static ClearLogCache() {
        Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ts.Log = Ts._LogDisabled, Ts.Warn = Ts._LogDisabled, Ts.Error = Ts._LogDisabled;
        const Qs = [Ts.MessageLogLevel, Ts.WarningLogLevel, Ts.ErrorLogLevel];
        for (const fs of Qs)
          if ((ss & fs) === fs) {
            const ss = this._Levels[fs];
            Ts[ss.name] = Ts._LogEnabled.bind(Ts, fs)
          }
      }
    }
    Ts.NoneLogLevel = 0, Ts.MessageLogLevel = 1, Ts.WarningLogLevel = 2, Ts.ErrorLogLevel = 4, Ts.AllLogLevel = 7, Ts.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts._Levels = [{}, {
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
    }], Ts.errorsCount = 0, Ts.Log = Ts._LogEnabled.bind(Ts, Ts.MessageLogLevel), Ts.Warn = Ts._LogEnabled.bind(Ts, Ts.WarningLogLevel), Ts.Error = Ts._LogEnabled.bind(Ts, Ts.ErrorLogLevel)
  },
  39081: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    const Ts = "undefined" !== typeof WeakRef;
    class ws {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ss, Qs, fs, Ts)
      }
      initialize(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ss, this.skipNextObservers = Qs, this.target = fs, this.currentTarget = Ts, this
      }
    }
    class Ds {
      constructor(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ss, this.mask = Qs, this.scope = fs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ss)
      }
    }
    class Ks {
      static FromPromise(ss, Qs) {
        const fs = new Ks;
        return ss.then((ss => {
          fs.notifyObservers(ss)
        })).catch((ss => {
          if (!Qs) throw ss;
          Qs.notifyObservers(ss)
        })), fs
      }
      get observers() {
        return this._observers
      }
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Qs, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new ws(0), ss && (this._onObserverAdded = ss)
      }
      add(ss) {
        let Qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          fs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ss) return null;
        const ws = new Ds(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        ws.unregisterOnNextCall = fs, Qs ? this._observers.unshift(ws) : this._observers.push(ws), this._onObserverAdded && this._onObserverAdded(ws), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(ws, this._lastNotifiedValue);
        const Ks = Ts ? new WeakRef(this) : {
          deref: () => this
        };
        return ws._remove = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Qs = Ks.deref();
          Qs && (ss ? Qs.remove(ws) : Qs._remove(ws))
        }, ws
      }
      addOnce(ss) {
        return this.add(ss, void 0, void 0, void 0, !0)
      }
      remove(ss) {
        if (!ss) return !1;
        ss._remove = null;
        return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
      }
      removeCallback(ss, Qs) {
        for (let fs = 0; fs < this._observers.length; fs++) {
          const Ts = this._observers[fs];
          if (!Ts._willBeUnregistered && (Ts.callback === ss && (!Qs || Qs === Ts.scope))) return this._deferUnregister(Ts), !0
        }
        return !1
      }
      _deferUnregister(ss) {
        ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ss)
        }), 0))
      }
      _remove(ss) {
        let Qs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss) return !1;
        const fs = this._observers.indexOf(ss);
        return -1 !== fs && (Qs && this._numObserversMarkedAsDeleted--, this._observers.splice(fs, 1), !0)
      }
      makeObserverTopPriority(ss) {
        this._remove(ss, !1), this._observers.unshift(ss)
      }
      makeObserverBottomPriority(ss) {
        this._remove(ss, !1), this._observers.push(ss)
      }
      notifyObservers(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          fs = arguments.length > 2 ? arguments[2] : void 0,
          Ts = arguments.length > 3 ? arguments[3] : void 0,
          ws = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
        const Ds = this._eventState;
        Ds.mask = Qs, Ds.target = fs, Ds.currentTarget = Ts, Ds.skipNextObservers = !1, Ds.lastReturnValue = ss, Ds.userInfo = ws;
        for (const Ks of this._observers)
          if (!Ks._willBeUnregistered && (Ks.mask & Qs && (Ks.unregisterOnNextCall && this._deferUnregister(Ks), Ks.scope ? Ds.lastReturnValue = Ks.callback.apply(Ks.scope, [ss, Ds]) : Ds.lastReturnValue = Ks.callback(ss, Ds)), Ds.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Qs), ss._willBeUnregistered) return;
        const Ts = this._eventState;
        Ts.mask = fs, Ts.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(Qs, Ts)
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
        const ss = new Ks;
        return ss._observers = this._observers.slice(0), ss
      }
      hasSpecificMask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Qs of this._observers)
          if (Qs.mask & ss || Qs.mask === ss) return !0;
        return !1
      }
    }
  },
  65123: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      AsyncLoop: () => Ts.e,
      RegisterTools: () => Ts.h,
      Tools: () => Ts.k,
      className: () => Ts.l
    });
    var Ts = fs(42490);
    (0, Ts.h)()
  },
  39095: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      h: () => ws
    });
    const Ts = {};

    function ws(ss, Qs) {
      Ts[ss] = Qs
    }

    function Ds(ss) {
      return Ts[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);