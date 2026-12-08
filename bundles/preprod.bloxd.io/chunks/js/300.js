export const id = 300;
export const ids = [300];
export const modules = {
  40988: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(40997);
    class fP {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    fP.Instances = [], fP.OnEnginesDisposedObservable = new AP.b, fP._LastCreatedScene = null, fP.UseFallbackTexture = !0, fP.FallbackTexture = ""
  },
  42694: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(42702);
    const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
      ...PP
    } : null : PP.clone(JP) : null;
    class sP {
      static DeepCopy(PP, JP, RP, sP) {
        let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const GP = function(PP) {
          const JP = [];
          do {
            const RP = Object.getOwnPropertyNames(PP);
            for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
          } while (PP = Object.getPrototypeOf(PP));
          return JP
        }(PP);
        for (const wP of GP) {
          if ("_" === wP[0] && (!sP || -1 === sP.indexOf(wP))) continue;
          if (wP.endsWith("Observable")) continue;
          if (RP && -1 !== RP.indexOf(wP)) continue;
          const GP = PP[wP],
            IP = typeof GP;
          if ("function" !== IP) try {
            if ("object" === IP)
              if (GP instanceof Uint8Array) JP[wP] = Uint8Array.from(GP);
              else if (GP instanceof Array) {
              if (JP[wP] = [], GP.length > 0)
                if ("object" == typeof GP[0])
                  for (let PP = 0; PP < GP.length; PP++) {
                    const RP = fP(GP[PP], JP, SP); - 1 === JP[wP].indexOf(RP) && JP[wP].push(RP)
                  } else JP[wP] = GP.slice(0)
            } else JP[wP] = fP(GP, JP, SP);
            else JP[wP] = GP
          } catch (lP) {
            AP.e.Warn(lP.message)
          }
        }
      }
    }
  },
  41835: (PP, JP, RP) => {
    function AP() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
        const JP = 16 * Math.random() | 0;
        return ("x" === PP ? JP : 3 & JP | 8).toString(16)
      }))
    }
    RP.d(JP, {
      e: () => AP
    })
  },
  42702: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      static _CheckLimit(PP, JP) {
        let RP = AP._LogLimitOutputs[PP];
        return RP ? RP.current++ : (RP = {
          limit: JP,
          current: 1
        }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
      }
      static _GenerateLimitMessage(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const RP = AP._LogLimitOutputs[PP];
        if (!RP || !AP.MessageLimitReached) return;
        const fP = this._Levels[JP];
        RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
      }
      static _AddLogEntry(PP) {
        AP._LogCache = PP + AP._LogCache, AP.OnNewCacheEntry && AP.OnNewCacheEntry(PP)
      }
      static _FormatMessage(PP) {
        const JP = PP => PP < 10 ? "0" + PP : "" + PP,
          RP = new Date;
        return "[" + JP(RP.getHours()) + ":" + JP(RP.getMinutes()) + ":" + JP(RP.getSeconds()) + "]: " + PP
      }
      static _LogDisabled(PP, JP) {}
      static _LogEnabled() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const fP = Array.isArray(JP) ? JP[0] : JP;
        if (void 0 !== RP && !AP._CheckLimit(fP, RP)) return;
        const sP = AP._FormatMessage(fP),
          SP = this._Levels[PP],
          GP = Array.isArray(JP) ? JP.slice(1) : [];
        SP.logFunc && SP.logFunc("BJS - " + sP, ...GP);
        const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
        AP._AddLogEntry(lP), AP._GenerateLimitMessage(fP, PP)
      }
      static get LogCache() {
        return AP._LogCache
      }
      static ClearLogCache() {
        AP._LogCache = "", AP._LogLimitOutputs = {}, AP.errorsCount = 0
      }
      static set LogLevels(PP) {
        AP.Log = AP._LogDisabled, AP.Warn = AP._LogDisabled, AP.Error = AP._LogDisabled;
        const JP = [AP.MessageLogLevel, AP.WarningLogLevel, AP.ErrorLogLevel];
        for (const RP of JP)
          if ((PP & RP) === RP) {
            const PP = this._Levels[RP];
            AP[PP.name] = AP._LogEnabled.bind(AP, RP)
          }
      }
    }
    AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels = [{}, {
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
    }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
  },
  40997: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => SP
    });
    const AP = "undefined" !== typeof WeakRef;
    class fP {
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(PP, JP, RP, AP)
      }
      initialize(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = PP, this.skipNextObservers = JP, this.target = RP, this.currentTarget = AP, this
      }
    }
    class sP {
      constructor(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = PP, this.mask = JP, this.scope = RP, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(PP)
      }
    }
    class SP {
      static FromPromise(PP, JP) {
        const RP = new SP;
        return PP.then((PP => {
          RP.notifyObservers(PP)
        })).catch((PP => {
          if (!JP) throw PP;
          JP.notifyObservers(PP)
        })), RP
      }
      get observers() {
        return this._observers
      }
      constructor(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = JP, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new fP(0), PP && (this._onObserverAdded = PP)
      }
      add(PP) {
        let JP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          RP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!PP) return null;
        const fP = new sP(PP, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        fP.unregisterOnNextCall = RP, JP ? this._observers.unshift(fP) : this._observers.push(fP), this._onObserverAdded && this._onObserverAdded(fP), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(fP, this._lastNotifiedValue);
        const SP = AP ? new WeakRef(this) : {
          deref: () => this
        };
        return fP._remove = function() {
          let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const JP = SP.deref();
          JP && (PP ? JP.remove(fP) : JP._remove(fP))
        }, fP
      }
      addOnce(PP) {
        return this.add(PP, void 0, void 0, void 0, !0)
      }
      remove(PP) {
        if (!PP) return !1;
        PP._remove = null;
        return -1 !== this._observers.indexOf(PP) && (this._deferUnregister(PP), !0)
      }
      removeCallback(PP, JP) {
        for (let RP = 0; RP < this._observers.length; RP++) {
          const AP = this._observers[RP];
          if (!AP._willBeUnregistered && (AP.callback === PP && (!JP || JP === AP.scope))) return this._deferUnregister(AP), !0
        }
        return !1
      }
      _deferUnregister(PP) {
        PP._willBeUnregistered || (this._numObserversMarkedAsDeleted++, PP.unregisterOnNextCall = !1, PP._willBeUnregistered = !0, setTimeout((() => {
          this._remove(PP)
        }), 0))
      }
      _remove(PP) {
        let JP = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!PP) return !1;
        const RP = this._observers.indexOf(PP);
        return -1 !== RP && (JP && this._numObserversMarkedAsDeleted--, this._observers.splice(RP, 1), !0)
      }
      makeObserverTopPriority(PP) {
        this._remove(PP, !1), this._observers.unshift(PP)
      }
      makeObserverBottomPriority(PP) {
        this._remove(PP, !1), this._observers.push(PP)
      }
      notifyObservers(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          RP = arguments.length > 2 ? arguments[2] : void 0,
          AP = arguments.length > 3 ? arguments[3] : void 0,
          fP = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = PP), !this._observers.length) return !0;
        const sP = this._eventState;
        sP.mask = JP, sP.target = RP, sP.currentTarget = AP, sP.skipNextObservers = !1, sP.lastReturnValue = PP, sP.userInfo = fP;
        for (const SP of this._observers)
          if (!SP._willBeUnregistered && (SP.mask & JP && (SP.unregisterOnNextCall && this._deferUnregister(SP), SP.scope ? sP.lastReturnValue = SP.callback.apply(SP.scope, [PP, sP]) : sP.lastReturnValue = SP.callback(PP, sP)), sP.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(PP, JP) {
        let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = JP), PP._willBeUnregistered) return;
        const AP = this._eventState;
        AP.mask = RP, AP.skipNextObservers = !1, PP.unregisterOnNextCall && this._deferUnregister(PP), PP.callback(JP, AP)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const PP = this._observers.pop();
          PP && (PP._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const PP = new SP;
        return PP._observers = this._observers.slice(0), PP
      }
      hasSpecificMask() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const JP of this._observers)
          if (JP.mask & PP || JP.mask === PP) return !0;
        return !1
      }
    }
  },
  68222: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      AsyncLoop: () => AP.c,
      RegisterTools: () => AP.d,
      Tools: () => AP.e,
      className: () => AP.g
    });
    var AP = RP(44651);
    (0, AP.d)()
  },
  41014: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      f: () => fP
    });
    const AP = {};

    function fP(PP, JP) {
      AP[PP] = JP
    }

    function sP(PP) {
      return AP[PP]
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);