export const id = 280;
export const ids = [280];
export const modules = {
  39303: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(39312);
    class sr {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    sr.Instances = [], sr.OnEnginesDisposedObservable = new pr.c, sr._LastCreatedScene = null, sr.UseFallbackTexture = !0, sr.FallbackTexture = ""
  },
  41024: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(41029);
    const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
      ...rr
    } : null : rr.clone(Lr) : null;
    class Kr {
      static DeepCopy(rr, Lr, tr, Kr) {
        let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const br = function(rr) {
          const Lr = [];
          do {
            const tr = Object.getOwnPropertyNames(rr);
            for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
          } while (rr = Object.getPrototypeOf(rr));
          return Lr
        }(rr);
        for (const Sr of br) {
          if ("_" === Sr[0] && (!Kr || -1 === Kr.indexOf(Sr))) continue;
          if (Sr.endsWith("Observable")) continue;
          if (tr && -1 !== tr.indexOf(Sr)) continue;
          const br = rr[Sr],
            Rr = typeof br;
          if ("function" !== Rr) try {
            if ("object" === Rr)
              if (br instanceof Uint8Array) Lr[Sr] = Uint8Array.from(br);
              else if (br instanceof Array) {
              if (Lr[Sr] = [], br.length > 0)
                if ("object" == typeof br[0])
                  for (let rr = 0; rr < br.length; rr++) {
                    const tr = sr(br[rr], Lr, Cr); - 1 === Lr[Sr].indexOf(tr) && Lr[Sr].push(tr)
                  } else Lr[Sr] = br.slice(0)
            } else Lr[Sr] = sr(br, Lr, Cr);
            else Lr[Sr] = br
          } catch (kr) {
            pr.b.Warn(kr.message)
          }
        }
      }
    }
  },
  40150: (rr, Lr, tr) => {
    function pr() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (rr => {
        const Lr = 16 * Math.random() | 0;
        return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
      }))
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  41029: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      static _CheckLimit(rr, Lr) {
        let tr = pr._LogLimitOutputs[rr];
        return tr ? tr.current++ : (tr = {
          limit: Lr,
          current: 1
        }, pr._LogLimitOutputs[rr] = tr), tr.current <= tr.limit
      }
      static _GenerateLimitMessage(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const tr = pr._LogLimitOutputs[rr];
        if (!tr || !pr.MessageLimitReached) return;
        const sr = this._Levels[Lr];
        tr.current === tr.limit && pr[sr.name](pr.MessageLimitReached.replace(/%LIMIT%/g, "" + tr.limit).replace(/%TYPE%/g, sr.name ?? ""))
      }
      static _AddLogEntry(rr) {
        pr._LogCache = rr + pr._LogCache, pr.OnNewCacheEntry && pr.OnNewCacheEntry(rr)
      }
      static _FormatMessage(rr) {
        const Lr = rr => rr < 10 ? "0" + rr : "" + rr,
          tr = new Date;
        return "[" + Lr(tr.getHours()) + ":" + Lr(tr.getMinutes()) + ":" + Lr(tr.getSeconds()) + "]: " + rr
      }
      static _LogDisabled(rr, Lr) {}
      static _LogEnabled() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const sr = Array.isArray(Lr) ? Lr[0] : Lr;
        if (void 0 !== tr && !pr._CheckLimit(sr, tr)) return;
        const Kr = pr._FormatMessage(sr),
          Cr = this._Levels[rr],
          br = Array.isArray(Lr) ? Lr.slice(1) : [];
        Cr.logFunc && Cr.logFunc("BJS - " + Kr, ...br);
        const kr = `<div style='color:${Cr.color}'>${Kr}</div><br>`;
        pr._AddLogEntry(kr), pr._GenerateLimitMessage(sr, rr)
      }
      static get LogCache() {
        return pr._LogCache
      }
      static ClearLogCache() {
        pr._LogCache = "", pr._LogLimitOutputs = {}, pr.errorsCount = 0
      }
      static set LogLevels(rr) {
        pr.Log = pr._LogDisabled, pr.Warn = pr._LogDisabled, pr.Error = pr._LogDisabled;
        const Lr = [pr.MessageLogLevel, pr.WarningLogLevel, pr.ErrorLogLevel];
        for (const tr of Lr)
          if ((rr & tr) === tr) {
            const rr = this._Levels[tr];
            pr[rr.name] = pr._LogEnabled.bind(pr, tr)
          }
      }
    }
    pr.NoneLogLevel = 0, pr.MessageLogLevel = 1, pr.WarningLogLevel = 2, pr.ErrorLogLevel = 4, pr.AllLogLevel = 7, pr.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", pr._LogCache = "", pr._LogLimitOutputs = {}, pr._Levels = [{}, {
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
    }], pr.errorsCount = 0, pr.Log = pr._LogEnabled.bind(pr, pr.MessageLogLevel), pr.Warn = pr._LogEnabled.bind(pr, pr.WarningLogLevel), pr.Error = pr._LogEnabled.bind(pr, pr.ErrorLogLevel)
  },
  39312: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    const pr = "undefined" !== typeof WeakRef;
    class sr {
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(rr, Lr, tr, pr)
      }
      initialize(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = rr, this.skipNextObservers = Lr, this.target = tr, this.currentTarget = pr, this
      }
    }
    class Kr {
      constructor(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = rr, this.mask = Lr, this.scope = tr, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(rr)
      }
    }
    class Cr {
      static FromPromise(rr, Lr) {
        const tr = new Cr;
        return rr.then((rr => {
          tr.notifyObservers(rr)
        })).catch((rr => {
          if (!Lr) throw rr;
          Lr.notifyObservers(rr)
        })), tr
      }
      get observers() {
        return this._observers
      }
      constructor(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Lr, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new sr(0), rr && (this._onObserverAdded = rr)
      }
      add(rr) {
        let Lr = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          tr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!rr) return null;
        const sr = new Kr(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        sr.unregisterOnNextCall = tr, Lr ? this._observers.unshift(sr) : this._observers.push(sr), this._onObserverAdded && this._onObserverAdded(sr), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(sr, this._lastNotifiedValue);
        const Cr = pr ? new WeakRef(this) : {
          deref: () => this
        };
        return sr._remove = function() {
          let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Lr = Cr.deref();
          Lr && (rr ? Lr.remove(sr) : Lr._remove(sr))
        }, sr
      }
      addOnce(rr) {
        return this.add(rr, void 0, void 0, void 0, !0)
      }
      remove(rr) {
        if (!rr) return !1;
        rr._remove = null;
        return -1 !== this._observers.indexOf(rr) && (this._deferUnregister(rr), !0)
      }
      removeCallback(rr, Lr) {
        for (let tr = 0; tr < this._observers.length; tr++) {
          const pr = this._observers[tr];
          if (!pr._willBeUnregistered && (pr.callback === rr && (!Lr || Lr === pr.scope))) return this._deferUnregister(pr), !0
        }
        return !1
      }
      _deferUnregister(rr) {
        rr._willBeUnregistered || (this._numObserversMarkedAsDeleted++, rr.unregisterOnNextCall = !1, rr._willBeUnregistered = !0, setTimeout((() => {
          this._remove(rr)
        }), 0))
      }
      _remove(rr) {
        let Lr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!rr) return !1;
        const tr = this._observers.indexOf(rr);
        return -1 !== tr && (Lr && this._numObserversMarkedAsDeleted--, this._observers.splice(tr, 1), !0)
      }
      makeObserverTopPriority(rr) {
        this._remove(rr, !1), this._observers.unshift(rr)
      }
      makeObserverBottomPriority(rr) {
        this._remove(rr, !1), this._observers.push(rr)
      }
      notifyObservers(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          tr = arguments.length > 2 ? arguments[2] : void 0,
          pr = arguments.length > 3 ? arguments[3] : void 0,
          sr = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = rr), !this._observers.length) return !0;
        const Kr = this._eventState;
        Kr.mask = Lr, Kr.target = tr, Kr.currentTarget = pr, Kr.skipNextObservers = !1, Kr.lastReturnValue = rr, Kr.userInfo = sr;
        for (const Cr of this._observers)
          if (!Cr._willBeUnregistered && (Cr.mask & Lr && (Cr.unregisterOnNextCall && this._deferUnregister(Cr), Cr.scope ? Kr.lastReturnValue = Cr.callback.apply(Cr.scope, [rr, Kr]) : Kr.lastReturnValue = Cr.callback(rr, Kr)), Kr.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(rr, Lr) {
        let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Lr), rr._willBeUnregistered) return;
        const pr = this._eventState;
        pr.mask = tr, pr.skipNextObservers = !1, rr.unregisterOnNextCall && this._deferUnregister(rr), rr.callback(Lr, pr)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const rr = this._observers.pop();
          rr && (rr._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const rr = new Cr;
        return rr._observers = this._observers.slice(0), rr
      }
      hasSpecificMask() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Lr of this._observers)
          if (Lr.mask & rr || Lr.mask === rr) return !0;
        return !1
      }
    }
  },
  65488: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      AsyncLoop: () => pr.d,
      RegisterTools: () => pr.g,
      Tools: () => pr.j,
      className: () => pr.n
    });
    var pr = tr(42866);
    (0, pr.g)()
  },
  39332: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      h: () => sr
    });
    const pr = {};

    function sr(rr, Lr) {
      pr[rr] = Lr
    }

    function Kr(rr) {
      return pr[rr]
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);