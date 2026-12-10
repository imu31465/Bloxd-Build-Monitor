export const id = 306;
export const ids = [306];
export const modules = {
  41274: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41280);
    class ON {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    ON.Instances = [], ON.OnEnginesDisposedObservable = new tN.c, ON._LastCreatedScene = null, ON.UseFallbackTexture = !0, ON.FallbackTexture = ""
  },
  42986: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(42991);
    const ON = (NN, nN, eN) => NN ? NN.getClassName && "Mesh" === NN.getClassName() ? null : !NN.getClassName || "SubMesh" !== NN.getClassName() && "PhysicsBody" !== NN.getClassName() ? NN.clone ? NN.clone() : Array.isArray(NN) ? NN.slice() : eN && "object" === typeof NN ? {
      ...NN
    } : null : NN.clone(nN) : null;
    class VN {
      static DeepCopy(NN, nN, eN, VN) {
        let uN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KN = function(NN) {
          const nN = [];
          do {
            const eN = Object.getOwnPropertyNames(NN);
            for (const NN of eN) - 1 === nN.indexOf(NN) && nN.push(NN)
          } while (NN = Object.getPrototypeOf(NN));
          return nN
        }(NN);
        for (const FN of KN) {
          if ("_" === FN[0] && (!VN || -1 === VN.indexOf(FN))) continue;
          if (FN.endsWith("Observable")) continue;
          if (eN && -1 !== eN.indexOf(FN)) continue;
          const KN = NN[FN],
            fN = typeof KN;
          if ("function" !== fN) try {
            if ("object" === fN)
              if (KN instanceof Uint8Array) nN[FN] = Uint8Array.from(KN);
              else if (KN instanceof Array) {
              if (nN[FN] = [], KN.length > 0)
                if ("object" == typeof KN[0])
                  for (let NN = 0; NN < KN.length; NN++) {
                    const eN = ON(KN[NN], nN, uN); - 1 === nN[FN].indexOf(eN) && nN[FN].push(eN)
                  } else nN[FN] = KN.slice(0)
            } else nN[FN] = ON(KN, nN, uN);
            else nN[FN] = KN
          } catch (HN) {
            tN.c.Warn(HN.message)
          }
        }
      }
    }
  },
  42121: (NN, nN, eN) => {
    function tN() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (NN => {
        const nN = 16 * Math.random() | 0;
        return ("x" === NN ? nN : 3 & nN | 8).toString(16)
      }))
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  42991: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      static _CheckLimit(NN, nN) {
        let eN = tN._LogLimitOutputs[NN];
        return eN ? eN.current++ : (eN = {
          limit: nN,
          current: 1
        }, tN._LogLimitOutputs[NN] = eN), eN.current <= eN.limit
      }
      static _GenerateLimitMessage(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eN = tN._LogLimitOutputs[NN];
        if (!eN || !tN.MessageLimitReached) return;
        const ON = this._Levels[nN];
        eN.current === eN.limit && tN[ON.name](tN.MessageLimitReached.replace(/%LIMIT%/g, "" + eN.limit).replace(/%TYPE%/g, ON.name ?? ""))
      }
      static _AddLogEntry(NN) {
        tN._LogCache = NN + tN._LogCache, tN.OnNewCacheEntry && tN.OnNewCacheEntry(NN)
      }
      static _FormatMessage(NN) {
        const nN = NN => NN < 10 ? "0" + NN : "" + NN,
          eN = new Date;
        return "[" + nN(eN.getHours()) + ":" + nN(eN.getMinutes()) + ":" + nN(eN.getSeconds()) + "]: " + NN
      }
      static _LogDisabled(NN, nN) {}
      static _LogEnabled() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const ON = Array.isArray(nN) ? nN[0] : nN;
        if (void 0 !== eN && !tN._CheckLimit(ON, eN)) return;
        const VN = tN._FormatMessage(ON),
          uN = this._Levels[NN],
          KN = Array.isArray(nN) ? nN.slice(1) : [];
        uN.logFunc && uN.logFunc("BJS - " + VN, ...KN);
        const HN = `<div style='color:${uN.color}'>${VN}</div><br>`;
        tN._AddLogEntry(HN), tN._GenerateLimitMessage(ON, NN)
      }
      static get LogCache() {
        return tN._LogCache
      }
      static ClearLogCache() {
        tN._LogCache = "", tN._LogLimitOutputs = {}, tN.errorsCount = 0
      }
      static set LogLevels(NN) {
        tN.Log = tN._LogDisabled, tN.Warn = tN._LogDisabled, tN.Error = tN._LogDisabled;
        const nN = [tN.MessageLogLevel, tN.WarningLogLevel, tN.ErrorLogLevel];
        for (const eN of nN)
          if ((NN & eN) === eN) {
            const NN = this._Levels[eN];
            tN[NN.name] = tN._LogEnabled.bind(tN, eN)
          }
      }
    }
    tN.NoneLogLevel = 0, tN.MessageLogLevel = 1, tN.WarningLogLevel = 2, tN.ErrorLogLevel = 4, tN.AllLogLevel = 7, tN.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tN._LogCache = "", tN._LogLimitOutputs = {}, tN._Levels = [{}, {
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
    }], tN.errorsCount = 0, tN.Log = tN._LogEnabled.bind(tN, tN.MessageLogLevel), tN.Warn = tN._LogEnabled.bind(tN, tN.WarningLogLevel), tN.Error = tN._LogEnabled.bind(tN, tN.ErrorLogLevel)
  },
  41280: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    const tN = "undefined" !== typeof WeakRef;
    class ON {
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(NN, nN, eN, tN)
      }
      initialize(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = NN, this.skipNextObservers = nN, this.target = eN, this.currentTarget = tN, this
      }
    }
    class VN {
      constructor(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = NN, this.mask = nN, this.scope = eN, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(NN)
      }
    }
    class uN {
      static FromPromise(NN, nN) {
        const eN = new uN;
        return NN.then((NN => {
          eN.notifyObservers(NN)
        })).catch((NN => {
          if (!nN) throw NN;
          nN.notifyObservers(NN)
        })), eN
      }
      get observers() {
        return this._observers
      }
      constructor(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = nN, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new ON(0), NN && (this._onObserverAdded = NN)
      }
      add(NN) {
        let nN = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          eN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!NN) return null;
        const ON = new VN(NN, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        ON.unregisterOnNextCall = eN, nN ? this._observers.unshift(ON) : this._observers.push(ON), this._onObserverAdded && this._onObserverAdded(ON), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(ON, this._lastNotifiedValue);
        const uN = tN ? new WeakRef(this) : {
          deref: () => this
        };
        return ON._remove = function() {
          let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const nN = uN.deref();
          nN && (NN ? nN.remove(ON) : nN._remove(ON))
        }, ON
      }
      addOnce(NN) {
        return this.add(NN, void 0, void 0, void 0, !0)
      }
      remove(NN) {
        if (!NN) return !1;
        NN._remove = null;
        return -1 !== this._observers.indexOf(NN) && (this._deferUnregister(NN), !0)
      }
      removeCallback(NN, nN) {
        for (let eN = 0; eN < this._observers.length; eN++) {
          const tN = this._observers[eN];
          if (!tN._willBeUnregistered && (tN.callback === NN && (!nN || nN === tN.scope))) return this._deferUnregister(tN), !0
        }
        return !1
      }
      _deferUnregister(NN) {
        NN._willBeUnregistered || (this._numObserversMarkedAsDeleted++, NN.unregisterOnNextCall = !1, NN._willBeUnregistered = !0, setTimeout((() => {
          this._remove(NN)
        }), 0))
      }
      _remove(NN) {
        let nN = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!NN) return !1;
        const eN = this._observers.indexOf(NN);
        return -1 !== eN && (nN && this._numObserversMarkedAsDeleted--, this._observers.splice(eN, 1), !0)
      }
      makeObserverTopPriority(NN) {
        this._remove(NN, !1), this._observers.unshift(NN)
      }
      makeObserverBottomPriority(NN) {
        this._remove(NN, !1), this._observers.push(NN)
      }
      notifyObservers(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          eN = arguments.length > 2 ? arguments[2] : void 0,
          tN = arguments.length > 3 ? arguments[3] : void 0,
          ON = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = NN), !this._observers.length) return !0;
        const VN = this._eventState;
        VN.mask = nN, VN.target = eN, VN.currentTarget = tN, VN.skipNextObservers = !1, VN.lastReturnValue = NN, VN.userInfo = ON;
        for (const uN of this._observers)
          if (!uN._willBeUnregistered && (uN.mask & nN && (uN.unregisterOnNextCall && this._deferUnregister(uN), uN.scope ? VN.lastReturnValue = uN.callback.apply(uN.scope, [NN, VN]) : VN.lastReturnValue = uN.callback(NN, VN)), VN.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(NN, nN) {
        let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = nN), NN._willBeUnregistered) return;
        const tN = this._eventState;
        tN.mask = eN, tN.skipNextObservers = !1, NN.unregisterOnNextCall && this._deferUnregister(NN), NN.callback(nN, tN)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const NN = this._observers.pop();
          NN && (NN._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const NN = new uN;
        return NN._observers = this._observers.slice(0), NN
      }
      hasSpecificMask() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const nN of this._observers)
          if (nN.mask & NN || nN.mask === NN) return !0;
        return !1
      }
    }
  },
  68490: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      AsyncLoop: () => tN.e,
      RegisterTools: () => tN.h,
      Tools: () => tN.l,
      className: () => tN.n
    });
    var tN = eN(44874);
    (0, tN.h)()
  },
  41304: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      e: () => ON
    });
    const tN = {};

    function ON(NN, nN) {
      tN[NN] = nN
    }

    function VN(NN) {
      return tN[NN]
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);