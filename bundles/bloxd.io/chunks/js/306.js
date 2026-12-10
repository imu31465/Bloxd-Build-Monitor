export const id = 306;
export const ids = [306];
export const modules = {
  41116: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => ns
    });
    var us = Gs(41119);
    class ns {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    ns.Instances = [], ns.OnEnginesDisposedObservable = new us.b, ns._LastCreatedScene = null, ns.UseFallbackTexture = !0, ns.FallbackTexture = ""
  },
  42718: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(42727);
    const ns = (ss, ws, Gs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : Gs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ws) : null;
    class cs {
      static DeepCopy(ss, ws, Gs, cs) {
        let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ks = function(ss) {
          const ws = [];
          do {
            const Gs = Object.getOwnPropertyNames(ss);
            for (const ss of Gs) - 1 === ws.indexOf(ss) && ws.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ws
        }(ss);
        for (const os of Ks) {
          if ("_" === os[0] && (!cs || -1 === cs.indexOf(os))) continue;
          if (os.endsWith("Observable")) continue;
          if (Gs && -1 !== Gs.indexOf(os)) continue;
          const Ks = ss[os],
            Zs = typeof Ks;
          if ("function" !== Zs) try {
            if ("object" === Zs)
              if (Ks instanceof Uint8Array) ws[os] = Uint8Array.from(Ks);
              else if (Ks instanceof Array) {
              if (ws[os] = [], Ks.length > 0)
                if ("object" == typeof Ks[0])
                  for (let ss = 0; ss < Ks.length; ss++) {
                    const Gs = ns(Ks[ss], ws, Es); - 1 === ws[os].indexOf(Gs) && ws[os].push(Gs)
                  } else ws[os] = Ks.slice(0)
            } else ws[os] = ns(Ks, ws, Es);
            else ws[os] = Ks
          } catch (bs) {
            us.c.Warn(bs.message)
          }
        }
      }
    }
  },
  41901: (ss, ws, Gs) => {
    function us() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ws = 16 * Math.random() | 0;
        return ("x" === ss ? ws : 3 & ws | 8).toString(16)
      }))
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  42727: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    class us {
      static _CheckLimit(ss, ws) {
        let Gs = us._LogLimitOutputs[ss];
        return Gs ? Gs.current++ : (Gs = {
          limit: ws,
          current: 1
        }, us._LogLimitOutputs[ss] = Gs), Gs.current <= Gs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Gs = us._LogLimitOutputs[ss];
        if (!Gs || !us.MessageLimitReached) return;
        const ns = this._Levels[ws];
        Gs.current === Gs.limit && us[ns.name](us.MessageLimitReached.replace(/%LIMIT%/g, "" + Gs.limit).replace(/%TYPE%/g, ns.name ?? ""))
      }
      static _AddLogEntry(ss) {
        us._LogCache = ss + us._LogCache, us.OnNewCacheEntry && us.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ws = ss => ss < 10 ? "0" + ss : "" + ss,
          Gs = new Date;
        return "[" + ws(Gs.getHours()) + ":" + ws(Gs.getMinutes()) + ":" + ws(Gs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ws) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const ns = Array.isArray(ws) ? ws[0] : ws;
        if (void 0 !== Gs && !us._CheckLimit(ns, Gs)) return;
        const cs = us._FormatMessage(ns),
          Es = this._Levels[ss],
          Ks = Array.isArray(ws) ? ws.slice(1) : [];
        Es.logFunc && Es.logFunc("BJS - " + cs, ...Ks);
        const bs = `<div style='color:${Es.color}'>${cs}</div><br>`;
        us._AddLogEntry(bs), us._GenerateLimitMessage(ns, ss)
      }
      static get LogCache() {
        return us._LogCache
      }
      static ClearLogCache() {
        us._LogCache = "", us._LogLimitOutputs = {}, us.errorsCount = 0
      }
      static set LogLevels(ss) {
        us.Log = us._LogDisabled, us.Warn = us._LogDisabled, us.Error = us._LogDisabled;
        const ws = [us.MessageLogLevel, us.WarningLogLevel, us.ErrorLogLevel];
        for (const Gs of ws)
          if ((ss & Gs) === Gs) {
            const ss = this._Levels[Gs];
            us[ss.name] = us._LogEnabled.bind(us, Gs)
          }
      }
    }
    us.NoneLogLevel = 0, us.MessageLogLevel = 1, us.WarningLogLevel = 2, us.ErrorLogLevel = 4, us.AllLogLevel = 7, us.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", us._LogCache = "", us._LogLimitOutputs = {}, us._Levels = [{}, {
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
    }], us.errorsCount = 0, us.Log = us._LogEnabled.bind(us, us.MessageLogLevel), us.Warn = us._LogEnabled.bind(us, us.WarningLogLevel), us.Error = us._LogEnabled.bind(us, us.ErrorLogLevel)
  },
  41119: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Es
    });
    const us = "undefined" !== typeof WeakRef;
    class ns {
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ss, ws, Gs, us)
      }
      initialize(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ss, this.skipNextObservers = ws, this.target = Gs, this.currentTarget = us, this
      }
    }
    class cs {
      constructor(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ss, this.mask = ws, this.scope = Gs, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ss)
      }
    }
    class Es {
      static FromPromise(ss, ws) {
        const Gs = new Es;
        return ss.then((ss => {
          Gs.notifyObservers(ss)
        })).catch((ss => {
          if (!ws) throw ss;
          ws.notifyObservers(ss)
        })), Gs
      }
      get observers() {
        return this._observers
      }
      constructor(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = ws, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new ns(0), ss && (this._onObserverAdded = ss)
      }
      add(ss) {
        let ws = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Gs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ss) return null;
        const ns = new cs(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        ns.unregisterOnNextCall = Gs, ws ? this._observers.unshift(ns) : this._observers.push(ns), this._onObserverAdded && this._onObserverAdded(ns), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(ns, this._lastNotifiedValue);
        const Es = us ? new WeakRef(this) : {
          deref: () => this
        };
        return ns._remove = function() {
          let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const ws = Es.deref();
          ws && (ss ? ws.remove(ns) : ws._remove(ns))
        }, ns
      }
      addOnce(ss) {
        return this.add(ss, void 0, void 0, void 0, !0)
      }
      remove(ss) {
        if (!ss) return !1;
        ss._remove = null;
        return -1 !== this._observers.indexOf(ss) && (this._deferUnregister(ss), !0)
      }
      removeCallback(ss, ws) {
        for (let Gs = 0; Gs < this._observers.length; Gs++) {
          const us = this._observers[Gs];
          if (!us._willBeUnregistered && (us.callback === ss && (!ws || ws === us.scope))) return this._deferUnregister(us), !0
        }
        return !1
      }
      _deferUnregister(ss) {
        ss._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ss.unregisterOnNextCall = !1, ss._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ss)
        }), 0))
      }
      _remove(ss) {
        let ws = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ss) return !1;
        const Gs = this._observers.indexOf(ss);
        return -1 !== Gs && (ws && this._numObserversMarkedAsDeleted--, this._observers.splice(Gs, 1), !0)
      }
      makeObserverTopPriority(ss) {
        this._remove(ss, !1), this._observers.unshift(ss)
      }
      makeObserverBottomPriority(ss) {
        this._remove(ss, !1), this._observers.push(ss)
      }
      notifyObservers(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Gs = arguments.length > 2 ? arguments[2] : void 0,
          us = arguments.length > 3 ? arguments[3] : void 0,
          ns = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ss), !this._observers.length) return !0;
        const cs = this._eventState;
        cs.mask = ws, cs.target = Gs, cs.currentTarget = us, cs.skipNextObservers = !1, cs.lastReturnValue = ss, cs.userInfo = ns;
        for (const Es of this._observers)
          if (!Es._willBeUnregistered && (Es.mask & ws && (Es.unregisterOnNextCall && this._deferUnregister(Es), Es.scope ? cs.lastReturnValue = Es.callback.apply(Es.scope, [ss, cs]) : cs.lastReturnValue = Es.callback(ss, cs)), cs.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ws), ss._willBeUnregistered) return;
        const us = this._eventState;
        us.mask = Gs, us.skipNextObservers = !1, ss.unregisterOnNextCall && this._deferUnregister(ss), ss.callback(ws, us)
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
        const ss = new Es;
        return ss._observers = this._observers.slice(0), ss
      }
      hasSpecificMask() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const ws of this._observers)
          if (ws.mask & ss || ws.mask === ss) return !0;
        return !1
      }
    }
  },
  68203: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      AsyncLoop: () => us.c,
      RegisterTools: () => us.g,
      Tools: () => us.h,
      className: () => us.i
    });
    var us = Gs(44603);
    (0, us.g)()
  },
  41135: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    const us = {};

    function ns(ss, ws) {
      us[ss] = ws
    }

    function cs(ss) {
      return us[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);