export const id = 300;
export const ids = [299, 300];
export const modules = {
  67184: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      RegisterShaderMaterial: () => fs.d,
      ShaderMaterial: () => fs.q,
      ShaderMaterialCreateFromSnippetAsync: () => fs.h,
      ShaderMaterialParse: () => fs.m,
      ShaderMaterialParseFromFileAsync: () => fs.k,
      ShaderMaterialParseFromSnippetAsync: () => fs.l
    });
    var fs = xs(44219);
    (0, fs.d)()
  },
  40990: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(40997);
    class Bs {
      static GetPlanes(ss) {
        const ds = [];
        for (let xs = 0; xs < 6; xs++) ds.push(new fs.b(0, 0, 0, 0));
        return Bs.GetPlanesToRef(ss, ds), ds
      }
      static GetNearPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[2], ds.normal.y = xs[7] + xs[6], ds.normal.z = xs[11] + xs[10], ds.d = xs[15] + xs[14], ds.normalize()
      }
      static GetFarPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[2], ds.normal.y = xs[7] - xs[6], ds.normal.z = xs[11] - xs[10], ds.d = xs[15] - xs[14], ds.normalize()
      }
      static GetLeftPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[0], ds.normal.y = xs[7] + xs[4], ds.normal.z = xs[11] + xs[8], ds.d = xs[15] + xs[12], ds.normalize()
      }
      static GetRightPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[0], ds.normal.y = xs[7] - xs[4], ds.normal.z = xs[11] - xs[8], ds.d = xs[15] - xs[12], ds.normalize()
      }
      static GetTopPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] - xs[1], ds.normal.y = xs[7] - xs[5], ds.normal.z = xs[11] - xs[9], ds.d = xs[15] - xs[13], ds.normalize()
      }
      static GetBottomPlaneToRef(ss, ds) {
        const xs = ss.m;
        ds.normal.x = xs[3] + xs[1], ds.normal.y = xs[7] + xs[5], ds.normal.z = xs[11] + xs[9], ds.d = xs[15] + xs[13], ds.normalize()
      }
      static GetPlanesToRef(ss, ds) {
        Bs.GetNearPlaneToRef(ss, ds[0]), Bs.GetFarPlaneToRef(ss, ds[1]), Bs.GetLeftPlaneToRef(ss, ds[2]), Bs.GetRightPlaneToRef(ss, ds[3]), Bs.GetTopPlaneToRef(ss, ds[4]), Bs.GetBottomPlaneToRef(ss, ds[5])
      }
      static IsPointInFrustum(ss, ds) {
        for (let xs = 0; xs < 6; xs++)
          if (ds[xs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40997: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs
    });
    var fs = xs(40273);
    class Bs {
      constructor(ss, ds, xs, Bs) {
        this.normal = new fs.o(ss, ds, xs), this.d = Bs
      }
      cGs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Bs(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let ds = 0;
        return 0 !== ss && (ds = 1 / ss), this.normal.x *= ds, this.normal.y *= ds, this.normal.z *= ds, this.d *= ds, this
      }
      transform(ss) {
        const ds = Bs._TmpMatrix;
        ss.invertToRef(ds);
        const xs = ds.m,
          fs = this.normal.x,
          Gs = this.normal.y,
          Ys = this.normal.z,
          Xs = this.d,
          rs = fs * xs[0] + Gs * xs[1] + Ys * xs[2] + Xs * xs[3],
          Es = fs * xs[4] + Gs * xs[5] + Ys * xs[6] + Xs * xs[7],
          qs = fs * xs[8] + Gs * xs[9] + Ys * xs[10] + Xs * xs[11],
          Ns = fs * xs[12] + Gs * xs[13] + Ys * xs[14] + Xs * xs[15];
        return new Bs(rs, Es, qs, Ns)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, ds, xs) {
        const fs = ds.x - ss.x,
          Bs = ds.y - ss.y,
          Gs = ds.z - ss.z,
          Ys = xs.x - ss.x,
          Xs = xs.y - ss.y,
          rs = xs.z - ss.z,
          Es = Bs * rs - Gs * Xs,
          qs = Gs * Ys - fs * rs,
          Ns = fs * Xs - Bs * Ys,
          Ks = Math.sqrt(Es * Es + qs * qs + Ns * Ns);
        let ws;
        return ws = 0 !== Ks ? 1 / Ks : 0, this.normal.x = Es * ws, this.normal.y = qs * ws, this.normal.z = Ns * ws, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, ds) {
        return fs.o.Dot(this.normal, ss) <= ds
      }
      signedDistanceTo(ss) {
        return fs.o.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new Bs(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, ds, xs) {
        const fs = new Bs(0, 0, 0, 0);
        return fs.copyFromPoints(ss, ds, xs), fs
      }
      static FromPositionAndNormal(ss, ds) {
        const xs = new Bs(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, ds, xs)
      }
      static FromPositionAndNormalToRef(ss, ds, xs) {
        return xs.normal.Xk(ds), xs.normal.normalize(), xs.d = -ss.dot(xs.normal), xs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, ds, xs) {
        const Bs = -(ds.x * ss.x + ds.y * ss.y + ds.z * ss.z);
        return fs.o.Dot(xs, ds) + Bs
      }
    }
    Bs._TmpMatrix = fs.d.Identity()
  },
  42002: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(42004);
    const Bs = (ss, ds, xs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : xs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ds) : null;
    class Gs {
      static DeepCopy(ss, ds, xs, Gs) {
        let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Xs = function(ss) {
          const ds = [];
          do {
            const xs = Object.getOwnPropertyNames(ss);
            for (const ss of xs) - 1 === ds.indexOf(ss) && ds.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ds
        }(ss);
        for (const Es of Xs) {
          if ("_" === Es[0] && (!Gs || -1 === Gs.indexOf(Es))) continue;
          if (Es.endsWith("Observable")) continue;
          if (xs && -1 !== xs.indexOf(Es)) continue;
          const Xs = ss[Es],
            qs = typeof Xs;
          if ("function" !== qs) try {
            if ("object" === qs)
              if (Xs instanceof Uint8Array) ds[Es] = Uint8Array.from(Xs);
              else if (Xs instanceof Array) {
              if (ds[Es] = [], Xs.length > 0)
                if ("object" == typeof Xs[0])
                  for (let ss = 0; ss < Xs.length; ss++) {
                    const xs = Bs(Xs[ss], ds, Ys); - 1 === ds[Es].indexOf(xs) && ds[Es].push(xs)
                  } else ds[Es] = Xs.slice(0)
            } else ds[Es] = Bs(Xs, ds, Ys);
            else ds[Es] = Xs
          } catch (rs) {
            fs.d.Warn(rs.message)
          }
        }
      }
    }
  },
  41150: (ss, ds, xs) => {
    function fs() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ds = 16 * Math.random() | 0;
        return ("x" === ss ? ds : 3 & ds | 8).toString(16)
      }))
    }
    xs.d(ds, {
      d: () => fs
    })
  },
  42004: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static _CheckLimit(ss, ds) {
        let xs = fs._LogLimitOutputs[ss];
        return xs ? xs.current++ : (xs = {
          limit: ds,
          current: 1
        }, fs._LogLimitOutputs[ss] = xs), xs.current <= xs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const xs = fs._LogLimitOutputs[ss];
        if (!xs || !fs.MessageLimitReached) return;
        const Bs = this._Levels[ds];
        xs.current === xs.limit && fs[Bs.name](fs.MessageLimitReached.replace(/%LIMIT%/g, "" + xs.limit).replace(/%TYPE%/g, Bs.name ?? ""))
      }
      static _AddLogEntry(ss) {
        fs._LogCache = ss + fs._LogCache, fs.OnNewCacheEntry && fs.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ds = ss => ss < 10 ? "0" + ss : "" + ss,
          xs = new Date;
        return "[" + ds(xs.getHours()) + ":" + ds(xs.getMinutes()) + ":" + ds(xs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ds) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const Bs = Array.isArray(ds) ? ds[0] : ds;
        if (void 0 !== xs && !fs._CheckLimit(Bs, xs)) return;
        const Gs = fs._FormatMessage(Bs),
          Ys = this._Levels[ss],
          Xs = Array.isArray(ds) ? ds.slice(1) : [];
        Ys.logFunc && Ys.logFunc("BJS - " + Gs, ...Xs);
        const rs = `<div style='color:${Ys.color}'>${Gs}</div><br>`;
        fs._AddLogEntry(rs), fs._GenerateLimitMessage(Bs, ss)
      }
      static get LogCache() {
        return fs._LogCache
      }
      static ClearLogCache() {
        fs._LogCache = "", fs._LogLimitOutputs = {}, fs.errorsCount = 0
      }
      static set LogLevels(ss) {
        fs.Log = fs._LogDisabled, fs.Warn = fs._LogDisabled, fs.Error = fs._LogDisabled;
        const ds = [fs.MessageLogLevel, fs.WarningLogLevel, fs.ErrorLogLevel];
        for (const xs of ds)
          if ((ss & xs) === xs) {
            const ss = this._Levels[xs];
            fs[ss.name] = fs._LogEnabled.bind(fs, xs)
          }
      }
    }
    fs.NoneLogLevel = 0, fs.MessageLogLevel = 1, fs.WarningLogLevel = 2, fs.ErrorLogLevel = 4, fs.AllLogLevel = 7, fs.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fs._LogCache = "", fs._LogLimitOutputs = {}, fs._Levels = [{}, {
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
    }], fs.errorsCount = 0, fs.Log = fs._LogEnabled.bind(fs, fs.MessageLogLevel), fs.Warn = fs._LogEnabled.bind(fs, fs.WarningLogLevel), fs.Error = fs._LogEnabled.bind(fs, fs.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);