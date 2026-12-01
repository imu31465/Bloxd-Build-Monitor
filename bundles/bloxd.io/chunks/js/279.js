export const id = 279;
export const ids = [279];
export const modules = {
  39574: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => fe
    });
    var Be = Pe(39579);
    class fe {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    fe.Instances = [], fe.OnEnginesDisposedObservable = new Be.d, fe._LastCreatedScene = null, fe.UseFallbackTexture = !0, fe.FallbackTexture = ""
  },
  41285: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(41287);
    const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Me) : null;
    class Ee {
      static DeepCopy(ee, Me, Pe, Ee) {
        let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Qe = function(ee) {
          const Me = [];
          do {
            const Pe = Object.getOwnPropertyNames(ee);
            for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Me
        }(ee);
        for (const ge of Qe) {
          if ("_" === ge[0] && (!Ee || -1 === Ee.indexOf(ge))) continue;
          if (ge.endsWith("Observable")) continue;
          if (Pe && -1 !== Pe.indexOf(ge)) continue;
          const Qe = ee[ge],
            Ue = typeof Qe;
          if ("function" !== Ue) try {
            if ("object" === Ue)
              if (Qe instanceof Uint8Array) Me[ge] = Uint8Array.from(Qe);
              else if (Qe instanceof Array) {
              if (Me[ge] = [], Qe.length > 0)
                if ("object" == typeof Qe[0])
                  for (let ee = 0; ee < Qe.length; ee++) {
                    const Pe = fe(Qe[ee], Me, Ne); - 1 === Me[ge].indexOf(Pe) && Me[ge].push(Pe)
                  } else Me[ge] = Qe.slice(0)
            } else Me[ge] = fe(Qe, Me, Ne);
            else Me[ge] = Qe
          } catch (Fe) {
            Be.d.Warn(Fe.message)
          }
        }
      }
    }
  },
  40391: (ee, Me, Pe) => {
    function Be() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Me = 16 * Math.random() | 0;
        return ("x" === ee ? Me : 3 & Me | 8).toString(16)
      }))
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  41287: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      static _CheckLimit(ee, Me) {
        let Pe = Be._LogLimitOutputs[ee];
        return Pe ? Pe.current++ : (Pe = {
          limit: Me,
          current: 1
        }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
      }
      static _GenerateLimitMessage(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Pe = Be._LogLimitOutputs[ee];
        if (!Pe || !Be.MessageLimitReached) return;
        const fe = this._Levels[Me];
        Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
      }
      static _AddLogEntry(ee) {
        Be._LogCache = ee + Be._LogCache, Be.OnNewCacheEntry && Be.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Me = ee => ee < 10 ? "0" + ee : "" + ee,
          Pe = new Date;
        return "[" + Me(Pe.getHours()) + ":" + Me(Pe.getMinutes()) + ":" + Me(Pe.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Me) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const fe = Array.isArray(Me) ? Me[0] : Me;
        if (void 0 !== Pe && !Be._CheckLimit(fe, Pe)) return;
        const Ee = Be._FormatMessage(fe),
          Ne = this._Levels[ee],
          Qe = Array.isArray(Me) ? Me.slice(1) : [];
        Ne.logFunc && Ne.logFunc("BJS - " + Ee, ...Qe);
        const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
        Be._AddLogEntry(Fe), Be._GenerateLimitMessage(fe, ee)
      }
      static get LogCache() {
        return Be._LogCache
      }
      static ClearLogCache() {
        Be._LogCache = "", Be._LogLimitOutputs = {}, Be.errorsCount = 0
      }
      static set LogLevels(ee) {
        Be.Log = Be._LogDisabled, Be.Warn = Be._LogDisabled, Be.Error = Be._LogDisabled;
        const Me = [Be.MessageLogLevel, Be.WarningLogLevel, Be.ErrorLogLevel];
        for (const Pe of Me)
          if ((ee & Pe) === Pe) {
            const ee = this._Levels[Pe];
            Be[ee.name] = Be._LogEnabled.bind(Be, Pe)
          }
      }
    }
    Be.NoneLogLevel = 0, Be.MessageLogLevel = 1, Be.WarningLogLevel = 2, Be.ErrorLogLevel = 4, Be.AllLogLevel = 7, Be.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Be._LogCache = "", Be._LogLimitOutputs = {}, Be._Levels = [{}, {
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
    }], Be.errorsCount = 0, Be.Log = Be._LogEnabled.bind(Be, Be.MessageLogLevel), Be.Warn = Be._LogEnabled.bind(Be, Be.WarningLogLevel), Be.Error = Be._LogEnabled.bind(Be, Be.ErrorLogLevel)
  },
  39579: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    const Be = "undefined" !== typeof WeakRef;
    class fe {
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ee, Me, Pe, Be)
      }
      initialize(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ee, this.skipNextObservers = Me, this.target = Pe, this.currentTarget = Be, this
      }
    }
    class Ee {
      constructor(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ee, this.mask = Me, this.scope = Pe, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ee)
      }
    }
    class Ne {
      static FromPromise(ee, Me) {
        const Pe = new Ne;
        return ee.then((ee => {
          Pe.notifyObservers(ee)
        })).catch((ee => {
          if (!Me) throw ee;
          Me.notifyObservers(ee)
        })), Pe
      }
      get observers() {
        return this._observers
      }
      constructor(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Me, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new fe(0), ee && (this._onObserverAdded = ee)
      }
      add(ee) {
        let Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Pe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ee) return null;
        const fe = new Ee(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        fe.unregisterOnNextCall = Pe, Me ? this._observers.unshift(fe) : this._observers.push(fe), this._onObserverAdded && this._onObserverAdded(fe), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(fe, this._lastNotifiedValue);
        const Ne = Be ? new WeakRef(this) : {
          deref: () => this
        };
        return fe._remove = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Me = Ne.deref();
          Me && (ee ? Me.remove(fe) : Me._remove(fe))
        }, fe
      }
      addOnce(ee) {
        return this.add(ee, void 0, void 0, void 0, !0)
      }
      remove(ee) {
        if (!ee) return !1;
        ee._remove = null;
        return -1 !== this._observers.indexOf(ee) && (this._deferUnregister(ee), !0)
      }
      removeCallback(ee, Me) {
        for (let Pe = 0; Pe < this._observers.length; Pe++) {
          const Be = this._observers[Pe];
          if (!Be._willBeUnregistered && (Be.callback === ee && (!Me || Me === Be.scope))) return this._deferUnregister(Be), !0
        }
        return !1
      }
      _deferUnregister(ee) {
        ee._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ee.unregisterOnNextCall = !1, ee._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ee)
        }), 0))
      }
      _remove(ee) {
        let Me = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ee) return !1;
        const Pe = this._observers.indexOf(ee);
        return -1 !== Pe && (Me && this._numObserversMarkedAsDeleted--, this._observers.splice(Pe, 1), !0)
      }
      makeObserverTopPriority(ee) {
        this._remove(ee, !1), this._observers.unshift(ee)
      }
      makeObserverBottomPriority(ee) {
        this._remove(ee, !1), this._observers.push(ee)
      }
      notifyObservers(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Pe = arguments.length > 2 ? arguments[2] : void 0,
          Be = arguments.length > 3 ? arguments[3] : void 0,
          fe = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ee), !this._observers.length) return !0;
        const Ee = this._eventState;
        Ee.mask = Me, Ee.target = Pe, Ee.currentTarget = Be, Ee.skipNextObservers = !1, Ee.lastReturnValue = ee, Ee.userInfo = fe;
        for (const Ne of this._observers)
          if (!Ne._willBeUnregistered && (Ne.mask & Me && (Ne.unregisterOnNextCall && this._deferUnregister(Ne), Ne.scope ? Ee.lastReturnValue = Ne.callback.apply(Ne.scope, [ee, Ee]) : Ee.lastReturnValue = Ne.callback(ee, Ee)), Ee.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ee, Me) {
        let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Me), ee._willBeUnregistered) return;
        const Be = this._eventState;
        Be.mask = Pe, Be.skipNextObservers = !1, ee.unregisterOnNextCall && this._deferUnregister(ee), ee.callback(Me, Be)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const ee = this._observers.pop();
          ee && (ee._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const ee = new Ne;
        return ee._observers = this._observers.slice(0), ee
      }
      hasSpecificMask() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Me of this._observers)
          if (Me.mask & ee || Me.mask === ee) return !0;
        return !1
      }
    }
  },
  65983: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      AsyncLoop: () => Be.b,
      RegisterTools: () => Be.c,
      Tools: () => Be.f,
      className: () => Be.g
    });
    var Be = Pe(43104);
    (0, Be.c)()
  },
  39593: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => fe
    });
    const Be = {};

    function fe(ee, Me) {
      Be[ee] = Me
    }

    function Ee(ee) {
      return Be[ee]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);