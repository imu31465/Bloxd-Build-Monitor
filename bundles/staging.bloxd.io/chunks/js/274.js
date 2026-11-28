export const id = 274;
export const ids = [273, 274];
export const modules = {
  64659: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      RegisterShaderMaterial: () => dt.d,
      ShaderMaterial: () => dt.q,
      ShaderMaterialCreateFromSnippetAsync: () => dt.e,
      ShaderMaterialParse: () => dt.m,
      ShaderMaterialParseFromFileAsync: () => dt.h,
      ShaderMaterialParseFromSnippetAsync: () => dt.l
    });
    var dt = bt(42289);
    (0, dt.d)()
  },
  39236: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    var dt = bt(39243);
    class qt {
      static GetPlanes(tt) {
        const jt = [];
        for (let bt = 0; bt < 6; bt++) jt.push(new dt.c(0, 0, 0, 0));
        return qt.GetPlanesToRef(tt, jt), jt
      }
      static GetNearPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[2], jt.normal.y = bt[7] + bt[6], jt.normal.z = bt[11] + bt[10], jt.d = bt[15] + bt[14], jt.normalize()
      }
      static GetFarPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[2], jt.normal.y = bt[7] - bt[6], jt.normal.z = bt[11] - bt[10], jt.d = bt[15] - bt[14], jt.normalize()
      }
      static GetLeftPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[0], jt.normal.y = bt[7] + bt[4], jt.normal.z = bt[11] + bt[8], jt.d = bt[15] + bt[12], jt.normalize()
      }
      static GetRightPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[0], jt.normal.y = bt[7] - bt[4], jt.normal.z = bt[11] - bt[8], jt.d = bt[15] - bt[12], jt.normalize()
      }
      static GetTopPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] - bt[1], jt.normal.y = bt[7] - bt[5], jt.normal.z = bt[11] - bt[9], jt.d = bt[15] - bt[13], jt.normalize()
      }
      static GetBottomPlaneToRef(tt, jt) {
        const bt = tt.m;
        jt.normal.x = bt[3] + bt[1], jt.normal.y = bt[7] + bt[5], jt.normal.z = bt[11] + bt[9], jt.d = bt[15] + bt[13], jt.normalize()
      }
      static GetPlanesToRef(tt, jt) {
        qt.GetNearPlaneToRef(tt, jt[0]), qt.GetFarPlaneToRef(tt, jt[1]), qt.GetLeftPlaneToRef(tt, jt[2]), qt.GetRightPlaneToRef(tt, jt[3]), qt.GetTopPlaneToRef(tt, jt[4]), qt.GetBottomPlaneToRef(tt, jt[5])
      }
      static IsPointInFrustum(tt, jt) {
        for (let bt = 0; bt < 6; bt++)
          if (jt[bt].dotCoordinate(tt) < 0) return !1;
        return !0
      }
    }
  },
  39243: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => qt
    });
    var dt = bt(38548);
    class qt {
      constructor(tt, jt, bt, qt) {
        this.normal = new dt.o(tt, jt, bt), this.d = qt
      }
      RKt() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new qt(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let tt = this.normal.getHashCode();
        return tt = 397 * tt ^ this.d, tt
      }
      normalize() {
        const tt = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let jt = 0;
        return 0 !== tt && (jt = 1 / tt), this.normal.x *= jt, this.normal.y *= jt, this.normal.z *= jt, this.d *= jt, this
      }
      transform(tt) {
        const jt = qt._TmpMatrix;
        tt.invertToRef(jt);
        const bt = jt.m,
          dt = this.normal.x,
          Kt = this.normal.y,
          Wt = this.normal.z,
          Dt = this.d,
          Qt = dt * bt[0] + Kt * bt[1] + Wt * bt[2] + Dt * bt[3],
          Ct = dt * bt[4] + Kt * bt[5] + Wt * bt[6] + Dt * bt[7],
          Jt = dt * bt[8] + Kt * bt[9] + Wt * bt[10] + Dt * bt[11],
          Vt = dt * bt[12] + Kt * bt[13] + Wt * bt[14] + Dt * bt[15];
        return new qt(Qt, Ct, Jt, Vt)
      }
      dotCoordinate(tt) {
        return this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z + this.d
      }
      copyFromPoints(tt, jt, bt) {
        const dt = jt.x - tt.x,
          qt = jt.y - tt.y,
          Kt = jt.z - tt.z,
          Wt = bt.x - tt.x,
          Dt = bt.y - tt.y,
          Qt = bt.z - tt.z,
          Ct = qt * Qt - Kt * Dt,
          Jt = Kt * Wt - dt * Qt,
          Vt = dt * Dt - qt * Wt,
          pt = Math.sqrt(Ct * Ct + Jt * Jt + Vt * Vt);
        let It;
        return It = 0 !== pt ? 1 / pt : 0, this.normal.x = Ct * It, this.normal.y = Jt * It, this.normal.z = Vt * It, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
      }
      isFrontFacingTo(tt, jt) {
        return dt.o.Dot(this.normal, tt) <= jt
      }
      signedDistanceTo(tt) {
        return dt.o.Dot(tt, this.normal) + this.d
      }
      static FromArray(tt) {
        return new qt(tt[0], tt[1], tt[2], tt[3])
      }
      static FromPoints(tt, jt, bt) {
        const dt = new qt(0, 0, 0, 0);
        return dt.copyFromPoints(tt, jt, bt), dt
      }
      static FromPositionAndNormal(tt, jt) {
        const bt = new qt(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(tt, jt, bt)
      }
      static FromPositionAndNormalToRef(tt, jt, bt) {
        return bt.normal.Tm(jt), bt.normal.normalize(), bt.d = -tt.dot(bt.normal), bt
      }
      static SignedDistanceToPlaneFromPositionAndNormal(tt, jt, bt) {
        const qt = -(jt.x * tt.x + jt.y * tt.y + jt.z * tt.z);
        return dt.o.Dot(bt, jt) + qt
      }
    }
    qt._TmpMatrix = dt.c.Identity()
  },
  40185: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(40187);
    const qt = (tt, jt, bt) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : bt && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(jt) : null;
    class Kt {
      static DeepCopy(tt, jt, bt, Kt) {
        let Wt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Dt = function(tt) {
          const jt = [];
          do {
            const bt = Object.getOwnPropertyNames(tt);
            for (const tt of bt) - 1 === jt.indexOf(tt) && jt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return jt
        }(tt);
        for (const Ct of Dt) {
          if ("_" === Ct[0] && (!Kt || -1 === Kt.indexOf(Ct))) continue;
          if (Ct.endsWith("Observable")) continue;
          if (bt && -1 !== bt.indexOf(Ct)) continue;
          const Dt = tt[Ct],
            Jt = typeof Dt;
          if ("function" !== Jt) try {
            if ("object" === Jt)
              if (Dt instanceof Uint8Array) jt[Ct] = Uint8Array.from(Dt);
              else if (Dt instanceof Array) {
              if (jt[Ct] = [], Dt.length > 0)
                if ("object" == typeof Dt[0])
                  for (let tt = 0; tt < Dt.length; tt++) {
                    const bt = qt(Dt[tt], jt, Wt); - 1 === jt[Ct].indexOf(bt) && jt[Ct].push(bt)
                  } else jt[Ct] = Dt.slice(0)
            } else jt[Ct] = qt(Dt, jt, Wt);
            else jt[Ct] = Dt
          } catch (Qt) {
            dt.d.Warn(Qt.message)
          }
        }
      }
    }
  },
  39409: (tt, jt, bt) => {
    function dt() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
        const jt = 16 * Math.random() | 0;
        return ("x" === tt ? jt : 3 & jt | 8).toString(16)
      }))
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  40187: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      static _CheckLimit(tt, jt) {
        let bt = dt._LogLimitOutputs[tt];
        return bt ? bt.current++ : (bt = {
          limit: jt,
          current: 1
        }, dt._LogLimitOutputs[tt] = bt), bt.current <= bt.limit
      }
      static _GenerateLimitMessage(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const bt = dt._LogLimitOutputs[tt];
        if (!bt || !dt.MessageLimitReached) return;
        const qt = this._Levels[jt];
        bt.current === bt.limit && dt[qt.name](dt.MessageLimitReached.replace(/%LIMIT%/g, "" + bt.limit).replace(/%TYPE%/g, qt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        dt._LogCache = tt + dt._LogCache, dt.OnNewCacheEntry && dt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const jt = tt => tt < 10 ? "0" + tt : "" + tt,
          bt = new Date;
        return "[" + jt(bt.getHours()) + ":" + jt(bt.getMinutes()) + ":" + jt(bt.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, jt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const qt = Array.isArray(jt) ? jt[0] : jt;
        if (void 0 !== bt && !dt._CheckLimit(qt, bt)) return;
        const Kt = dt._FormatMessage(qt),
          Wt = this._Levels[tt],
          Dt = Array.isArray(jt) ? jt.slice(1) : [];
        Wt.logFunc && Wt.logFunc("BJS - " + Kt, ...Dt);
        const Qt = `<div style='color:${Wt.color}'>${Kt}</div><br>`;
        dt._AddLogEntry(Qt), dt._GenerateLimitMessage(qt, tt)
      }
      static get LogCache() {
        return dt._LogCache
      }
      static ClearLogCache() {
        dt._LogCache = "", dt._LogLimitOutputs = {}, dt.errorsCount = 0
      }
      static set LogLevels(tt) {
        dt.Log = dt._LogDisabled, dt.Warn = dt._LogDisabled, dt.Error = dt._LogDisabled;
        const jt = [dt.MessageLogLevel, dt.WarningLogLevel, dt.ErrorLogLevel];
        for (const bt of jt)
          if ((tt & bt) === bt) {
            const tt = this._Levels[bt];
            dt[tt.name] = dt._LogEnabled.bind(dt, bt)
          }
      }
    }
    dt.NoneLogLevel = 0, dt.MessageLogLevel = 1, dt.WarningLogLevel = 2, dt.ErrorLogLevel = 4, dt.AllLogLevel = 7, dt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", dt._LogCache = "", dt._LogLimitOutputs = {}, dt._Levels = [{}, {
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
    }], dt.errorsCount = 0, dt.Log = dt._LogEnabled.bind(dt, dt.MessageLogLevel), dt.Warn = dt._LogEnabled.bind(dt, dt.WarningLogLevel), dt.Error = dt._LogEnabled.bind(dt, dt.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);