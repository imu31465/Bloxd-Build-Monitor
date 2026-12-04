export const id = 292;
export const ids = [292];
export const modules = {
  40093: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => sF
    });
    var KF = IF(40097);
    class sF {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    sF.Instances = [], sF.OnEnginesDisposedObservable = new KF.c, sF._LastCreatedScene = null, sF.UseFallbackTexture = !0, sF.FallbackTexture = ""
  },
  41713: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(41720);
    const sF = (FF, cF, IF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : IF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(cF) : null;
    class AF {
      static DeepCopy(FF, cF, IF, AF) {
        let uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const iF = function(FF) {
          const cF = [];
          do {
            const IF = Object.getOwnPropertyNames(FF);
            for (const FF of IF) - 1 === cF.indexOf(FF) && cF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return cF
        }(FF);
        for (const oF of iF) {
          if ("_" === oF[0] && (!AF || -1 === AF.indexOf(oF))) continue;
          if (oF.endsWith("Observable")) continue;
          if (IF && -1 !== IF.indexOf(oF)) continue;
          const iF = FF[oF],
            rF = typeof iF;
          if ("function" !== rF) try {
            if ("object" === rF)
              if (iF instanceof Uint8Array) cF[oF] = Uint8Array.from(iF);
              else if (iF instanceof Array) {
              if (cF[oF] = [], iF.length > 0)
                if ("object" == typeof iF[0])
                  for (let FF = 0; FF < iF.length; FF++) {
                    const IF = sF(iF[FF], cF, uF); - 1 === cF[oF].indexOf(IF) && cF[oF].push(IF)
                  } else cF[oF] = iF.slice(0)
            } else cF[oF] = sF(iF, cF, uF);
            else cF[oF] = iF
          } catch (bF) {
            KF.e.Warn(bF.message)
          }
        }
      }
    }
  },
  40896: (FF, cF, IF) => {
    function KF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const cF = 16 * Math.random() | 0;
        return ("x" === FF ? cF : 3 & cF | 8).toString(16)
      }))
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  41720: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    class KF {
      static _CheckLimit(FF, cF) {
        let IF = KF._LogLimitOutputs[FF];
        return IF ? IF.current++ : (IF = {
          limit: cF,
          current: 1
        }, KF._LogLimitOutputs[FF] = IF), IF.current <= IF.limit
      }
      static _GenerateLimitMessage(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const IF = KF._LogLimitOutputs[FF];
        if (!IF || !KF.MessageLimitReached) return;
        const sF = this._Levels[cF];
        IF.current === IF.limit && KF[sF.name](KF.MessageLimitReached.replace(/%LIMIT%/g, "" + IF.limit).replace(/%TYPE%/g, sF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        KF._LogCache = FF + KF._LogCache, KF.OnNewCacheEntry && KF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const cF = FF => FF < 10 ? "0" + FF : "" + FF,
          IF = new Date;
        return "[" + cF(IF.getHours()) + ":" + cF(IF.getMinutes()) + ":" + cF(IF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, cF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const sF = Array.isArray(cF) ? cF[0] : cF;
        if (void 0 !== IF && !KF._CheckLimit(sF, IF)) return;
        const AF = KF._FormatMessage(sF),
          uF = this._Levels[FF],
          iF = Array.isArray(cF) ? cF.slice(1) : [];
        uF.logFunc && uF.logFunc("BJS - " + AF, ...iF);
        const bF = `<div style='color:${uF.color}'>${AF}</div><br>`;
        KF._AddLogEntry(bF), KF._GenerateLimitMessage(sF, FF)
      }
      static get LogCache() {
        return KF._LogCache
      }
      static ClearLogCache() {
        KF._LogCache = "", KF._LogLimitOutputs = {}, KF.errorsCount = 0
      }
      static set LogLevels(FF) {
        KF.Log = KF._LogDisabled, KF.Warn = KF._LogDisabled, KF.Error = KF._LogDisabled;
        const cF = [KF.MessageLogLevel, KF.WarningLogLevel, KF.ErrorLogLevel];
        for (const IF of cF)
          if ((FF & IF) === IF) {
            const FF = this._Levels[IF];
            KF[FF.name] = KF._LogEnabled.bind(KF, IF)
          }
      }
    }
    KF.NoneLogLevel = 0, KF.MessageLogLevel = 1, KF.WarningLogLevel = 2, KF.ErrorLogLevel = 4, KF.AllLogLevel = 7, KF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", KF._LogCache = "", KF._LogLimitOutputs = {}, KF._Levels = [{}, {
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
    }], KF.errorsCount = 0, KF.Log = KF._LogEnabled.bind(KF, KF.MessageLogLevel), KF.Warn = KF._LogEnabled.bind(KF, KF.WarningLogLevel), KF.Error = KF._LogEnabled.bind(KF, KF.ErrorLogLevel)
  },
  40097: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => uF
    });
    const KF = "undefined" !== typeof WeakRef;
    class sF {
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(FF, cF, IF, KF)
      }
      initialize(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = FF, this.skipNextObservers = cF, this.target = IF, this.currentTarget = KF, this
      }
    }
    class AF {
      constructor(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = FF, this.mask = cF, this.scope = IF, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(FF)
      }
    }
    class uF {
      static FromPromise(FF, cF) {
        const IF = new uF;
        return FF.then((FF => {
          IF.notifyObservers(FF)
        })).catch((FF => {
          if (!cF) throw FF;
          cF.notifyObservers(FF)
        })), IF
      }
      get observers() {
        return this._observers
      }
      constructor(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = cF, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sF(0), FF && (this._onObserverAdded = FF)
      }
      add(FF) {
        let cF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          IF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!FF) return null;
        const sF = new AF(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        sF.unregisterOnNextCall = IF, cF ? this._observers.unshift(sF) : this._observers.push(sF), this._onObserverAdded && this._onObserverAdded(sF), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(sF, this._lastNotifiedValue);
        const uF = KF ? new WeakRef(this) : {
          deref: () => this
        };
        return sF._remove = function() {
          let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const cF = uF.deref();
          cF && (FF ? cF.remove(sF) : cF._remove(sF))
        }, sF
      }
      addOnce(FF) {
        return this.add(FF, void 0, void 0, void 0, !0)
      }
      remove(FF) {
        if (!FF) return !1;
        FF._remove = null;
        return -1 !== this._observers.indexOf(FF) && (this._deferUnregister(FF), !0)
      }
      removeCallback(FF, cF) {
        for (let IF = 0; IF < this._observers.length; IF++) {
          const KF = this._observers[IF];
          if (!KF._willBeUnregistered && (KF.callback === FF && (!cF || cF === KF.scope))) return this._deferUnregister(KF), !0
        }
        return !1
      }
      _deferUnregister(FF) {
        FF._willBeUnregistered || (this._numObserversMarkedAsDeleted++, FF.unregisterOnNextCall = !1, FF._willBeUnregistered = !0, setTimeout((() => {
          this._remove(FF)
        }), 0))
      }
      _remove(FF) {
        let cF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!FF) return !1;
        const IF = this._observers.indexOf(FF);
        return -1 !== IF && (cF && this._numObserversMarkedAsDeleted--, this._observers.splice(IF, 1), !0)
      }
      makeObserverTopPriority(FF) {
        this._remove(FF, !1), this._observers.unshift(FF)
      }
      makeObserverBottomPriority(FF) {
        this._remove(FF, !1), this._observers.push(FF)
      }
      notifyObservers(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          IF = arguments.length > 2 ? arguments[2] : void 0,
          KF = arguments.length > 3 ? arguments[3] : void 0,
          sF = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = FF), !this._observers.length) return !0;
        const AF = this._eventState;
        AF.mask = cF, AF.target = IF, AF.currentTarget = KF, AF.skipNextObservers = !1, AF.lastReturnValue = FF, AF.userInfo = sF;
        for (const uF of this._observers)
          if (!uF._willBeUnregistered && (uF.mask & cF && (uF.unregisterOnNextCall && this._deferUnregister(uF), uF.scope ? AF.lastReturnValue = uF.callback.apply(uF.scope, [FF, AF]) : AF.lastReturnValue = uF.callback(FF, AF)), AF.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(FF, cF) {
        let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = cF), FF._willBeUnregistered) return;
        const KF = this._eventState;
        KF.mask = IF, KF.skipNextObservers = !1, FF.unregisterOnNextCall && this._deferUnregister(FF), FF.callback(cF, KF)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const FF = this._observers.pop();
          FF && (FF._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const FF = new uF;
        return FF._observers = this._observers.slice(0), FF
      }
      hasSpecificMask() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const cF of this._observers)
          if (cF.mask & FF || cF.mask === FF) return !0;
        return !1
      }
    }
  },
  67016: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      AsyncLoop: () => KF.e,
      RegisterTools: () => KF.i,
      Tools: () => KF.l,
      className: () => KF.n
    });
    var KF = IF(43558);
    (0, KF.i)()
  },
  40111: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      i: () => sF
    });
    const KF = {};

    function sF(FF, cF) {
      KF[FF] = cF
    }

    function AF(FF) {
      return KF[FF]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);