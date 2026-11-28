export const id = 266;
export const ids = [266];
export const modules = {
  38604: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => sJ
    });
    var eJ = cJ(38612);
    class sJ {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    sJ.Instances = [], sJ.OnEnginesDisposedObservable = new eJ.e, sJ._LastCreatedScene = null, sJ.UseFallbackTexture = !0, sJ.FallbackTexture = ""
  },
  40249: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(40256);
    const sJ = (JJ, ZJ, cJ) => JJ ? JJ.getClassName && "Mesh" === JJ.getClassName() ? null : !JJ.getClassName || "SubMesh" !== JJ.getClassName() && "PhysicsBody" !== JJ.getClassName() ? JJ.clone ? JJ.clone() : Array.isArray(JJ) ? JJ.slice() : cJ && "object" === typeof JJ ? {
      ...JJ
    } : null : JJ.clone(ZJ) : null;
    class nJ {
      static DeepCopy(JJ, ZJ, cJ, nJ) {
        let WJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const PJ = function(JJ) {
          const ZJ = [];
          do {
            const cJ = Object.getOwnPropertyNames(JJ);
            for (const JJ of cJ) - 1 === ZJ.indexOf(JJ) && ZJ.push(JJ)
          } while (JJ = Object.getPrototypeOf(JJ));
          return ZJ
        }(JJ);
        for (const FJ of PJ) {
          if ("_" === FJ[0] && (!nJ || -1 === nJ.indexOf(FJ))) continue;
          if (FJ.endsWith("Observable")) continue;
          if (cJ && -1 !== cJ.indexOf(FJ)) continue;
          const PJ = JJ[FJ],
            iJ = typeof PJ;
          if ("function" !== iJ) try {
            if ("object" === iJ)
              if (PJ instanceof Uint8Array) ZJ[FJ] = Uint8Array.from(PJ);
              else if (PJ instanceof Array) {
              if (ZJ[FJ] = [], PJ.length > 0)
                if ("object" == typeof PJ[0])
                  for (let JJ = 0; JJ < PJ.length; JJ++) {
                    const cJ = sJ(PJ[JJ], ZJ, WJ); - 1 === ZJ[FJ].indexOf(cJ) && ZJ[FJ].push(cJ)
                  } else ZJ[FJ] = PJ.slice(0)
            } else ZJ[FJ] = sJ(PJ, ZJ, WJ);
            else ZJ[FJ] = PJ
          } catch (xJ) {
            eJ.b.Warn(xJ.message)
          }
        }
      }
    }
  },
  39407: (JJ, ZJ, cJ) => {
    function eJ() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (JJ => {
        const ZJ = 16 * Math.random() | 0;
        return ("x" === JJ ? ZJ : 3 & ZJ | 8).toString(16)
      }))
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  40256: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      static _CheckLimit(JJ, ZJ) {
        let cJ = eJ._LogLimitOutputs[JJ];
        return cJ ? cJ.current++ : (cJ = {
          limit: ZJ,
          current: 1
        }, eJ._LogLimitOutputs[JJ] = cJ), cJ.current <= cJ.limit
      }
      static _GenerateLimitMessage(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const cJ = eJ._LogLimitOutputs[JJ];
        if (!cJ || !eJ.MessageLimitReached) return;
        const sJ = this._Levels[ZJ];
        cJ.current === cJ.limit && eJ[sJ.name](eJ.MessageLimitReached.replace(/%LIMIT%/g, "" + cJ.limit).replace(/%TYPE%/g, sJ.name ?? ""))
      }
      static _AddLogEntry(JJ) {
        eJ._LogCache = JJ + eJ._LogCache, eJ.OnNewCacheEntry && eJ.OnNewCacheEntry(JJ)
      }
      static _FormatMessage(JJ) {
        const ZJ = JJ => JJ < 10 ? "0" + JJ : "" + JJ,
          cJ = new Date;
        return "[" + ZJ(cJ.getHours()) + ":" + ZJ(cJ.getMinutes()) + ":" + ZJ(cJ.getSeconds()) + "]: " + JJ
      }
      static _LogDisabled(JJ, ZJ) {}
      static _LogEnabled() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const sJ = Array.isArray(ZJ) ? ZJ[0] : ZJ;
        if (void 0 !== cJ && !eJ._CheckLimit(sJ, cJ)) return;
        const nJ = eJ._FormatMessage(sJ),
          WJ = this._Levels[JJ],
          PJ = Array.isArray(ZJ) ? ZJ.slice(1) : [];
        WJ.logFunc && WJ.logFunc("BJS - " + nJ, ...PJ);
        const xJ = `<div style='color:${WJ.color}'>${nJ}</div><br>`;
        eJ._AddLogEntry(xJ), eJ._GenerateLimitMessage(sJ, JJ)
      }
      static get LogCache() {
        return eJ._LogCache
      }
      static ClearLogCache() {
        eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ.errorsCount = 0
      }
      static set LogLevels(JJ) {
        eJ.Log = eJ._LogDisabled, eJ.Warn = eJ._LogDisabled, eJ.Error = eJ._LogDisabled;
        const ZJ = [eJ.MessageLogLevel, eJ.WarningLogLevel, eJ.ErrorLogLevel];
        for (const cJ of ZJ)
          if ((JJ & cJ) === cJ) {
            const JJ = this._Levels[cJ];
            eJ[JJ.name] = eJ._LogEnabled.bind(eJ, cJ)
          }
      }
    }
    eJ.NoneLogLevel = 0, eJ.MessageLogLevel = 1, eJ.WarningLogLevel = 2, eJ.ErrorLogLevel = 4, eJ.AllLogLevel = 7, eJ.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ._Levels = [{}, {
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
    }], eJ.errorsCount = 0, eJ.Log = eJ._LogEnabled.bind(eJ, eJ.MessageLogLevel), eJ.Warn = eJ._LogEnabled.bind(eJ, eJ.WarningLogLevel), eJ.Error = eJ._LogEnabled.bind(eJ, eJ.ErrorLogLevel)
  },
  38612: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ
    });
    const eJ = "undefined" !== typeof WeakRef;
    class sJ {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(JJ, ZJ, cJ, eJ)
      }
      initialize(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = JJ, this.skipNextObservers = ZJ, this.target = cJ, this.currentTarget = eJ, this
      }
    }
    class nJ {
      constructor(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = JJ, this.mask = ZJ, this.scope = cJ, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(JJ)
      }
    }
    class WJ {
      static FromPromise(JJ, ZJ) {
        const cJ = new WJ;
        return JJ.then((JJ => {
          cJ.notifyObservers(JJ)
        })).catch((JJ => {
          if (!ZJ) throw JJ;
          ZJ.notifyObservers(JJ)
        })), cJ
      }
      get observers() {
        return this._observers
      }
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = ZJ, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sJ(0), JJ && (this._onObserverAdded = JJ)
      }
      add(JJ) {
        let ZJ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          cJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!JJ) return null;
        const sJ = new nJ(JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        sJ.unregisterOnNextCall = cJ, ZJ ? this._observers.unshift(sJ) : this._observers.push(sJ), this._onObserverAdded && this._onObserverAdded(sJ), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(sJ, this._lastNotifiedValue);
        const WJ = eJ ? new WeakRef(this) : {
          deref: () => this
        };
        return sJ._remove = function() {
          let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const ZJ = WJ.deref();
          ZJ && (JJ ? ZJ.remove(sJ) : ZJ._remove(sJ))
        }, sJ
      }
      addOnce(JJ) {
        return this.add(JJ, void 0, void 0, void 0, !0)
      }
      remove(JJ) {
        if (!JJ) return !1;
        JJ._remove = null;
        return -1 !== this._observers.indexOf(JJ) && (this._deferUnregister(JJ), !0)
      }
      removeCallback(JJ, ZJ) {
        for (let cJ = 0; cJ < this._observers.length; cJ++) {
          const eJ = this._observers[cJ];
          if (!eJ._willBeUnregistered && (eJ.callback === JJ && (!ZJ || ZJ === eJ.scope))) return this._deferUnregister(eJ), !0
        }
        return !1
      }
      _deferUnregister(JJ) {
        JJ._willBeUnregistered || (this._numObserversMarkedAsDeleted++, JJ.unregisterOnNextCall = !1, JJ._willBeUnregistered = !0, setTimeout((() => {
          this._remove(JJ)
        }), 0))
      }
      _remove(JJ) {
        let ZJ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!JJ) return !1;
        const cJ = this._observers.indexOf(JJ);
        return -1 !== cJ && (ZJ && this._numObserversMarkedAsDeleted--, this._observers.splice(cJ, 1), !0)
      }
      makeObserverTopPriority(JJ) {
        this._remove(JJ, !1), this._observers.unshift(JJ)
      }
      makeObserverBottomPriority(JJ) {
        this._remove(JJ, !1), this._observers.push(JJ)
      }
      notifyObservers(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          cJ = arguments.length > 2 ? arguments[2] : void 0,
          eJ = arguments.length > 3 ? arguments[3] : void 0,
          sJ = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = JJ), !this._observers.length) return !0;
        const nJ = this._eventState;
        nJ.mask = ZJ, nJ.target = cJ, nJ.currentTarget = eJ, nJ.skipNextObservers = !1, nJ.lastReturnValue = JJ, nJ.userInfo = sJ;
        for (const WJ of this._observers)
          if (!WJ._willBeUnregistered && (WJ.mask & ZJ && (WJ.unregisterOnNextCall && this._deferUnregister(WJ), WJ.scope ? nJ.lastReturnValue = WJ.callback.apply(WJ.scope, [JJ, nJ]) : nJ.lastReturnValue = WJ.callback(JJ, nJ)), nJ.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(JJ, ZJ) {
        let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ZJ), JJ._willBeUnregistered) return;
        const eJ = this._eventState;
        eJ.mask = cJ, eJ.skipNextObservers = !1, JJ.unregisterOnNextCall && this._deferUnregister(JJ), JJ.callback(ZJ, eJ)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const JJ = this._observers.pop();
          JJ && (JJ._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const JJ = new WJ;
        return JJ._observers = this._observers.slice(0), JJ
      }
      hasSpecificMask() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const ZJ of this._observers)
          if (ZJ.mask & JJ || ZJ.mask === JJ) return !0;
        return !1
      }
    }
  },
  64874: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      AsyncLoop: () => eJ.d,
      RegisterTools: () => eJ.e,
      Tools: () => eJ.h,
      className: () => eJ.j
    });
    var eJ = cJ(42042);
    (0, eJ.e)()
  },
  38627: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      f: () => sJ
    });
    const eJ = {};

    function sJ(JJ, ZJ) {
      eJ[JJ] = ZJ
    }

    function nJ(JJ) {
      return eJ[JJ]
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);