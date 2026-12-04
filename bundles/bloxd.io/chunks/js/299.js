export const id = 299;
export const ids = [298, 299];
export const modules = {
  67273: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      RegisterShaderMaterial: () => Ps.c,
      ShaderMaterial: () => Ps.q,
      ShaderMaterialCreateFromSnippetAsync: () => Ps.f,
      ShaderMaterialParse: () => Ps.p,
      ShaderMaterialParseFromFileAsync: () => Ps.i,
      ShaderMaterialParseFromSnippetAsync: () => Ps.l
    });
    var Ps = qs(44009);
    (0, Ps.c)()
  },
  40801: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as
    });
    var Ps = qs(40809);
    class as {
      static GetPlanes(ss) {
        const Ms = [];
        for (let qs = 0; qs < 6; qs++) Ms.push(new Ps.b(0, 0, 0, 0));
        return as.GetPlanesToRef(ss, Ms), Ms
      }
      static GetNearPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[2], Ms.normal.y = qs[7] + qs[6], Ms.normal.z = qs[11] + qs[10], Ms.d = qs[15] + qs[14], Ms.normalize()
      }
      static GetFarPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[2], Ms.normal.y = qs[7] - qs[6], Ms.normal.z = qs[11] - qs[10], Ms.d = qs[15] - qs[14], Ms.normalize()
      }
      static GetLeftPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[0], Ms.normal.y = qs[7] + qs[4], Ms.normal.z = qs[11] + qs[8], Ms.d = qs[15] + qs[12], Ms.normalize()
      }
      static GetRightPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[0], Ms.normal.y = qs[7] - qs[4], Ms.normal.z = qs[11] - qs[8], Ms.d = qs[15] - qs[12], Ms.normalize()
      }
      static GetTopPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] - qs[1], Ms.normal.y = qs[7] - qs[5], Ms.normal.z = qs[11] - qs[9], Ms.d = qs[15] - qs[13], Ms.normalize()
      }
      static GetBottomPlaneToRef(ss, Ms) {
        const qs = ss.m;
        Ms.normal.x = qs[3] + qs[1], Ms.normal.y = qs[7] + qs[5], Ms.normal.z = qs[11] + qs[9], Ms.d = qs[15] + qs[13], Ms.normalize()
      }
      static GetPlanesToRef(ss, Ms) {
        as.GetNearPlaneToRef(ss, Ms[0]), as.GetFarPlaneToRef(ss, Ms[1]), as.GetLeftPlaneToRef(ss, Ms[2]), as.GetRightPlaneToRef(ss, Ms[3]), as.GetTopPlaneToRef(ss, Ms[4]), as.GetBottomPlaneToRef(ss, Ms[5])
      }
      static IsPointInFrustum(ss, Ms) {
        for (let qs = 0; qs < 6; qs++)
          if (Ms[qs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40809: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => as
    });
    var Ps = qs(40067);
    class as {
      constructor(ss, Ms, qs, as) {
        this.normal = new Ps.l(ss, Ms, qs), this.d = as
      }
      mbs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new as(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ss = this.normal.getHashCode();
        return ss = 397 * ss ^ this.d, ss
      }
      normalize() {
        const ss = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Ms = 0;
        return 0 !== ss && (Ms = 1 / ss), this.normal.x *= Ms, this.normal.y *= Ms, this.normal.z *= Ms, this.d *= Ms, this
      }
      transform(ss) {
        const Ms = as._TmpMatrix;
        ss.invertToRef(Ms);
        const qs = Ms.m,
          Ps = this.normal.x,
          Ys = this.normal.y,
          bs = this.normal.z,
          gs = this.d,
          vs = Ps * qs[0] + Ys * qs[1] + bs * qs[2] + gs * qs[3],
          Fs = Ps * qs[4] + Ys * qs[5] + bs * qs[6] + gs * qs[7],
          zs = Ps * qs[8] + Ys * qs[9] + bs * qs[10] + gs * qs[11],
          Xs = Ps * qs[12] + Ys * qs[13] + bs * qs[14] + gs * qs[15];
        return new as(vs, Fs, zs, Xs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Ms, qs) {
        const Ps = Ms.x - ss.x,
          as = Ms.y - ss.y,
          Ys = Ms.z - ss.z,
          bs = qs.x - ss.x,
          gs = qs.y - ss.y,
          vs = qs.z - ss.z,
          Fs = as * vs - Ys * gs,
          zs = Ys * bs - Ps * vs,
          Xs = Ps * gs - as * bs,
          ds = Math.sqrt(Fs * Fs + zs * zs + Xs * Xs);
        let os;
        return os = 0 !== ds ? 1 / ds : 0, this.normal.x = Fs * os, this.normal.y = zs * os, this.normal.z = Xs * os, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Ms) {
        return Ps.l.Dot(this.normal, ss) <= Ms
      }
      signedDistanceTo(ss) {
        return Ps.l.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new as(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Ms, qs) {
        const Ps = new as(0, 0, 0, 0);
        return Ps.copyFromPoints(ss, Ms, qs), Ps
      }
      static FromPositionAndNormal(ss, Ms) {
        const qs = new as(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Ms, qs)
      }
      static FromPositionAndNormalToRef(ss, Ms, qs) {
        return qs.normal.uL(Ms), qs.normal.normalize(), qs.d = -ss.dot(qs.normal), qs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Ms, qs) {
        const as = -(Ms.x * ss.x + Ms.y * ss.y + Ms.z * ss.z);
        return Ps.l.Dot(qs, Ms) + as
      }
    }
    as._TmpMatrix = Ps.c.Identity()
  },
  41785: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(41789);
    const as = (ss, Ms, qs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : qs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Ms) : null;
    class Ys {
      static DeepCopy(ss, Ms, qs, Ys) {
        let bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gs = function(ss) {
          const Ms = [];
          do {
            const qs = Object.getOwnPropertyNames(ss);
            for (const ss of qs) - 1 === Ms.indexOf(ss) && Ms.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Ms
        }(ss);
        for (const Fs of gs) {
          if ("_" === Fs[0] && (!Ys || -1 === Ys.indexOf(Fs))) continue;
          if (Fs.endsWith("Observable")) continue;
          if (qs && -1 !== qs.indexOf(Fs)) continue;
          const gs = ss[Fs],
            zs = typeof gs;
          if ("function" !== zs) try {
            if ("object" === zs)
              if (gs instanceof Uint8Array) Ms[Fs] = Uint8Array.from(gs);
              else if (gs instanceof Array) {
              if (Ms[Fs] = [], gs.length > 0)
                if ("object" == typeof gs[0])
                  for (let ss = 0; ss < gs.length; ss++) {
                    const qs = as(gs[ss], Ms, bs); - 1 === Ms[Fs].indexOf(qs) && Ms[Fs].push(qs)
                  } else Ms[Fs] = gs.slice(0)
            } else Ms[Fs] = as(gs, Ms, bs);
            else Ms[Fs] = gs
          } catch (vs) {
            Ps.e.Warn(vs.message)
          }
        }
      }
    }
  },
  40945: (ss, Ms, qs) => {
    function Ps() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Ms = 16 * Math.random() | 0;
        return ("x" === ss ? Ms : 3 & Ms | 8).toString(16)
      }))
    }
    qs.d(Ms, {
      b: () => Ps
    })
  },
  41789: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      static _CheckLimit(ss, Ms) {
        let qs = Ps._LogLimitOutputs[ss];
        return qs ? qs.current++ : (qs = {
          limit: Ms,
          current: 1
        }, Ps._LogLimitOutputs[ss] = qs), qs.current <= qs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const qs = Ps._LogLimitOutputs[ss];
        if (!qs || !Ps.MessageLimitReached) return;
        const as = this._Levels[Ms];
        qs.current === qs.limit && Ps[as.name](Ps.MessageLimitReached.replace(/%LIMIT%/g, "" + qs.limit).replace(/%TYPE%/g, as.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ps._LogCache = ss + Ps._LogCache, Ps.OnNewCacheEntry && Ps.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Ms = ss => ss < 10 ? "0" + ss : "" + ss,
          qs = new Date;
        return "[" + Ms(qs.getHours()) + ":" + Ms(qs.getMinutes()) + ":" + Ms(qs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Ms) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const as = Array.isArray(Ms) ? Ms[0] : Ms;
        if (void 0 !== qs && !Ps._CheckLimit(as, qs)) return;
        const Ys = Ps._FormatMessage(as),
          bs = this._Levels[ss],
          gs = Array.isArray(Ms) ? Ms.slice(1) : [];
        bs.logFunc && bs.logFunc("BJS - " + Ys, ...gs);
        const vs = `<div style='color:${bs.color}'>${Ys}</div><br>`;
        Ps._AddLogEntry(vs), Ps._GenerateLimitMessage(as, ss)
      }
      static get LogCache() {
        return Ps._LogCache
      }
      static ClearLogCache() {
        Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ps.Log = Ps._LogDisabled, Ps.Warn = Ps._LogDisabled, Ps.Error = Ps._LogDisabled;
        const Ms = [Ps.MessageLogLevel, Ps.WarningLogLevel, Ps.ErrorLogLevel];
        for (const qs of Ms)
          if ((ss & qs) === qs) {
            const ss = this._Levels[qs];
            Ps[ss.name] = Ps._LogEnabled.bind(Ps, qs)
          }
      }
    }
    Ps.NoneLogLevel = 0, Ps.MessageLogLevel = 1, Ps.WarningLogLevel = 2, Ps.ErrorLogLevel = 4, Ps.AllLogLevel = 7, Ps.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps._Levels = [{}, {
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
    }], Ps.errorsCount = 0, Ps.Log = Ps._LogEnabled.bind(Ps, Ps.MessageLogLevel), Ps.Warn = Ps._LogEnabled.bind(Ps, Ps.WarningLogLevel), Ps.Error = Ps._LogEnabled.bind(Ps, Ps.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);