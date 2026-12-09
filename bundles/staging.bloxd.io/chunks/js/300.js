export const id = 300;
export const ids = [300];
export const modules = {
  40933: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    var le = je(40942);
    class Me {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Me.Instances = [], Me.OnEnginesDisposedObservable = new le.e, Me._LastCreatedScene = null, Me.UseFallbackTexture = !0, Me.FallbackTexture = ""
  },
  42664: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(42668);
    const Me = (ee, Qe, je) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : je && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Qe) : null;
    class ae {
      static DeepCopy(ee, Qe, je, ae) {
        let Re = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ne = function(ee) {
          const Qe = [];
          do {
            const je = Object.getOwnPropertyNames(ee);
            for (const ee of je) - 1 === Qe.indexOf(ee) && Qe.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Qe
        }(ee);
        for (const re of ne) {
          if ("_" === re[0] && (!ae || -1 === ae.indexOf(re))) continue;
          if (re.endsWith("Observable")) continue;
          if (je && -1 !== je.indexOf(re)) continue;
          const ne = ee[re],
            oe = typeof ne;
          if ("function" !== oe) try {
            if ("object" === oe)
              if (ne instanceof Uint8Array) Qe[re] = Uint8Array.from(ne);
              else if (ne instanceof Array) {
              if (Qe[re] = [], ne.length > 0)
                if ("object" == typeof ne[0])
                  for (let ee = 0; ee < ne.length; ee++) {
                    const je = Me(ne[ee], Qe, Re); - 1 === Qe[re].indexOf(je) && Qe[re].push(je)
                  } else Qe[re] = ne.slice(0)
            } else Qe[re] = Me(ne, Qe, Re);
            else Qe[re] = ne
          } catch (Ye) {
            le.d.Warn(Ye.message)
          }
        }
      }
    }
  },
  41789: (ee, Qe, je) => {
    function le() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Qe = 16 * Math.random() | 0;
        return ("x" === ee ? Qe : 3 & Qe | 8).toString(16)
      }))
    }
    je.d(Qe, {
      d: () => le
    })
  },
  42668: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {
      static _CheckLimit(ee, Qe) {
        let je = le._LogLimitOutputs[ee];
        return je ? je.current++ : (je = {
          limit: Qe,
          current: 1
        }, le._LogLimitOutputs[ee] = je), je.current <= je.limit
      }
      static _GenerateLimitMessage(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const je = le._LogLimitOutputs[ee];
        if (!je || !le.MessageLimitReached) return;
        const Me = this._Levels[Qe];
        je.current === je.limit && le[Me.name](le.MessageLimitReached.replace(/%LIMIT%/g, "" + je.limit).replace(/%TYPE%/g, Me.name ?? ""))
      }
      static _AddLogEntry(ee) {
        le._LogCache = ee + le._LogCache, le.OnNewCacheEntry && le.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Qe = ee => ee < 10 ? "0" + ee : "" + ee,
          je = new Date;
        return "[" + Qe(je.getHours()) + ":" + Qe(je.getMinutes()) + ":" + Qe(je.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Qe) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const Me = Array.isArray(Qe) ? Qe[0] : Qe;
        if (void 0 !== je && !le._CheckLimit(Me, je)) return;
        const ae = le._FormatMessage(Me),
          Re = this._Levels[ee],
          ne = Array.isArray(Qe) ? Qe.slice(1) : [];
        Re.logFunc && Re.logFunc("BJS - " + ae, ...ne);
        const Ye = `<div style='color:${Re.color}'>${ae}</div><br>`;
        le._AddLogEntry(Ye), le._GenerateLimitMessage(Me, ee)
      }
      static get LogCache() {
        return le._LogCache
      }
      static ClearLogCache() {
        le._LogCache = "", le._LogLimitOutputs = {}, le.errorsCount = 0
      }
      static set LogLevels(ee) {
        le.Log = le._LogDisabled, le.Warn = le._LogDisabled, le.Error = le._LogDisabled;
        const Qe = [le.MessageLogLevel, le.WarningLogLevel, le.ErrorLogLevel];
        for (const je of Qe)
          if ((ee & je) === je) {
            const ee = this._Levels[je];
            le[ee.name] = le._LogEnabled.bind(le, je)
          }
      }
    }
    le.NoneLogLevel = 0, le.MessageLogLevel = 1, le.WarningLogLevel = 2, le.ErrorLogLevel = 4, le.AllLogLevel = 7, le.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", le._LogCache = "", le._LogLimitOutputs = {}, le._Levels = [{}, {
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
    }], le.errorsCount = 0, le.Log = le._LogEnabled.bind(le, le.MessageLogLevel), le.Warn = le._LogEnabled.bind(le, le.WarningLogLevel), le.Error = le._LogEnabled.bind(le, le.ErrorLogLevel)
  },
  40942: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re
    });
    const le = "undefined" !== typeof WeakRef;
    class Me {
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(ee, Qe, je, le)
      }
      initialize(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = ee, this.skipNextObservers = Qe, this.target = je, this.currentTarget = le, this
      }
    }
    class ae {
      constructor(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = ee, this.mask = Qe, this.scope = je, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(ee)
      }
    }
    class Re {
      static FromPromise(ee, Qe) {
        const je = new Re;
        return ee.then((ee => {
          je.notifyObservers(ee)
        })).catch((ee => {
          if (!Qe) throw ee;
          Qe.notifyObservers(ee)
        })), je
      }
      get observers() {
        return this._observers
      }
      constructor(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Qe, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Me(0), ee && (this._onObserverAdded = ee)
      }
      add(ee) {
        let Qe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          je = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!ee) return null;
        const Me = new ae(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Me.unregisterOnNextCall = je, Qe ? this._observers.unshift(Me) : this._observers.push(Me), this._onObserverAdded && this._onObserverAdded(Me), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Me, this._lastNotifiedValue);
        const Re = le ? new WeakRef(this) : {
          deref: () => this
        };
        return Me._remove = function() {
          let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Qe = Re.deref();
          Qe && (ee ? Qe.remove(Me) : Qe._remove(Me))
        }, Me
      }
      addOnce(ee) {
        return this.add(ee, void 0, void 0, void 0, !0)
      }
      remove(ee) {
        if (!ee) return !1;
        ee._remove = null;
        return -1 !== this._observers.indexOf(ee) && (this._deferUnregister(ee), !0)
      }
      removeCallback(ee, Qe) {
        for (let je = 0; je < this._observers.length; je++) {
          const le = this._observers[je];
          if (!le._willBeUnregistered && (le.callback === ee && (!Qe || Qe === le.scope))) return this._deferUnregister(le), !0
        }
        return !1
      }
      _deferUnregister(ee) {
        ee._willBeUnregistered || (this._numObserversMarkedAsDeleted++, ee.unregisterOnNextCall = !1, ee._willBeUnregistered = !0, setTimeout((() => {
          this._remove(ee)
        }), 0))
      }
      _remove(ee) {
        let Qe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!ee) return !1;
        const je = this._observers.indexOf(ee);
        return -1 !== je && (Qe && this._numObserversMarkedAsDeleted--, this._observers.splice(je, 1), !0)
      }
      makeObserverTopPriority(ee) {
        this._remove(ee, !1), this._observers.unshift(ee)
      }
      makeObserverBottomPriority(ee) {
        this._remove(ee, !1), this._observers.push(ee)
      }
      notifyObservers(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          je = arguments.length > 2 ? arguments[2] : void 0,
          le = arguments.length > 3 ? arguments[3] : void 0,
          Me = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = ee), !this._observers.length) return !0;
        const ae = this._eventState;
        ae.mask = Qe, ae.target = je, ae.currentTarget = le, ae.skipNextObservers = !1, ae.lastReturnValue = ee, ae.userInfo = Me;
        for (const Re of this._observers)
          if (!Re._willBeUnregistered && (Re.mask & Qe && (Re.unregisterOnNextCall && this._deferUnregister(Re), Re.scope ? ae.lastReturnValue = Re.callback.apply(Re.scope, [ee, ae]) : ae.lastReturnValue = Re.callback(ee, ae)), ae.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(ee, Qe) {
        let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Qe), ee._willBeUnregistered) return;
        const le = this._eventState;
        le.mask = je, le.skipNextObservers = !1, ee.unregisterOnNextCall && this._deferUnregister(ee), ee.callback(Qe, le)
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
        const ee = new Re;
        return ee._observers = this._observers.slice(0), ee
      }
      hasSpecificMask() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Qe of this._observers)
          if (Qe.mask & ee || Qe.mask === ee) return !0;
        return !1
      }
    }
  },
  68139: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      AsyncLoop: () => le.c,
      RegisterTools: () => le.d,
      Tools: () => le.f,
      className: () => le.g
    });
    var le = je(44522);
    (0, le.d)()
  },
  40959: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      e: () => Me
    });
    const le = {};

    function Me(ee, Qe) {
      le[ee] = Qe
    }

    function ae(ee) {
      return le[ee]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);