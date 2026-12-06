export const id = 292;
export const ids = [292];
export const modules = {
  40194: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(40199);
    class os {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    os.Instances = [], os.OnEnginesDisposedObservable = new ks.e, os._LastCreatedScene = null, os.UseFallbackTexture = !0, os.FallbackTexture = ""
  },
  41868: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(41872);
    const os = (ss, Cs, ts) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : ts && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Cs) : null;
    class Es {
      static DeepCopy(ss, Cs, ts, Es) {
        let Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Os = function(ss) {
          const Cs = [];
          do {
            const ts = Object.getOwnPropertyNames(ss);
            for (const ss of ts) - 1 === Cs.indexOf(ss) && Cs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Cs
        }(ss);
        for (const hs of Os) {
          if ("_" === hs[0] && (!Es || -1 === Es.indexOf(hs))) continue;
          if (hs.endsWith("Observable")) continue;
          if (ts && -1 !== ts.indexOf(hs)) continue;
          const Os = ss[hs],
            ps = typeof Os;
          if ("function" !== ps) try {
            if ("object" === ps)
              if (Os instanceof Uint8Array) Cs[hs] = Uint8Array.from(Os);
              else if (Os instanceof Array) {
              if (Cs[hs] = [], Os.length > 0)
                if ("object" == typeof Os[0])
                  for (let ss = 0; ss < Os.length; ss++) {
                    const ts = os(Os[ss], Cs, Ps); - 1 === Cs[hs].indexOf(ts) && Cs[hs].push(ts)
                  } else Cs[hs] = Os.slice(0)
            } else Cs[hs] = os(Os, Cs, Ps);
            else Cs[hs] = Os
          } catch (zs) {
            ks.e.Warn(zs.message)
          }
        }
      }
    }
  },
  40984: (ss, Cs, ts) => {
    function ks() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Cs = 16 * Math.random() | 0;
        return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
      }))
    }
    ts.d(Cs, {
      d: () => ks
    })
  },
  41872: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      static _CheckLimit(ss, Cs) {
        let ts = ks._LogLimitOutputs[ss];
        return ts ? ts.current++ : (ts = {
          limit: Cs,
          current: 1
        }, ks._LogLimitOutputs[ss] = ts), ts.current <= ts.limit
      }
      static _GenerateLimitMessage(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ts = ks._LogLimitOutputs[ss];
        if (!ts || !ks.MessageLimitReached) return;
        const os = this._Levels[Cs];
        ts.current === ts.limit && ks[os.name](ks.MessageLimitReached.replace(/%LIMIT%/g, "" + ts.limit).replace(/%TYPE%/g, os.name ?? ""))
      }
      static _AddLogEntry(ss) {
        ks._LogCache = ss + ks._LogCache, ks.OnNewCacheEntry && ks.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Cs = ss => ss < 10 ? "0" + ss : "" + ss,
          ts = new Date;
        return "[" + Cs(ts.getHours()) + ":" + Cs(ts.getMinutes()) + ":" + Cs(ts.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Cs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const os = Array.isArray(Cs) ? Cs[0] : Cs;
        if (void 0 !== ts && !ks._CheckLimit(os, ts)) return;
        const Es = ks._FormatMessage(os),
          Ps = this._Levels[ss],
          Os = Array.isArray(Cs) ? Cs.slice(1) : [];
        Ps.logFunc && Ps.logFunc("BJS - " + Es, ...Os);
        const zs = `<div style='color:${Ps.color}'>${Es}</div><br>`;
        ks._AddLogEntry(zs), ks._GenerateLimitMessage(os, ss)
      }
      static get LogCache() {
        return ks._LogCache
      }
      static ClearLogCache() {
        ks._LogCache = "", ks._LogLimitOutputs = {}, ks.errorsCount = 0
      }
      static set LogLevels(ss) {
        ks.Log = ks._LogDisabled, ks.Warn = ks._LogDisabled, ks.Error = ks._LogDisabled;
        const Cs = [ks.MessageLogLevel, ks.WarningLogLevel, ks.ErrorLogLevel];
        for (const ts of Cs)
          if ((ss & ts) === ts) {
            const ss = this._Levels[ts];
            ks[ss.name] = ks._LogEnabled.bind(ks, ts)
          }
      }
    }
    ks.NoneLogLevel = 0, ks.MessageLogLevel = 1, ks.WarningLogLevel = 2, ks.ErrorLogLevel = 4, ks.AllLogLevel = 7, ks.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", ks._LogCache = "", ks._LogLimitOutputs = {}, ks._Levels = [{}, {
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
    }], ks.errorsCount = 0, ks.Log = ks._LogEnabled.bind(ks, ks.MessageLogLevel), ks.Warn = ks._LogEnabled.bind(ks, ks.WarningLogLevel), ks.Error = ks._LogEnabled.bind(ks, ks.ErrorLogLevel)
  },
  40199: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps
    });
    const ks = "undefined" !== typeof WeakRef;
    class os {
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ss, Cs, ts, ks)
      }
      initialize(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ss, this.skipNextObservers = Cs, this.target = ts, this.currentTarget = ks, this
      }
    }
    class Es {
      constructor(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ss, this.mask = Cs, this.scope = ts, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ss)
      }
    }
    class Ps {
      static FromPromise(ss, Cs) {
        const ts = new Ps;
        return ss.then((ss => {
          ts.notifyObservers(ss)
        })).catch((ss => {
          if (!Cs) throw ss;
          Cs.notifyObservers(ss)
        })), ts
      }
      get observers() {
        return this._observers
      }
      constructor(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Cs, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new os(0), ss && (this._onObserverAdded = ss)
      }
      add(ss) {
        let Cs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ts = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ss) return null;
        const os = new Es(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        os.unregisterOnNextCall = ts, Cs ? this._observers.unshift(os) : this._observers.push(os), this._onObserverAdded && this._onObserverAdded(os), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(os, this._lastNotifiedValue);
        const Ps = ks ? new WeakRef(this) : {
          deref: () => this
        };
        return os._remove = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Cs = Ps.deref();
          Cs && (ss ? Cs.remove(os) : Cs._remove(os))
        }, os
      }
      addOnce(ss) {
        return this.add(ss, void 0, void 0, void 0, !0)
      }
      remove(ss) {
        if (!ss) return !1;
        ss._remove = null;
        return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
      }
      removeCallback(ss, Cs) {
        for (let ts = 0; ts < this._observers.length; ts++) {
          const ks = this._observers[ts];
          if (!ks._willBeUnregistered && (ks.callback === ss && (!Cs || Cs === ks.scope))) return this._deferUnregister(ks), !0
        }
        return !1
      }
      _deferUnregister(ss) {
        ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ss)
        }), 0))
      }
      _remove(ss) {
        let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss) return !1;
        const ts = this._observers.indexOf(ss);
        return -1 !== ts && (Cs && this._numObserversMarkedAsDeleted--, this._observers.splice(ts, 1), !0)
      }
      makeObserverTopPriority(ss) {
        this._remove(ss, !1), this._observers.unshift(ss)
      }
      makeObserverBottomPriority(ss) {
        this._remove(ss, !1), this._observers.push(ss)
      }
      notifyObservers(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          ts = arguments.length > 2 ? arguments[2] : void 0,
          ks = arguments.length > 3 ? arguments[3] : void 0,
          os = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
        const Es = this._eventState;
        Es.mask = Cs, Es.target = ts, Es.currentTarget = ks, Es.skipNextObservers = !1, Es.lastReturnValue = ss, Es.userInfo = os;
        for (const Ps of this._observers)
          if (!Ps._willBeUnregistered && (Ps.mask & Cs && (Ps.unregisterOnNextCall && this._deferUnregister(Ps), Ps.scope ? Es.lastReturnValue = Ps.callback.apply(Ps.scope, [ss, Es]) : Es.lastReturnValue = Ps.callback(ss, Es)), Es.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Cs), ss._willBeUnregistered) return;
        const ks = this._eventState;
        ks.mask = ts, ks.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(Cs, ks)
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
        const ss = new Ps;
        return ss._observers = this._observers.slice(0), ss
      }
      hasSpecificMask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Cs of this._observers)
          if (Cs.mask & ss || Cs.mask === ss) return !0;
        return !1
      }
    }
  },
  67141: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      AsyncLoop: () => ks.e,
      RegisterTools: () => ks.g,
      Tools: () => ks.h,
      className: () => ks.i
    });
    var ks = ts(43686);
    (0, ks.g)()
  },
  40220: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      g: () => os
    });
    const ks = {};

    function os(ss, Cs) {
      ks[ss] = Cs
    }

    function Es(ss) {
      return ks[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);