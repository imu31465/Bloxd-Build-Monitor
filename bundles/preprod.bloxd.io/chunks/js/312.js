export const id = 312;
export const ids = [311, 312];
export const modules = {
  68405: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      RegisterShaderMaterial: () => Lt.d,
      ShaderMaterial: () => Lt.o,
      ShaderMaterialCreateFromSnippetAsync: () => Lt.f,
      ShaderMaterialParse: () => Lt.m,
      ShaderMaterialParseFromFileAsync: () => Lt.i,
      ShaderMaterialParseFromSnippetAsync: () => Lt.j
    });
    var Lt = ht(45312);
    (0, Lt.d)()
  },
  41955: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Rt
    });
    var Lt = ht(41957);
    class Rt {
      static GetPlanes(tt) {
        const pt = [];
        for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
        return Rt.GetPlanesToRef(tt, pt), pt
      }
      static GetNearPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
      }
      static GetFarPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
      }
      static GetLeftPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[0], pt.normal.y = ht[7] + ht[4], pt.normal.z = ht[11] + ht[8], pt.d = ht[15] + ht[12], pt.normalize()
      }
      static GetRightPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[0], pt.normal.y = ht[7] - ht[4], pt.normal.z = ht[11] - ht[8], pt.d = ht[15] - ht[12], pt.normalize()
      }
      static GetTopPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] - ht[1], pt.normal.y = ht[7] - ht[5], pt.normal.z = ht[11] - ht[9], pt.d = ht[15] - ht[13], pt.normalize()
      }
      static GetBottomPlaneToRef(tt, pt) {
        const ht = tt.m;
        pt.normal.x = ht[3] + ht[1], pt.normal.y = ht[7] + ht[5], pt.normal.z = ht[11] + ht[9], pt.d = ht[15] + ht[13], pt.normalize()
      }
      static GetPlanesToRef(tt, pt) {
        Rt.GetNearPlaneToRef(tt, pt[0]), Rt.GetFarPlaneToRef(tt, pt[1]), Rt.GetLeftPlaneToRef(tt, pt[2]), Rt.GetRightPlaneToRef(tt, pt[3]), Rt.GetTopPlaneToRef(tt, pt[4]), Rt.GetBottomPlaneToRef(tt, pt[5])
      }
      static IsPointInFrustum(tt, pt) {
        for (let ht = 0; ht < 6; ht++)
          if (pt[ht].dotCoordinate(tt) < 0) return !1;
        return !0
      }
    }
  },
  41957: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt
    });
    var Lt = ht(41225);
    class Rt {
      constructor(tt, pt, ht, Rt) {
        this.normal = new Lt.s(tt, pt, ht), this.d = Rt
      }
      bUt() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let pt = 0;
        return 0 !== tt && (pt = 1 / tt), this.normal.x *= pt, this.normal.y *= pt, this.normal.z *= pt, this.d *= pt, this
      }
      transform(tt) {
        const pt = Rt._TmpMatrix;
        tt.invertToRef(pt);
        const ht = pt.m,
          Lt = this.normal.x,
          At = this.normal.y,
          bt = this.normal.z,
          Ut = this.d,
          Gt = Lt * ht[0] + At * ht[1] + bt * ht[2] + Ut * ht[3],
          et = Lt * ht[4] + At * ht[5] + bt * ht[6] + Ut * ht[7],
          kt = Lt * ht[8] + At * ht[9] + bt * ht[10] + Ut * ht[11],
          mt = Lt * ht[12] + At * ht[13] + bt * ht[14] + Ut * ht[15];
        return new Rt(Gt, et, kt, mt)
      }
      dotCoordinate(tt) {
        return this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z + this.d
      }
      copyFromPoints(tt, pt, ht) {
        const Lt = pt.x - tt.x,
          Rt = pt.y - tt.y,
          At = pt.z - tt.z,
          bt = ht.x - tt.x,
          Ut = ht.y - tt.y,
          Gt = ht.z - tt.z,
          et = Rt * Gt - At * Ut,
          kt = At * bt - Lt * Gt,
          mt = Lt * Ut - Rt * bt,
          Tt = Math.sqrt(et * et + kt * kt + mt * mt);
        let Ot;
        return Ot = 0 !== Tt ? 1 / Tt : 0, this.normal.x = et * Ot, this.normal.y = kt * Ot, this.normal.z = mt * Ot, this.d = -(this.normal.x * tt.x + this.normal.y * tt.y + this.normal.z * tt.z), this
      }
      isFrontFacingTo(tt, pt) {
        return Lt.s.Dot(this.normal, tt) <= pt
      }
      signedDistanceTo(tt) {
        return Lt.s.Dot(tt, this.normal) + this.d
      }
      static FromArray(tt) {
        return new Rt(tt[0], tt[1], tt[2], tt[3])
      }
      static FromPoints(tt, pt, ht) {
        const Lt = new Rt(0, 0, 0, 0);
        return Lt.copyFromPoints(tt, pt, ht), Lt
      }
      static FromPositionAndNormal(tt, pt) {
        const ht = new Rt(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(tt, pt, ht)
      }
      static FromPositionAndNormalToRef(tt, pt, ht) {
        return ht.normal.Jw(pt), ht.normal.normalize(), ht.d = -tt.dot(ht.normal), ht
      }
      static SignedDistanceToPlaneFromPositionAndNormal(tt, pt, ht) {
        const Rt = -(pt.x * tt.x + pt.y * tt.y + pt.z * tt.z);
        return Lt.s.Dot(ht, pt) + Rt
      }
    }
    Rt._TmpMatrix = Lt.c.Identity()
  },
  42956: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(42964);
    const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(pt) : null;
    class At {
      static DeepCopy(tt, pt, ht, At) {
        let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ut = function(tt) {
          const pt = [];
          do {
            const ht = Object.getOwnPropertyNames(tt);
            for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return pt
        }(tt);
        for (const et of Ut) {
          if ("_" === et[0] && (!At || -1 === At.indexOf(et))) continue;
          if (et.endsWith("Observable")) continue;
          if (ht && -1 !== ht.indexOf(et)) continue;
          const Ut = tt[et],
            kt = typeof Ut;
          if ("function" !== kt) try {
            if ("object" === kt)
              if (Ut instanceof Uint8Array) pt[et] = Uint8Array.from(Ut);
              else if (Ut instanceof Array) {
              if (pt[et] = [], Ut.length > 0)
                if ("object" == typeof Ut[0])
                  for (let tt = 0; tt < Ut.length; tt++) {
                    const ht = Rt(Ut[tt], pt, bt); - 1 === pt[et].indexOf(ht) && pt[et].push(ht)
                  } else pt[et] = Ut.slice(0)
            } else pt[et] = Rt(Ut, pt, bt);
            else pt[et] = Ut
          } catch (Gt) {
            Lt.c.Warn(Gt.message)
          }
        }
      }
    }
  },
  42119: (tt, pt, ht) => {
    function Lt() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
        const pt = 16 * Math.random() | 0;
        return ("x" === tt ? pt : 3 & pt | 8).toString(16)
      }))
    }
    ht.d(pt, {
      e: () => Lt
    })
  },
  42964: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {
      static _CheckLimit(tt, pt) {
        let ht = Lt._LogLimitOutputs[tt];
        return ht ? ht.current++ : (ht = {
          limit: pt,
          current: 1
        }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
      }
      static _GenerateLimitMessage(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ht = Lt._LogLimitOutputs[tt];
        if (!ht || !Lt.MessageLimitReached) return;
        const Rt = this._Levels[pt];
        ht.current === ht.limit && Lt[Rt.name](Lt.MessageLimitReached.replace(/%LIMIT%/g, "" + ht.limit).replace(/%TYPE%/g, Rt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        Lt._LogCache = tt + Lt._LogCache, Lt.OnNewCacheEntry && Lt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const pt = tt => tt < 10 ? "0" + tt : "" + tt,
          ht = new Date;
        return "[" + pt(ht.getHours()) + ":" + pt(ht.getMinutes()) + ":" + pt(ht.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, pt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Rt = Array.isArray(pt) ? pt[0] : pt;
        if (void 0 !== ht && !Lt._CheckLimit(Rt, ht)) return;
        const At = Lt._FormatMessage(Rt),
          bt = this._Levels[tt],
          Ut = Array.isArray(pt) ? pt.slice(1) : [];
        bt.logFunc && bt.logFunc("BJS - " + At, ...Ut);
        const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
        Lt._AddLogEntry(Gt), Lt._GenerateLimitMessage(Rt, tt)
      }
      static get LogCache() {
        return Lt._LogCache
      }
      static ClearLogCache() {
        Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt.errorsCount = 0
      }
      static set LogLevels(tt) {
        Lt.Log = Lt._LogDisabled, Lt.Warn = Lt._LogDisabled, Lt.Error = Lt._LogDisabled;
        const pt = [Lt.MessageLogLevel, Lt.WarningLogLevel, Lt.ErrorLogLevel];
        for (const ht of pt)
          if ((tt & ht) === ht) {
            const tt = this._Levels[ht];
            Lt[tt.name] = Lt._LogEnabled.bind(Lt, ht)
          }
      }
    }
    Lt.NoneLogLevel = 0, Lt.MessageLogLevel = 1, Lt.WarningLogLevel = 2, Lt.ErrorLogLevel = 4, Lt.AllLogLevel = 7, Lt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt._Levels = [{}, {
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
    }], Lt.errorsCount = 0, Lt.Log = Lt._LogEnabled.bind(Lt, Lt.MessageLogLevel), Lt.Warn = Lt._LogEnabled.bind(Lt, Lt.WarningLogLevel), Lt.Error = Lt._LogEnabled.bind(Lt, Lt.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);