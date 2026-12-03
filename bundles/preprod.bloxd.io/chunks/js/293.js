export const id = 293;
export const ids = [293];
export const modules = {
  40261: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI
    });
    var WI = sI(40266);
    class QI {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    QI.Instances = [], QI.OnEnginesDisposedObservable = new WI.d, QI._LastCreatedScene = null, QI.UseFallbackTexture = !0, QI.FallbackTexture = ""
  },
  41901: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(41907);
    const QI = (II, RI, sI) => II ? II.getClassName && "Mesh" === II.getClassName() ? null : !II.getClassName || "SubMesh" !== II.getClassName() && "PhysicsBody" !== II.getClassName() ? II.clone ? II.clone() : Array.isArray(II) ? II.slice() : sI && "object" === typeof II ? {
      ...II
    } : null : II.clone(RI) : null;
    class TI {
      static DeepCopy(II, RI, sI, TI) {
        let eI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gI = function(II) {
          const RI = [];
          do {
            const sI = Object.getOwnPropertyNames(II);
            for (const II of sI) - 1 === RI.indexOf(II) && RI.push(II)
          } while (II = Object.getPrototypeOf(II));
          return RI
        }(II);
        for (const OI of gI) {
          if ("_" === OI[0] && (!TI || -1 === TI.indexOf(OI))) continue;
          if (OI.endsWith("Observable")) continue;
          if (sI && -1 !== sI.indexOf(OI)) continue;
          const gI = II[OI],
            lI = typeof gI;
          if ("function" !== lI) try {
            if ("object" === lI)
              if (gI instanceof Uint8Array) RI[OI] = Uint8Array.from(gI);
              else if (gI instanceof Array) {
              if (RI[OI] = [], gI.length > 0)
                if ("object" == typeof gI[0])
                  for (let II = 0; II < gI.length; II++) {
                    const sI = QI(gI[II], RI, eI); - 1 === RI[OI].indexOf(sI) && RI[OI].push(sI)
                  } else RI[OI] = gI.slice(0)
            } else RI[OI] = QI(gI, RI, eI);
            else RI[OI] = gI
          } catch (MI) {
            WI.c.Warn(MI.message)
          }
        }
      }
    }
  },
  41089: (II, RI, sI) => {
    function WI() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (II => {
        const RI = 16 * Math.random() | 0;
        return ("x" === II ? RI : 3 & RI | 8).toString(16)
      }))
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  41907: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      static _CheckLimit(II, RI) {
        let sI = WI._LogLimitOutputs[II];
        return sI ? sI.current++ : (sI = {
          limit: RI,
          current: 1
        }, WI._LogLimitOutputs[II] = sI), sI.current <= sI.limit
      }
      static _GenerateLimitMessage(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const sI = WI._LogLimitOutputs[II];
        if (!sI || !WI.MessageLimitReached) return;
        const QI = this._Levels[RI];
        sI.current === sI.limit && WI[QI.name](WI.MessageLimitReached.replace(/%LIMIT%/g, "" + sI.limit).replace(/%TYPE%/g, QI.name ?? ""))
      }
      static _AddLogEntry(II) {
        WI._LogCache = II + WI._LogCache, WI.OnNewCacheEntry && WI.OnNewCacheEntry(II)
      }
      static _FormatMessage(II) {
        const RI = II => II < 10 ? "0" + II : "" + II,
          sI = new Date;
        return "[" + RI(sI.getHours()) + ":" + RI(sI.getMinutes()) + ":" + RI(sI.getSeconds()) + "]: " + II
      }
      static _LogDisabled(II, RI) {}
      static _LogEnabled() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const QI = Array.isArray(RI) ? RI[0] : RI;
        if (void 0 !== sI && !WI._CheckLimit(QI, sI)) return;
        const TI = WI._FormatMessage(QI),
          eI = this._Levels[II],
          gI = Array.isArray(RI) ? RI.slice(1) : [];
        eI.logFunc && eI.logFunc("BJS - " + TI, ...gI);
        const MI = `<div style='color:${eI.color}'>${TI}</div><br>`;
        WI._AddLogEntry(MI), WI._GenerateLimitMessage(QI, II)
      }
      static get LogCache() {
        return WI._LogCache
      }
      static ClearLogCache() {
        WI._LogCache = "", WI._LogLimitOutputs = {}, WI.errorsCount = 0
      }
      static set LogLevels(II) {
        WI.Log = WI._LogDisabled, WI.Warn = WI._LogDisabled, WI.Error = WI._LogDisabled;
        const RI = [WI.MessageLogLevel, WI.WarningLogLevel, WI.ErrorLogLevel];
        for (const sI of RI)
          if ((II & sI) === sI) {
            const II = this._Levels[sI];
            WI[II.name] = WI._LogEnabled.bind(WI, sI)
          }
      }
    }
    WI.NoneLogLevel = 0, WI.MessageLogLevel = 1, WI.WarningLogLevel = 2, WI.ErrorLogLevel = 4, WI.AllLogLevel = 7, WI.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", WI._LogCache = "", WI._LogLimitOutputs = {}, WI._Levels = [{}, {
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
    }], WI.errorsCount = 0, WI.Log = WI._LogEnabled.bind(WI, WI.MessageLogLevel), WI.Warn = WI._LogEnabled.bind(WI, WI.WarningLogLevel), WI.Error = WI._LogEnabled.bind(WI, WI.ErrorLogLevel)
  },
  40266: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI
    });
    const WI = "undefined" !== typeof WeakRef;
    class QI {
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(II, RI, sI, WI)
      }
      initialize(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = II, this.skipNextObservers = RI, this.target = sI, this.currentTarget = WI, this
      }
    }
    class TI {
      constructor(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = II, this.mask = RI, this.scope = sI, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(II)
      }
    }
    class eI {
      static FromPromise(II, RI) {
        const sI = new eI;
        return II.then((II => {
          sI.notifyObservers(II)
        })).catch((II => {
          if (!RI) throw II;
          RI.notifyObservers(II)
        })), sI
      }
      get observers() {
        return this._observers
      }
      constructor(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = RI, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new QI(0), II && (this._onObserverAdded = II)
      }
      add(II) {
        let RI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          sI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!II) return null;
        const QI = new TI(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        QI.unregisterOnNextCall = sI, RI ? this._observers.unshift(QI) : this._observers.push(QI), this._onObserverAdded && this._onObserverAdded(QI), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(QI, this._lastNotifiedValue);
        const eI = WI ? new WeakRef(this) : {
          deref: () => this
        };
        return QI._remove = function() {
          let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const RI = eI.deref();
          RI && (II ? RI.remove(QI) : RI._remove(QI))
        }, QI
      }
      addOnce(II) {
        return this.add(II, void 0, void 0, void 0, !0)
      }
      remove(II) {
        if (!II) return !1;
        II._remove = null;
        return -1 !== this._observers.indexOf(II) && (this._deferUnregister(II), !0)
      }
      removeCallback(II, RI) {
        for (let sI = 0; sI < this._observers.length; sI++) {
          const WI = this._observers[sI];
          if (!WI._willBeUnregistered && (WI.callback === II && (!RI || RI === WI.scope))) return this._deferUnregister(WI), !0
        }
        return !1
      }
      _deferUnregister(II) {
        II._willBeUnregistered || (this._numObserversMarkedAsDeleted++, II.unregisterOnNextCall = !1, II._willBeUnregistered = !0, setTimeout((() => {
          this._remove(II)
        }), 0))
      }
      _remove(II) {
        let RI = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!II) return !1;
        const sI = this._observers.indexOf(II);
        return -1 !== sI && (RI && this._numObserversMarkedAsDeleted--, this._observers.splice(sI, 1), !0)
      }
      makeObserverTopPriority(II) {
        this._remove(II, !1), this._observers.unshift(II)
      }
      makeObserverBottomPriority(II) {
        this._remove(II, !1), this._observers.push(II)
      }
      notifyObservers(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          sI = arguments.length > 2 ? arguments[2] : void 0,
          WI = arguments.length > 3 ? arguments[3] : void 0,
          QI = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = II), !this._observers.length) return !0;
        const TI = this._eventState;
        TI.mask = RI, TI.target = sI, TI.currentTarget = WI, TI.skipNextObservers = !1, TI.lastReturnValue = II, TI.userInfo = QI;
        for (const eI of this._observers)
          if (!eI._willBeUnregistered && (eI.mask & RI && (eI.unregisterOnNextCall && this._deferUnregister(eI), eI.scope ? TI.lastReturnValue = eI.callback.apply(eI.scope, [II, TI]) : TI.lastReturnValue = eI.callback(II, TI)), TI.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(II, RI) {
        let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = RI), II._willBeUnregistered) return;
        const WI = this._eventState;
        WI.mask = sI, WI.skipNextObservers = !1, II.unregisterOnNextCall && this._deferUnregister(II), II.callback(RI, WI)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const II = this._observers.pop();
          II && (II._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const II = new eI;
        return II._observers = this._observers.slice(0), II
      }
      hasSpecificMask() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const RI of this._observers)
          if (RI.mask & II || RI.mask === II) return !0;
        return !1
      }
    }
  },
  67044: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      AsyncLoop: () => WI.c,
      RegisterTools: () => WI.g,
      Tools: () => WI.j,
      className: () => WI.m
    });
    var WI = sI(43721);
    (0, WI.g)()
  },
  40277: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      e: () => QI
    });
    const WI = {};

    function QI(II, RI) {
      WI[II] = RI
    }

    function TI(II) {
      return WI[II]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);