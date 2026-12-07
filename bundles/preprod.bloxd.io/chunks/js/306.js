export const id = 306;
export const ids = [305, 306];
export const modules = {
  68029: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      RegisterShaderMaterial: () => Yb.e,
      ShaderMaterial: () => Yb.n,
      ShaderMaterialCreateFromSnippetAsync: () => Yb.f,
      ShaderMaterialParse: () => Yb.k,
      ShaderMaterialParseFromFileAsync: () => Yb.h,
      ShaderMaterialParseFromSnippetAsync: () => Yb.j
    });
    var Yb = Qb(44663);
    (0, Yb.e)()
  },
  41345: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Vb
    });
    var Yb = Qb(41349);
    class Vb {
      static GetPlanes(bb) {
        const Lb = [];
        for (let Qb = 0; Qb < 6; Qb++) Lb.push(new Yb.e(0, 0, 0, 0));
        return Vb.GetPlanesToRef(bb, Lb), Lb
      }
      static GetNearPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[2], Lb.normal.y = Qb[7] + Qb[6], Lb.normal.z = Qb[11] + Qb[10], Lb.d = Qb[15] + Qb[14], Lb.normalize()
      }
      static GetFarPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[2], Lb.normal.y = Qb[7] - Qb[6], Lb.normal.z = Qb[11] - Qb[10], Lb.d = Qb[15] - Qb[14], Lb.normalize()
      }
      static GetLeftPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[0], Lb.normal.y = Qb[7] + Qb[4], Lb.normal.z = Qb[11] + Qb[8], Lb.d = Qb[15] + Qb[12], Lb.normalize()
      }
      static GetRightPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[0], Lb.normal.y = Qb[7] - Qb[4], Lb.normal.z = Qb[11] - Qb[8], Lb.d = Qb[15] - Qb[12], Lb.normalize()
      }
      static GetTopPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] - Qb[1], Lb.normal.y = Qb[7] - Qb[5], Lb.normal.z = Qb[11] - Qb[9], Lb.d = Qb[15] - Qb[13], Lb.normalize()
      }
      static GetBottomPlaneToRef(bb, Lb) {
        const Qb = bb.m;
        Lb.normal.x = Qb[3] + Qb[1], Lb.normal.y = Qb[7] + Qb[5], Lb.normal.z = Qb[11] + Qb[9], Lb.d = Qb[15] + Qb[13], Lb.normalize()
      }
      static GetPlanesToRef(bb, Lb) {
        Vb.GetNearPlaneToRef(bb, Lb[0]), Vb.GetFarPlaneToRef(bb, Lb[1]), Vb.GetLeftPlaneToRef(bb, Lb[2]), Vb.GetRightPlaneToRef(bb, Lb[3]), Vb.GetTopPlaneToRef(bb, Lb[4]), Vb.GetBottomPlaneToRef(bb, Lb[5])
      }
      static IsPointInFrustum(bb, Lb) {
        for (let Qb = 0; Qb < 6; Qb++)
          if (Lb[Qb].dotCoordinate(bb) < 0) return !1;
        return !0
      }
    }
  },
  41349: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(40628);
    class Vb {
      constructor(bb, Lb, Qb, Vb) {
        this.normal = new Yb.l(bb, Lb, Qb), this.d = Vb
      }
      hrb() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Vb(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let bb = this.normal.getHashCode();
        return bb = 397 * bb ^ this.d, bb
      }
      normalize() {
        const bb = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Lb = 0;
        return 0 !== bb && (Lb = 1 / bb), this.normal.x *= Lb, this.normal.y *= Lb, this.normal.z *= Lb, this.d *= Lb, this
      }
      transform(bb) {
        const Lb = Vb._TmpMatrix;
        bb.invertToRef(Lb);
        const Qb = Lb.m,
          Yb = this.normal.x,
          Hb = this.normal.y,
          Sb = this.normal.z,
          rb = this.d,
          fb = Yb * Qb[0] + Hb * Qb[1] + Sb * Qb[2] + rb * Qb[3],
          mb = Yb * Qb[4] + Hb * Qb[5] + Sb * Qb[6] + rb * Qb[7],
          Ab = Yb * Qb[8] + Hb * Qb[9] + Sb * Qb[10] + rb * Qb[11],
          Fb = Yb * Qb[12] + Hb * Qb[13] + Sb * Qb[14] + rb * Qb[15];
        return new Vb(fb, mb, Ab, Fb)
      }
      dotCoordinate(bb) {
        return this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z + this.d
      }
      copyFromPoints(bb, Lb, Qb) {
        const Yb = Lb.x - bb.x,
          Vb = Lb.y - bb.y,
          Hb = Lb.z - bb.z,
          Sb = Qb.x - bb.x,
          rb = Qb.y - bb.y,
          fb = Qb.z - bb.z,
          mb = Vb * fb - Hb * rb,
          Ab = Hb * Sb - Yb * fb,
          Fb = Yb * rb - Vb * Sb,
          wb = Math.sqrt(mb * mb + Ab * Ab + Fb * Fb);
        let Xb;
        return Xb = 0 !== wb ? 1 / wb : 0, this.normal.x = mb * Xb, this.normal.y = Ab * Xb, this.normal.z = Fb * Xb, this.d = -(this.normal.x * bb.x + this.normal.y * bb.y + this.normal.z * bb.z), this
      }
      isFrontFacingTo(bb, Lb) {
        return Yb.l.Dot(this.normal, bb) <= Lb
      }
      signedDistanceTo(bb) {
        return Yb.l.Dot(bb, this.normal) + this.d
      }
      static FromArray(bb) {
        return new Vb(bb[0], bb[1], bb[2], bb[3])
      }
      static FromPoints(bb, Lb, Qb) {
        const Yb = new Vb(0, 0, 0, 0);
        return Yb.copyFromPoints(bb, Lb, Qb), Yb
      }
      static FromPositionAndNormal(bb, Lb) {
        const Qb = new Vb(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(bb, Lb, Qb)
      }
      static FromPositionAndNormalToRef(bb, Lb, Qb) {
        return Qb.normal.qD(Lb), Qb.normal.normalize(), Qb.d = -bb.dot(Qb.normal), Qb
      }
      static SignedDistanceToPlaneFromPositionAndNormal(bb, Lb, Qb) {
        const Vb = -(Lb.x * bb.x + Lb.y * bb.y + Lb.z * bb.z);
        return Yb.l.Dot(Qb, Lb) + Vb
      }
    }
    Vb._TmpMatrix = Yb.c.Identity()
  },
  42357: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(42366);
    const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
      ...bb
    } : null : bb.clone(Lb) : null;
    class Hb {
      static DeepCopy(bb, Lb, Qb, Hb) {
        let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const rb = function(bb) {
          const Lb = [];
          do {
            const Qb = Object.getOwnPropertyNames(bb);
            for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
          } while (bb = Object.getPrototypeOf(bb));
          return Lb
        }(bb);
        for (const mb of rb) {
          if ("_" === mb[0] && (!Hb || -1 === Hb.indexOf(mb))) continue;
          if (mb.endsWith("Observable")) continue;
          if (Qb && -1 !== Qb.indexOf(mb)) continue;
          const rb = bb[mb],
            Ab = typeof rb;
          if ("function" !== Ab) try {
            if ("object" === Ab)
              if (rb instanceof Uint8Array) Lb[mb] = Uint8Array.from(rb);
              else if (rb instanceof Array) {
              if (Lb[mb] = [], rb.length > 0)
                if ("object" == typeof rb[0])
                  for (let bb = 0; bb < rb.length; bb++) {
                    const Qb = Vb(rb[bb], Lb, Sb); - 1 === Lb[mb].indexOf(Qb) && Lb[mb].push(Qb)
                  } else Lb[mb] = rb.slice(0)
            } else Lb[mb] = Vb(rb, Lb, Sb);
            else Lb[mb] = rb
          } catch (fb) {
            Yb.d.Warn(fb.message)
          }
        }
      }
    }
  },
  41507: (bb, Lb, Qb) => {
    function Yb() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (bb => {
        const Lb = 16 * Math.random() | 0;
        return ("x" === bb ? Lb : 3 & Lb | 8).toString(16)
      }))
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  42366: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      static _CheckLimit(bb, Lb) {
        let Qb = Yb._LogLimitOutputs[bb];
        return Qb ? Qb.current++ : (Qb = {
          limit: Lb,
          current: 1
        }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
      }
      static _GenerateLimitMessage(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Qb = Yb._LogLimitOutputs[bb];
        if (!Qb || !Yb.MessageLimitReached) return;
        const Vb = this._Levels[Lb];
        Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
      }
      static _AddLogEntry(bb) {
        Yb._LogCache = bb + Yb._LogCache, Yb.OnNewCacheEntry && Yb.OnNewCacheEntry(bb)
      }
      static _FormatMessage(bb) {
        const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
          Qb = new Date;
        return "[" + Lb(Qb.getHours()) + ":" + Lb(Qb.getMinutes()) + ":" + Lb(Qb.getSeconds()) + "]: " + bb
      }
      static _LogDisabled(bb, Lb) {}
      static _LogEnabled() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Vb = Array.isArray(Lb) ? Lb[0] : Lb;
        if (void 0 !== Qb && !Yb._CheckLimit(Vb, Qb)) return;
        const Hb = Yb._FormatMessage(Vb),
          Sb = this._Levels[bb],
          rb = Array.isArray(Lb) ? Lb.slice(1) : [];
        Sb.logFunc && Sb.logFunc("BJS - " + Hb, ...rb);
        const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
        Yb._AddLogEntry(fb), Yb._GenerateLimitMessage(Vb, bb)
      }
      static get LogCache() {
        return Yb._LogCache
      }
      static ClearLogCache() {
        Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb.errorsCount = 0
      }
      static set LogLevels(bb) {
        Yb.Log = Yb._LogDisabled, Yb.Warn = Yb._LogDisabled, Yb.Error = Yb._LogDisabled;
        const Lb = [Yb.MessageLogLevel, Yb.WarningLogLevel, Yb.ErrorLogLevel];
        for (const Qb of Lb)
          if ((bb & Qb) === Qb) {
            const bb = this._Levels[Qb];
            Yb[bb.name] = Yb._LogEnabled.bind(Yb, Qb)
          }
      }
    }
    Yb.NoneLogLevel = 0, Yb.MessageLogLevel = 1, Yb.WarningLogLevel = 2, Yb.ErrorLogLevel = 4, Yb.AllLogLevel = 7, Yb.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb._Levels = [{}, {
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
    }], Yb.errorsCount = 0, Yb.Log = Yb._LogEnabled.bind(Yb, Yb.MessageLogLevel), Yb.Warn = Yb._LogEnabled.bind(Yb, Yb.WarningLogLevel), Yb.Error = Yb._LogEnabled.bind(Yb, Yb.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);