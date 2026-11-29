export const id = 266;
export const ids = [266];
export const modules = {
  38574: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(38580);
    class aX {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    aX.Instances = [], aX.OnEnginesDisposedObservable = new fX.d, aX._LastCreatedScene = null, aX.UseFallbackTexture = !0, aX.FallbackTexture = ""
  },
  40274: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(40278);
    const aX = (XX, RX, CX) => XX ? XX.getClassName && "Mesh" === XX.getClassName() ? null : !XX.getClassName || "SubMesh" !== XX.getClassName() && "PhysicsBody" !== XX.getClassName() ? XX.clone ? XX.clone() : Array.isArray(XX) ? XX.slice() : CX && "object" === typeof XX ? {
      ...XX
    } : null : XX.clone(RX) : null;
    class nX {
      static DeepCopy(XX, RX, CX, nX) {
        let AX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const oX = function(XX) {
          const RX = [];
          do {
            const CX = Object.getOwnPropertyNames(XX);
            for (const XX of CX) - 1 === RX.indexOf(XX) && RX.push(XX)
          } while (XX = Object.getPrototypeOf(XX));
          return RX
        }(XX);
        for (const LX of oX) {
          if ("_" === LX[0] && (!nX || -1 === nX.indexOf(LX))) continue;
          if (LX.endsWith("Observable")) continue;
          if (CX && -1 !== CX.indexOf(LX)) continue;
          const oX = XX[LX],
            cX = typeof oX;
          if ("function" !== cX) try {
            if ("object" === cX)
              if (oX instanceof Uint8Array) RX[LX] = Uint8Array.from(oX);
              else if (oX instanceof Array) {
              if (RX[LX] = [], oX.length > 0)
                if ("object" == typeof oX[0])
                  for (let XX = 0; XX < oX.length; XX++) {
                    const CX = aX(oX[XX], RX, AX); - 1 === RX[LX].indexOf(CX) && RX[LX].push(CX)
                  } else RX[LX] = oX.slice(0)
            } else RX[LX] = aX(oX, RX, AX);
            else RX[LX] = oX
          } catch (iX) {
            fX.e.Warn(iX.message)
          }
        }
      }
    }
  },
  39424: (XX, RX, CX) => {
    function fX() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (XX => {
        const RX = 16 * Math.random() | 0;
        return ("x" === XX ? RX : 3 & RX | 8).toString(16)
      }))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  40278: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    class fX {
      static _CheckLimit(XX, RX) {
        let CX = fX._LogLimitOutputs[XX];
        return CX ? CX.current++ : (CX = {
          limit: RX,
          current: 1
        }, fX._LogLimitOutputs[XX] = CX), CX.current <= CX.limit
      }
      static _GenerateLimitMessage(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const CX = fX._LogLimitOutputs[XX];
        if (!CX || !fX.MessageLimitReached) return;
        const aX = this._Levels[RX];
        CX.current === CX.limit && fX[aX.name](fX.MessageLimitReached.replace(/%LIMIT%/g, "" + CX.limit).replace(/%TYPE%/g, aX.name ?? ""))
      }
      static _AddLogEntry(XX) {
        fX._LogCache = XX + fX._LogCache, fX.OnNewCacheEntry && fX.OnNewCacheEntry(XX)
      }
      static _FormatMessage(XX) {
        const RX = XX => XX < 10 ? "0" + XX : "" + XX,
          CX = new Date;
        return "[" + RX(CX.getHours()) + ":" + RX(CX.getMinutes()) + ":" + RX(CX.getSeconds()) + "]: " + XX
      }
      static _LogDisabled(XX, RX) {}
      static _LogEnabled() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const aX = Array.isArray(RX) ? RX[0] : RX;
        if (void 0 !== CX && !fX._CheckLimit(aX, CX)) return;
        const nX = fX._FormatMessage(aX),
          AX = this._Levels[XX],
          oX = Array.isArray(RX) ? RX.slice(1) : [];
        AX.logFunc && AX.logFunc("BJS - " + nX, ...oX);
        const iX = `<div style='color:${AX.color}'>${nX}</div><br>`;
        fX._AddLogEntry(iX), fX._GenerateLimitMessage(aX, XX)
      }
      static get LogCache() {
        return fX._LogCache
      }
      static ClearLogCache() {
        fX._LogCache = "", fX._LogLimitOutputs = {}, fX.errorsCount = 0
      }
      static set LogLevels(XX) {
        fX.Log = fX._LogDisabled, fX.Warn = fX._LogDisabled, fX.Error = fX._LogDisabled;
        const RX = [fX.MessageLogLevel, fX.WarningLogLevel, fX.ErrorLogLevel];
        for (const CX of RX)
          if ((XX & CX) === CX) {
            const XX = this._Levels[CX];
            fX[XX.name] = fX._LogEnabled.bind(fX, CX)
          }
      }
    }
    fX.NoneLogLevel = 0, fX.MessageLogLevel = 1, fX.WarningLogLevel = 2, fX.ErrorLogLevel = 4, fX.AllLogLevel = 7, fX.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fX._LogCache = "", fX._LogLimitOutputs = {}, fX._Levels = [{}, {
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
    }], fX.errorsCount = 0, fX.Log = fX._LogEnabled.bind(fX, fX.MessageLogLevel), fX.Warn = fX._LogEnabled.bind(fX, fX.WarningLogLevel), fX.Error = fX._LogEnabled.bind(fX, fX.ErrorLogLevel)
  },
  38580: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX
    });
    const fX = "undefined" !== typeof WeakRef;
    class aX {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(XX, RX, CX, fX)
      }
      initialize(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = XX, this.skipNextObservers = RX, this.target = CX, this.currentTarget = fX, this
      }
    }
    class nX {
      constructor(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = XX, this.mask = RX, this.scope = CX, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(XX)
      }
    }
    class AX {
      static FromPromise(XX, RX) {
        const CX = new AX;
        return XX.then((XX => {
          CX.notifyObservers(XX)
        })).catch((XX => {
          if (!RX) throw XX;
          RX.notifyObservers(XX)
        })), CX
      }
      get observers() {
        return this._observers
      }
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = RX, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new aX(0), XX && (this._onObserverAdded = XX)
      }
      add(XX) {
        let RX = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          CX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!XX) return null;
        const aX = new nX(XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        aX.unregisterOnNextCall = CX, RX ? this._observers.unshift(aX) : this._observers.push(aX), this._onObserverAdded && this._onObserverAdded(aX), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(aX, this._lastNotifiedValue);
        const AX = fX ? new WeakRef(this) : {
          deref: () => this
        };
        return aX._remove = function() {
          let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const RX = AX.deref();
          RX && (XX ? RX.remove(aX) : RX._remove(aX))
        }, aX
      }
      addOnce(XX) {
        return this.add(XX, void 0, void 0, void 0, !0)
      }
      remove(XX) {
        if (!XX) return !1;
        XX._remove = null;
        return -1 !== this._observers.indexOf(XX) && (this._deferUnregister(XX), !0)
      }
      removeCallback(XX, RX) {
        for (let CX = 0; CX < this._observers.length; CX++) {
          const fX = this._observers[CX];
          if (!fX._willBeUnregistered && (fX.callback === XX && (!RX || RX === fX.scope))) return this._deferUnregister(fX), !0
        }
        return !1
      }
      _deferUnregister(XX) {
        XX._willBeUnregistered || (this._numObserversMarkedAsDeleted++, XX.unregisterOnNextCall = !1, XX._willBeUnregistered = !0, setTimeout((() => {
          this._remove(XX)
        }), 0))
      }
      _remove(XX) {
        let RX = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!XX) return !1;
        const CX = this._observers.indexOf(XX);
        return -1 !== CX && (RX && this._numObserversMarkedAsDeleted--, this._observers.splice(CX, 1), !0)
      }
      makeObserverTopPriority(XX) {
        this._remove(XX, !1), this._observers.unshift(XX)
      }
      makeObserverBottomPriority(XX) {
        this._remove(XX, !1), this._observers.push(XX)
      }
      notifyObservers(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          CX = arguments.length > 2 ? arguments[2] : void 0,
          fX = arguments.length > 3 ? arguments[3] : void 0,
          aX = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = XX), !this._observers.length) return !0;
        const nX = this._eventState;
        nX.mask = RX, nX.target = CX, nX.currentTarget = fX, nX.skipNextObservers = !1, nX.lastReturnValue = XX, nX.userInfo = aX;
        for (const AX of this._observers)
          if (!AX._willBeUnregistered && (AX.mask & RX && (AX.unregisterOnNextCall && this._deferUnregister(AX), AX.scope ? nX.lastReturnValue = AX.callback.apply(AX.scope, [XX, nX]) : nX.lastReturnValue = AX.callback(XX, nX)), nX.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(XX, RX) {
        let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = RX), XX._willBeUnregistered) return;
        const fX = this._eventState;
        fX.mask = CX, fX.skipNextObservers = !1, XX.unregisterOnNextCall && this._deferUnregister(XX), XX.callback(RX, fX)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const XX = this._observers.pop();
          XX && (XX._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const XX = new AX;
        return XX._observers = this._observers.slice(0), XX
      }
      hasSpecificMask() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const RX of this._observers)
          if (RX.mask & XX || RX.mask === XX) return !0;
        return !1
      }
    }
  },
  64765: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      AsyncLoop: () => fX.b,
      RegisterTools: () => fX.f,
      Tools: () => fX.h,
      className: () => fX.l
    });
    var fX = CX(42064);
    (0, fX.f)()
  },
  38593: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => aX
    });
    const fX = {};

    function aX(XX, RX) {
      fX[XX] = RX
    }

    function nX(XX) {
      return fX[XX]
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);