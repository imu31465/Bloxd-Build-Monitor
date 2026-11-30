export const id = 273;
export const ids = [273];
export const modules = {
  39165: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(39174);
    class aC {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    aC.Instances = [], aC.OnEnginesDisposedObservable = new oC.c, aC._LastCreatedScene = null, aC.UseFallbackTexture = !0, aC.FallbackTexture = ""
  },
  40806: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(40814);
    const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
      ...CC
    } : null : CC.clone(DC) : null;
    class PC {
      static DeepCopy(CC, DC, lC, PC) {
        let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KC = function(CC) {
          const DC = [];
          do {
            const lC = Object.getOwnPropertyNames(CC);
            for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
          } while (CC = Object.getPrototypeOf(CC));
          return DC
        }(CC);
        for (const vC of KC) {
          if ("_" === vC[0] && (!PC || -1 === PC.indexOf(vC))) continue;
          if (vC.endsWith("Observable")) continue;
          if (lC && -1 !== lC.indexOf(vC)) continue;
          const KC = CC[vC],
            bC = typeof KC;
          if ("function" !== bC) try {
            if ("object" === bC)
              if (KC instanceof Uint8Array) DC[vC] = Uint8Array.from(KC);
              else if (KC instanceof Array) {
              if (DC[vC] = [], KC.length > 0)
                if ("object" == typeof KC[0])
                  for (let CC = 0; CC < KC.length; CC++) {
                    const lC = aC(KC[CC], DC, AC); - 1 === DC[vC].indexOf(lC) && DC[vC].push(lC)
                  } else DC[vC] = KC.slice(0)
            } else DC[vC] = aC(KC, DC, AC);
            else DC[vC] = KC
          } catch (LC) {
            oC.c.Warn(LC.message)
          }
        }
      }
    }
  },
  40003: (CC, DC, lC) => {
    function oC() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
        const DC = 16 * Math.random() | 0;
        return ("x" === CC ? DC : 3 & DC | 8).toString(16)
      }))
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  40814: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      static _CheckLimit(CC, DC) {
        let lC = oC._LogLimitOutputs[CC];
        return lC ? lC.current++ : (lC = {
          limit: DC,
          current: 1
        }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
      }
      static _GenerateLimitMessage(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const lC = oC._LogLimitOutputs[CC];
        if (!lC || !oC.MessageLimitReached) return;
        const aC = this._Levels[DC];
        lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
      }
      static _AddLogEntry(CC) {
        oC._LogCache = CC + oC._LogCache, oC.OnNewCacheEntry && oC.OnNewCacheEntry(CC)
      }
      static _FormatMessage(CC) {
        const DC = CC => CC < 10 ? "0" + CC : "" + CC,
          lC = new Date;
        return "[" + DC(lC.getHours()) + ":" + DC(lC.getMinutes()) + ":" + DC(lC.getSeconds()) + "]: " + CC
      }
      static _LogDisabled(CC, DC) {}
      static _LogEnabled() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const aC = Array.isArray(DC) ? DC[0] : DC;
        if (void 0 !== lC && !oC._CheckLimit(aC, lC)) return;
        const PC = oC._FormatMessage(aC),
          AC = this._Levels[CC],
          KC = Array.isArray(DC) ? DC.slice(1) : [];
        AC.logFunc && AC.logFunc("BJS - " + PC, ...KC);
        const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
        oC._AddLogEntry(LC), oC._GenerateLimitMessage(aC, CC)
      }
      static get LogCache() {
        return oC._LogCache
      }
      static ClearLogCache() {
        oC._LogCache = "", oC._LogLimitOutputs = {}, oC.errorsCount = 0
      }
      static set LogLevels(CC) {
        oC.Log = oC._LogDisabled, oC.Warn = oC._LogDisabled, oC.Error = oC._LogDisabled;
        const DC = [oC.MessageLogLevel, oC.WarningLogLevel, oC.ErrorLogLevel];
        for (const lC of DC)
          if ((CC & lC) === lC) {
            const CC = this._Levels[lC];
            oC[CC.name] = oC._LogEnabled.bind(oC, lC)
          }
      }
    }
    oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels = [{}, {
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
    }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
  },
  39174: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    const oC = "undefined" !== typeof WeakRef;
    class aC {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(CC, DC, lC, oC)
      }
      initialize(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = CC, this.skipNextObservers = DC, this.target = lC, this.currentTarget = oC, this
      }
    }
    class PC {
      constructor(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = CC, this.mask = DC, this.scope = lC, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(CC)
      }
    }
    class AC {
      static FromPromise(CC, DC) {
        const lC = new AC;
        return CC.then((CC => {
          lC.notifyObservers(CC)
        })).catch((CC => {
          if (!DC) throw CC;
          DC.notifyObservers(CC)
        })), lC
      }
      get observers() {
        return this._observers
      }
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = DC, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new aC(0), CC && (this._onObserverAdded = CC)
      }
      add(CC) {
        let DC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          lC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!CC) return null;
        const aC = new PC(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        aC.unregisterOnNextCall = lC, DC ? this._observers.unshift(aC) : this._observers.push(aC), this._onObserverAdded && this._onObserverAdded(aC), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(aC, this._lastNotifiedValue);
        const AC = oC ? new WeakRef(this) : {
          deref: () => this
        };
        return aC._remove = function() {
          let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const DC = AC.deref();
          DC && (CC ? DC.remove(aC) : DC._remove(aC))
        }, aC
      }
      addOnce(CC) {
        return this.add(CC, void 0, void 0, void 0, !0)
      }
      remove(CC) {
        if (!CC) return !1;
        CC._remove = null;
        return -1 !== this._observers.indexOf(CC) && (this._deferUnregister(CC), !0)
      }
      removeCallback(CC, DC) {
        for (let lC = 0; lC < this._observers.length; lC++) {
          const oC = this._observers[lC];
          if (!oC._willBeUnregistered && (oC.callback === CC && (!DC || DC === oC.scope))) return this._deferUnregister(oC), !0
        }
        return !1
      }
      _deferUnregister(CC) {
        CC._willBeUnregistered || (this._numObserversMarkedAsDeleted++, CC.unregisterOnNextCall = !1, CC._willBeUnregistered = !0, setTimeout((() => {
          this._remove(CC)
        }), 0))
      }
      _remove(CC) {
        let DC = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!CC) return !1;
        const lC = this._observers.indexOf(CC);
        return -1 !== lC && (DC && this._numObserversMarkedAsDeleted--, this._observers.splice(lC, 1), !0)
      }
      makeObserverTopPriority(CC) {
        this._remove(CC, !1), this._observers.unshift(CC)
      }
      makeObserverBottomPriority(CC) {
        this._remove(CC, !1), this._observers.push(CC)
      }
      notifyObservers(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          lC = arguments.length > 2 ? arguments[2] : void 0,
          oC = arguments.length > 3 ? arguments[3] : void 0,
          aC = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = CC), !this._observers.length) return !0;
        const PC = this._eventState;
        PC.mask = DC, PC.target = lC, PC.currentTarget = oC, PC.skipNextObservers = !1, PC.lastReturnValue = CC, PC.userInfo = aC;
        for (const AC of this._observers)
          if (!AC._willBeUnregistered && (AC.mask & DC && (AC.unregisterOnNextCall && this._deferUnregister(AC), AC.scope ? PC.lastReturnValue = AC.callback.apply(AC.scope, [CC, PC]) : PC.lastReturnValue = AC.callback(CC, PC)), PC.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(CC, DC) {
        let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = DC), CC._willBeUnregistered) return;
        const oC = this._eventState;
        oC.mask = lC, oC.skipNextObservers = !1, CC.unregisterOnNextCall && this._deferUnregister(CC), CC.callback(DC, oC)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const CC = this._observers.pop();
          CC && (CC._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const CC = new AC;
        return CC._observers = this._observers.slice(0), CC
      }
      hasSpecificMask() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const DC of this._observers)
          if (DC.mask & CC || DC.mask === CC) return !0;
        return !1
      }
    }
  },
  65022: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      AsyncLoop: () => oC.d,
      RegisterTools: () => oC.h,
      Tools: () => oC.j,
      className: () => oC.k
    });
    var oC = lC(42651);
    (0, oC.h)()
  },
  39182: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => aC
    });
    const oC = {};

    function aC(CC, DC) {
      oC[CC] = DC
    }

    function PC(CC) {
      return oC[CC]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);