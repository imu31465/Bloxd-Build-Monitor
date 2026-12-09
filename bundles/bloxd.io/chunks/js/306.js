export const id = 306;
export const ids = [306];
export const modules = {
  41251: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(41258);
    class Rt {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Rt.Instances = [], Rt.OnEnginesDisposedObservable = new Lt.c, Rt._LastCreatedScene = null, Rt.UseFallbackTexture = !0, Rt.FallbackTexture = ""
  },
  42956: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(42964);
    const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(pt) : null;
    class At {
      static DeepCopy(tt, pt, ht, At) {
        let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ut = function(tt) {
          const pt = [];
          do {
            const ht = Object.getOwnPropertyNames(tt);
            for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return pt
        }(tt);
        for (const et of Ut) {
          if ("_" === et[0] && (!At || -1 === At.indexOf(et))) continue;
          if (et.endsWith("Observable")) continue;
          if (ht && -1 !== ht.indexOf(et)) continue;
          const Ut = tt[et],
            kt = typeof Ut;
          if ("function" !== kt) try {
            if ("object" === kt)
              if (Ut instanceof Uint8Array) pt[et] = Uint8Array.from(Ut);
              else if (Ut instanceof Array) {
              if (pt[et] = [], Ut.length > 0)
                if ("object" == typeof Ut[0])
                  for (let tt = 0; tt < Ut.length; tt++) {
                    const ht = Rt(Ut[tt], pt, bt); - 1 === pt[et].indexOf(ht) && pt[et].push(ht)
                  } else pt[et] = Ut.slice(0)
            } else pt[et] = Rt(Ut, pt, bt);
            else pt[et] = Ut
          } catch (Gt) {
            Lt.c.Warn(Gt.message)
          }
        }
      }
    }
  },
  42119: (tt, pt, ht) => {
    function Lt() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
        const pt = 16 * Math.random() | 0;
        return ("x" === tt ? pt : 3 & pt | 8).toString(16)
      }))
    }
    ht.d(pt, {
      e: () => Lt
    })
  },
  42964: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {
      static _CheckLimit(tt, pt) {
        let ht = Lt._LogLimitOutputs[tt];
        return ht ? ht.current++ : (ht = {
          limit: pt,
          current: 1
        }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
      }
      static _GenerateLimitMessage(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ht = Lt._LogLimitOutputs[tt];
        if (!ht || !Lt.MessageLimitReached) return;
        const Rt = this._Levels[pt];
        ht.current === ht.limit && Lt[Rt.name](Lt.MessageLimitReached.replace(/%LIMIT%/g, "" + ht.limit).replace(/%TYPE%/g, Rt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        Lt._LogCache = tt + Lt._LogCache, Lt.OnNewCacheEntry && Lt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const pt = tt => tt < 10 ? "0" + tt : "" + tt,
          ht = new Date;
        return "[" + pt(ht.getHours()) + ":" + pt(ht.getMinutes()) + ":" + pt(ht.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, pt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Rt = Array.isArray(pt) ? pt[0] : pt;
        if (void 0 !== ht && !Lt._CheckLimit(Rt, ht)) return;
        const At = Lt._FormatMessage(Rt),
          bt = this._Levels[tt],
          Ut = Array.isArray(pt) ? pt.slice(1) : [];
        bt.logFunc && bt.logFunc("BJS - " + At, ...Ut);
        const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
        Lt._AddLogEntry(Gt), Lt._GenerateLimitMessage(Rt, tt)
      }
      static get LogCache() {
        return Lt._LogCache
      }
      static ClearLogCache() {
        Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt.errorsCount = 0
      }
      static set LogLevels(tt) {
        Lt.Log = Lt._LogDisabled, Lt.Warn = Lt._LogDisabled, Lt.Error = Lt._LogDisabled;
        const pt = [Lt.MessageLogLevel, Lt.WarningLogLevel, Lt.ErrorLogLevel];
        for (const ht of pt)
          if ((tt & ht) === ht) {
            const tt = this._Levels[ht];
            Lt[tt.name] = Lt._LogEnabled.bind(Lt, ht)
          }
      }
    }
    Lt.NoneLogLevel = 0, Lt.MessageLogLevel = 1, Lt.WarningLogLevel = 2, Lt.ErrorLogLevel = 4, Lt.AllLogLevel = 7, Lt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt._Levels = [{}, {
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
    }], Lt.errorsCount = 0, Lt.Log = Lt._LogEnabled.bind(Lt, Lt.MessageLogLevel), Lt.Warn = Lt._LogEnabled.bind(Lt, Lt.WarningLogLevel), Lt.Error = Lt._LogEnabled.bind(Lt, Lt.ErrorLogLevel)
  },
  41258: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    const Lt = "undefined" !== typeof WeakRef;
    class Rt {
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(tt, pt, ht, Lt)
      }
      initialize(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = tt, this.skipNextObservers = pt, this.target = ht, this.currentTarget = Lt, this
      }
    }
    class At {
      constructor(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = tt, this.mask = pt, this.scope = ht, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(tt)
      }
    }
    class bt {
      static FromPromise(tt, pt) {
        const ht = new bt;
        return tt.then((tt => {
          ht.notifyObservers(tt)
        })).catch((tt => {
          if (!pt) throw tt;
          pt.notifyObservers(tt)
        })), ht
      }
      get observers() {
        return this._observers
      }
      constructor(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = pt, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Rt(0), tt && (this._onObserverAdded = tt)
      }
      add(tt) {
        let pt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          ht = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!tt) return null;
        const Rt = new At(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Rt.unregisterOnNextCall = ht, pt ? this._observers.unshift(Rt) : this._observers.push(Rt), this._onObserverAdded && this._onObserverAdded(Rt), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Rt, this._lastNotifiedValue);
        const bt = Lt ? new WeakRef(this) : {
          deref: () => this
        };
        return Rt._remove = function() {
          let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const pt = bt.deref();
          pt && (tt ? pt.remove(Rt) : pt._remove(Rt))
        }, Rt
      }
      addOnce(tt) {
        return this.add(tt, void 0, void 0, void 0, !0)
      }
      remove(tt) {
        if (!tt) return !1;
        tt._remove = null;
        return -1 !== this._observers.indexOf(tt) && (this._deferUnregister(tt), !0)
      }
      removeCallback(tt, pt) {
        for (let ht = 0; ht < this._observers.length; ht++) {
          const Lt = this._observers[ht];
          if (!Lt._willBeUnregistered && (Lt.callback === tt && (!pt || pt === Lt.scope))) return this._deferUnregister(Lt), !0
        }
        return !1
      }
      _deferUnregister(tt) {
        tt._willBeUnregistered || (this._numObserversMarkedAsDeleted++, tt.unregisterOnNextCall = !1, tt._willBeUnregistered = !0, setTimeout((() => {
          this._remove(tt)
        }), 0))
      }
      _remove(tt) {
        let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!tt) return !1;
        const ht = this._observers.indexOf(tt);
        return -1 !== ht && (pt && this._numObserversMarkedAsDeleted--, this._observers.splice(ht, 1), !0)
      }
      makeObserverTopPriority(tt) {
        this._remove(tt, !1), this._observers.unshift(tt)
      }
      makeObserverBottomPriority(tt) {
        this._remove(tt, !1), this._observers.push(tt)
      }
      notifyObservers(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          ht = arguments.length > 2 ? arguments[2] : void 0,
          Lt = arguments.length > 3 ? arguments[3] : void 0,
          Rt = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = tt), !this._observers.length) return !0;
        const At = this._eventState;
        At.mask = pt, At.target = ht, At.currentTarget = Lt, At.skipNextObservers = !1, At.lastReturnValue = tt, At.userInfo = Rt;
        for (const bt of this._observers)
          if (!bt._willBeUnregistered && (bt.mask & pt && (bt.unregisterOnNextCall && this._deferUnregister(bt), bt.scope ? At.lastReturnValue = bt.callback.apply(bt.scope, [tt, At]) : At.lastReturnValue = bt.callback(tt, At)), At.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = pt), tt._willBeUnregistered) return;
        const Lt = this._eventState;
        Lt.mask = ht, Lt.skipNextObservers = !1, tt.unregisterOnNextCall && this._deferUnregister(tt), tt.callback(pt, Lt)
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
        const tt = new bt;
        return tt._observers = this._observers.slice(0), tt
      }
      hasSpecificMask() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const pt of this._observers)
          if (pt.mask & tt || pt.mask === tt) return !0;
        return !1
      }
    }
  },
  68398: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      AsyncLoop: () => Lt.b,
      RegisterTools: () => Lt.f,
      Tools: () => Lt.j,
      className: () => Lt.m
    });
    var Lt = ht(44928);
    (0, Lt.f)()
  },
  41278: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Rt
    });
    const Lt = {};

    function Rt(tt, pt) {
      Lt[tt] = pt
    }

    function At(tt) {
      return Lt[tt]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);