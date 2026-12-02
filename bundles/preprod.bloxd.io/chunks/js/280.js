export const id = 280;
export const ids = [280];
export const modules = {
  39991: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV
    });
    var tV = PV(39997);
    class pV {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    pV.Instances = [], pV.OnEnginesDisposedObservable = new tV.b, pV._LastCreatedScene = null, pV.UseFallbackTexture = !0, pV.FallbackTexture = ""
  },
  41663: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(41666);
    const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
      ...VV
    } : null : VV.clone(XV) : null;
    class fV {
      static DeepCopy(VV, XV, PV, fV) {
        let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const SV = function(VV) {
          const XV = [];
          do {
            const PV = Object.getOwnPropertyNames(VV);
            for (const VV of PV) - 1 === XV.indexOf(VV) && XV.push(VV)
          } while (VV = Object.getPrototypeOf(VV));
          return XV
        }(VV);
        for (const jV of SV) {
          if ("_" === jV[0] && (!fV || -1 === fV.indexOf(jV))) continue;
          if (jV.endsWith("Observable")) continue;
          if (PV && -1 !== PV.indexOf(jV)) continue;
          const SV = VV[jV],
            ZV = typeof SV;
          if ("function" !== ZV) try {
            if ("object" === ZV)
              if (SV instanceof Uint8Array) XV[jV] = Uint8Array.from(SV);
              else if (SV instanceof Array) {
              if (XV[jV] = [], SV.length > 0)
                if ("object" == typeof SV[0])
                  for (let VV = 0; VV < SV.length; VV++) {
                    const PV = pV(SV[VV], XV, IV); - 1 === XV[jV].indexOf(PV) && XV[jV].push(PV)
                  } else XV[jV] = SV.slice(0)
            } else XV[jV] = pV(SV, XV, IV);
            else XV[jV] = SV
          } catch (gV) {
            tV.d.Warn(gV.message)
          }
        }
      }
    }
  },
  40790: (VV, XV, PV) => {
    function tV() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
        const XV = 16 * Math.random() | 0;
        return ("x" === VV ? XV : 3 & XV | 8).toString(16)
      }))
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  41666: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      static _CheckLimit(VV, XV) {
        let PV = tV._LogLimitOutputs[VV];
        return PV ? PV.current++ : (PV = {
          limit: XV,
          current: 1
        }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
      }
      static _GenerateLimitMessage(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const PV = tV._LogLimitOutputs[VV];
        if (!PV || !tV.MessageLimitReached) return;
        const pV = this._Levels[XV];
        PV.current === PV.limit && tV[pV.name](tV.MessageLimitReached.replace(/%LIMIT%/g, "" + PV.limit).replace(/%TYPE%/g, pV.name ?? ""))
      }
      static _AddLogEntry(VV) {
        tV._LogCache = VV + tV._LogCache, tV.OnNewCacheEntry && tV.OnNewCacheEntry(VV)
      }
      static _FormatMessage(VV) {
        const XV = VV => VV < 10 ? "0" + VV : "" + VV,
          PV = new Date;
        return "[" + XV(PV.getHours()) + ":" + XV(PV.getMinutes()) + ":" + XV(PV.getSeconds()) + "]: " + VV
      }
      static _LogDisabled(VV, XV) {}
      static _LogEnabled() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const pV = Array.isArray(XV) ? XV[0] : XV;
        if (void 0 !== PV && !tV._CheckLimit(pV, PV)) return;
        const fV = tV._FormatMessage(pV),
          IV = this._Levels[VV],
          SV = Array.isArray(XV) ? XV.slice(1) : [];
        IV.logFunc && IV.logFunc("BJS - " + fV, ...SV);
        const gV = `<div style='color:${IV.color}'>${fV}</div><br>`;
        tV._AddLogEntry(gV), tV._GenerateLimitMessage(pV, VV)
      }
      static get LogCache() {
        return tV._LogCache
      }
      static ClearLogCache() {
        tV._LogCache = "", tV._LogLimitOutputs = {}, tV.errorsCount = 0
      }
      static set LogLevels(VV) {
        tV.Log = tV._LogDisabled, tV.Warn = tV._LogDisabled, tV.Error = tV._LogDisabled;
        const XV = [tV.MessageLogLevel, tV.WarningLogLevel, tV.ErrorLogLevel];
        for (const PV of XV)
          if ((VV & PV) === PV) {
            const VV = this._Levels[PV];
            tV[VV.name] = tV._LogEnabled.bind(tV, PV)
          }
      }
    }
    tV.NoneLogLevel = 0, tV.MessageLogLevel = 1, tV.WarningLogLevel = 2, tV.ErrorLogLevel = 4, tV.AllLogLevel = 7, tV.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tV._LogCache = "", tV._LogLimitOutputs = {}, tV._Levels = [{}, {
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
    }], tV.errorsCount = 0, tV.Log = tV._LogEnabled.bind(tV, tV.MessageLogLevel), tV.Warn = tV._LogEnabled.bind(tV, tV.WarningLogLevel), tV.Error = tV._LogEnabled.bind(tV, tV.ErrorLogLevel)
  },
  39997: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => IV
    });
    const tV = "undefined" !== typeof WeakRef;
    class pV {
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(VV, XV, PV, tV)
      }
      initialize(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = VV, this.skipNextObservers = XV, this.target = PV, this.currentTarget = tV, this
      }
    }
    class fV {
      constructor(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = VV, this.mask = XV, this.scope = PV, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(VV)
      }
    }
    class IV {
      static FromPromise(VV, XV) {
        const PV = new IV;
        return VV.then((VV => {
          PV.notifyObservers(VV)
        })).catch((VV => {
          if (!XV) throw VV;
          XV.notifyObservers(VV)
        })), PV
      }
      get observers() {
        return this._observers
      }
      constructor(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = XV, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new pV(0), VV && (this._onObserverAdded = VV)
      }
      add(VV) {
        let XV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          PV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!VV) return null;
        const pV = new fV(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        pV.unregisterOnNextCall = PV, XV ? this._observers.unshift(pV) : this._observers.push(pV), this._onObserverAdded && this._onObserverAdded(pV), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(pV, this._lastNotifiedValue);
        const IV = tV ? new WeakRef(this) : {
          deref: () => this
        };
        return pV._remove = function() {
          let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const XV = IV.deref();
          XV && (VV ? XV.remove(pV) : XV._remove(pV))
        }, pV
      }
      addOnce(VV) {
        return this.add(VV, void 0, void 0, void 0, !0)
      }
      remove(VV) {
        if (!VV) return !1;
        VV._remove = null;
        return -1 !== this._observers.indexOf(VV) && (this._deferUnregister(VV), !0)
      }
      removeCallback(VV, XV) {
        for (let PV = 0; PV < this._observers.length; PV++) {
          const tV = this._observers[PV];
          if (!tV._willBeUnregistered && (tV.callback === VV && (!XV || XV === tV.scope))) return this._deferUnregister(tV), !0
        }
        return !1
      }
      _deferUnregister(VV) {
        VV._willBeUnregistered || (this._numObserversMarkedAsDeleted++, VV.unregisterOnNextCall = !1, VV._willBeUnregistered = !0, setTimeout((() => {
          this._remove(VV)
        }), 0))
      }
      _remove(VV) {
        let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!VV) return !1;
        const PV = this._observers.indexOf(VV);
        return -1 !== PV && (XV && this._numObserversMarkedAsDeleted--, this._observers.splice(PV, 1), !0)
      }
      makeObserverTopPriority(VV) {
        this._remove(VV, !1), this._observers.unshift(VV)
      }
      makeObserverBottomPriority(VV) {
        this._remove(VV, !1), this._observers.push(VV)
      }
      notifyObservers(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          PV = arguments.length > 2 ? arguments[2] : void 0,
          tV = arguments.length > 3 ? arguments[3] : void 0,
          pV = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = VV), !this._observers.length) return !0;
        const fV = this._eventState;
        fV.mask = XV, fV.target = PV, fV.currentTarget = tV, fV.skipNextObservers = !1, fV.lastReturnValue = VV, fV.userInfo = pV;
        for (const IV of this._observers)
          if (!IV._willBeUnregistered && (IV.mask & XV && (IV.unregisterOnNextCall && this._deferUnregister(IV), IV.scope ? fV.lastReturnValue = IV.callback.apply(IV.scope, [VV, fV]) : fV.lastReturnValue = IV.callback(VV, fV)), fV.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(VV, XV) {
        let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = XV), VV._willBeUnregistered) return;
        const tV = this._eventState;
        tV.mask = PV, tV.skipNextObservers = !1, VV.unregisterOnNextCall && this._deferUnregister(VV), VV.callback(XV, tV)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const VV = this._observers.pop();
          VV && (VV._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const VV = new IV;
        return VV._observers = this._observers.slice(0), VV
      }
      hasSpecificMask() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const XV of this._observers)
          if (XV.mask & VV || XV.mask === VV) return !0;
        return !1
      }
    }
  },
  65846: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      AsyncLoop: () => tV.d,
      RegisterTools: () => tV.h,
      Tools: () => tV.i,
      className: () => tV.l
    });
    var tV = PV(43439);
    (0, tV.h)()
  },
  40011: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      g: () => pV
    });
    const tV = {};

    function pV(VV, XV) {
      tV[VV] = XV
    }

    function fV(VV) {
      return tV[VV]
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);