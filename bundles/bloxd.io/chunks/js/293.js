export const id = 293;
export const ids = [293];
export const modules = {
  40425: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    var tU = FU(40427);
    class aU {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    aU.Instances = [], aU.OnEnginesDisposedObservable = new tU.c, aU._LastCreatedScene = null, aU.UseFallbackTexture = !0, aU.FallbackTexture = ""
  },
  42042: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(42047);
    const aU = (UU, uU, FU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : FU && "object" === typeof UU ? {
      ...UU
    } : null : UU.clone(uU) : null;
    class gU {
      static DeepCopy(UU, uU, FU, gU) {
        let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nU = function(UU) {
          const uU = [];
          do {
            const FU = Object.getOwnPropertyNames(UU);
            for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
          } while (UU = Object.getPrototypeOf(UU));
          return uU
        }(UU);
        for (const dU of nU) {
          if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
          if (dU.endsWith("Observable")) continue;
          if (FU && -1 !== FU.indexOf(dU)) continue;
          const nU = UU[dU],
            AU = typeof nU;
          if ("function" !== AU) try {
            if ("object" === AU)
              if (nU instanceof Uint8Array) uU[dU] = Uint8Array.from(nU);
              else if (nU instanceof Array) {
              if (uU[dU] = [], nU.length > 0)
                if ("object" == typeof nU[0])
                  for (let UU = 0; UU < nU.length; UU++) {
                    const FU = aU(nU[UU], uU, pU); - 1 === uU[dU].indexOf(FU) && uU[dU].push(FU)
                  } else uU[dU] = nU.slice(0)
            } else uU[dU] = aU(nU, uU, pU);
            else uU[dU] = nU
          } catch (NU) {
            tU.c.Warn(NU.message)
          }
        }
      }
    }
  },
  41232: (UU, uU, FU) => {
    function tU() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
        const uU = 16 * Math.random() | 0;
        return ("x" === UU ? uU : 3 & uU | 8).toString(16)
      }))
    }
    FU.d(uU, {
      d: () => tU
    })
  },
  42047: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      static _CheckLimit(UU, uU) {
        let FU = tU._LogLimitOutputs[UU];
        return FU ? FU.current++ : (FU = {
          limit: uU,
          current: 1
        }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
      }
      static _GenerateLimitMessage(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const FU = tU._LogLimitOutputs[UU];
        if (!FU || !tU.MessageLimitReached) return;
        const aU = this._Levels[uU];
        FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
      }
      static _AddLogEntry(UU) {
        tU._LogCache = UU + tU._LogCache, tU.OnNewCacheEntry && tU.OnNewCacheEntry(UU)
      }
      static _FormatMessage(UU) {
        const uU = UU => UU < 10 ? "0" + UU : "" + UU,
          FU = new Date;
        return "[" + uU(FU.getHours()) + ":" + uU(FU.getMinutes()) + ":" + uU(FU.getSeconds()) + "]: " + UU
      }
      static _LogDisabled(UU, uU) {}
      static _LogEnabled() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const aU = Array.isArray(uU) ? uU[0] : uU;
        if (void 0 !== FU && !tU._CheckLimit(aU, FU)) return;
        const gU = tU._FormatMessage(aU),
          pU = this._Levels[UU],
          nU = Array.isArray(uU) ? uU.slice(1) : [];
        pU.logFunc && pU.logFunc("BJS - " + gU, ...nU);
        const NU = `<div style='color:${pU.color}'>${gU}</div><br>`;
        tU._AddLogEntry(NU), tU._GenerateLimitMessage(aU, UU)
      }
      static get LogCache() {
        return tU._LogCache
      }
      static ClearLogCache() {
        tU._LogCache = "", tU._LogLimitOutputs = {}, tU.errorsCount = 0
      }
      static set LogLevels(UU) {
        tU.Log = tU._LogDisabled, tU.Warn = tU._LogDisabled, tU.Error = tU._LogDisabled;
        const uU = [tU.MessageLogLevel, tU.WarningLogLevel, tU.ErrorLogLevel];
        for (const FU of uU)
          if ((UU & FU) === FU) {
            const UU = this._Levels[FU];
            tU[UU.name] = tU._LogEnabled.bind(tU, FU)
          }
      }
    }
    tU.NoneLogLevel = 0, tU.MessageLogLevel = 1, tU.WarningLogLevel = 2, tU.ErrorLogLevel = 4, tU.AllLogLevel = 7, tU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tU._LogCache = "", tU._LogLimitOutputs = {}, tU._Levels = [{}, {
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
    }], tU.errorsCount = 0, tU.Log = tU._LogEnabled.bind(tU, tU.MessageLogLevel), tU.Warn = tU._LogEnabled.bind(tU, tU.WarningLogLevel), tU.Error = tU._LogEnabled.bind(tU, tU.ErrorLogLevel)
  },
  40427: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    const tU = "undefined" !== typeof WeakRef;
    class aU {
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(UU, uU, FU, tU)
      }
      initialize(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = UU, this.skipNextObservers = uU, this.target = FU, this.currentTarget = tU, this
      }
    }
    class gU {
      constructor(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = UU, this.mask = uU, this.scope = FU, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(UU)
      }
    }
    class pU {
      static FromPromise(UU, uU) {
        const FU = new pU;
        return UU.then((UU => {
          FU.notifyObservers(UU)
        })).catch((UU => {
          if (!uU) throw UU;
          uU.notifyObservers(UU)
        })), FU
      }
      get observers() {
        return this._observers
      }
      constructor(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = uU, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new aU(0), UU && (this._onObserverAdded = UU)
      }
      add(UU) {
        let uU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          FU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!UU) return null;
        const aU = new gU(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        aU.unregisterOnNextCall = FU, uU ? this._observers.unshift(aU) : this._observers.push(aU), this._onObserverAdded && this._onObserverAdded(aU), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(aU, this._lastNotifiedValue);
        const pU = tU ? new WeakRef(this) : {
          deref: () => this
        };
        return aU._remove = function() {
          let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const uU = pU.deref();
          uU && (UU ? uU.remove(aU) : uU._remove(aU))
        }, aU
      }
      addOnce(UU) {
        return this.add(UU, void 0, void 0, void 0, !0)
      }
      remove(UU) {
        if (!UU) return !1;
        UU._remove = null;
        return -1 !== this._observers.indexOf(UU) && (this._deferUnregister(UU), !0)
      }
      removeCallback(UU, uU) {
        for (let FU = 0; FU < this._observers.length; FU++) {
          const tU = this._observers[FU];
          if (!tU._willBeUnregistered && (tU.callback === UU && (!uU || uU === tU.scope))) return this._deferUnregister(tU), !0
        }
        return !1
      }
      _deferUnregister(UU) {
        UU._willBeUnregistered || (this._numObserversMarkedAsDeleted++, UU.unregisterOnNextCall = !1, UU._willBeUnregistered = !0, setTimeout((() => {
          this._remove(UU)
        }), 0))
      }
      _remove(UU) {
        let uU = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!UU) return !1;
        const FU = this._observers.indexOf(UU);
        return -1 !== FU && (uU && this._numObserversMarkedAsDeleted--, this._observers.splice(FU, 1), !0)
      }
      makeObserverTopPriority(UU) {
        this._remove(UU, !1), this._observers.unshift(UU)
      }
      makeObserverBottomPriority(UU) {
        this._remove(UU, !1), this._observers.push(UU)
      }
      notifyObservers(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          FU = arguments.length > 2 ? arguments[2] : void 0,
          tU = arguments.length > 3 ? arguments[3] : void 0,
          aU = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = UU), !this._observers.length) return !0;
        const gU = this._eventState;
        gU.mask = uU, gU.target = FU, gU.currentTarget = tU, gU.skipNextObservers = !1, gU.lastReturnValue = UU, gU.userInfo = aU;
        for (const pU of this._observers)
          if (!pU._willBeUnregistered && (pU.mask & uU && (pU.unregisterOnNextCall && this._deferUnregister(pU), pU.scope ? gU.lastReturnValue = pU.callback.apply(pU.scope, [UU, gU]) : gU.lastReturnValue = pU.callback(UU, gU)), gU.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(UU, uU) {
        let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = uU), UU._willBeUnregistered) return;
        const tU = this._eventState;
        tU.mask = FU, tU.skipNextObservers = !1, UU.unregisterOnNextCall && this._deferUnregister(UU), UU.callback(uU, tU)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const UU = this._observers.pop();
          UU && (UU._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const UU = new pU;
        return UU._observers = this._observers.slice(0), UU
      }
      hasSpecificMask() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const uU of this._observers)
          if (uU.mask & UU || uU.mask === UU) return !0;
        return !1
      }
    }
  },
  67270: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      AsyncLoop: () => tU.d,
      RegisterTools: () => tU.f,
      Tools: () => tU.i,
      className: () => tU.m
    });
    var tU = FU(43859);
    (0, tU.f)()
  },
  40440: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      f: () => aU
    });
    const tU = {};

    function aU(UU, uU) {
      tU[UU] = uU
    }

    function gU(UU) {
      return tU[UU]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);