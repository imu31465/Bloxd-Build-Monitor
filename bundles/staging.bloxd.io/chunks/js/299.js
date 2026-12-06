export const id = 299;
export const ids = [298, 299];
export const modules = {
  67151: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      RegisterShaderMaterial: () => ks.d,
      ShaderMaterial: () => ks.q,
      ShaderMaterialCreateFromSnippetAsync: () => ks.g,
      ShaderMaterialParse: () => ks.p,
      ShaderMaterialParseFromFileAsync: () => ks.k,
      ShaderMaterialParseFromSnippetAsync: () => ks.m
    });
    var ks = ts(44028);
    (0, ks.d)()
  },
  40833: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => os
    });
    var ks = ts(40841);
    class os {
      static GetPlanes(ss) {
        const Cs = [];
        for (let ts = 0; ts < 6; ts++) Cs.push(new ks.c(0, 0, 0, 0));
        return os.GetPlanesToRef(ss, Cs), Cs
      }
      static GetNearPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[2], Cs.normal.y = ts[7] + ts[6], Cs.normal.z = ts[11] + ts[10], Cs.d = ts[15] + ts[14], Cs.normalize()
      }
      static GetFarPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[2], Cs.normal.y = ts[7] - ts[6], Cs.normal.z = ts[11] - ts[10], Cs.d = ts[15] - ts[14], Cs.normalize()
      }
      static GetLeftPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[0], Cs.normal.y = ts[7] + ts[4], Cs.normal.z = ts[11] + ts[8], Cs.d = ts[15] + ts[12], Cs.normalize()
      }
      static GetRightPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[0], Cs.normal.y = ts[7] - ts[4], Cs.normal.z = ts[11] - ts[8], Cs.d = ts[15] - ts[12], Cs.normalize()
      }
      static GetTopPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] - ts[1], Cs.normal.y = ts[7] - ts[5], Cs.normal.z = ts[11] - ts[9], Cs.d = ts[15] - ts[13], Cs.normalize()
      }
      static GetBottomPlaneToRef(ss, Cs) {
        const ts = ss.m;
        Cs.normal.x = ts[3] + ts[1], Cs.normal.y = ts[7] + ts[5], Cs.normal.z = ts[11] + ts[9], Cs.d = ts[15] + ts[13], Cs.normalize()
      }
      static GetPlanesToRef(ss, Cs) {
        os.GetNearPlaneToRef(ss, Cs[0]), os.GetFarPlaneToRef(ss, Cs[1]), os.GetLeftPlaneToRef(ss, Cs[2]), os.GetRightPlaneToRef(ss, Cs[3]), os.GetTopPlaneToRef(ss, Cs[4]), os.GetBottomPlaneToRef(ss, Cs[5])
      }
      static IsPointInFrustum(ss, Cs) {
        for (let ts = 0; ts < 6; ts++)
          if (Cs[ts].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  40841: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(40170);
    class os {
      constructor(ss, Cs, ts, os) {
        this.normal = new ks.r(ss, Cs, ts), this.d = os
      }
      xOs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new os(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Cs = 0;
        return 0 !== ss && (Cs = 1 / ss), this.normal.x *= Cs, this.normal.y *= Cs, this.normal.z *= Cs, this.d *= Cs, this
      }
      transform(ss) {
        const Cs = os._TmpMatrix;
        ss.invertToRef(Cs);
        const ts = Cs.m,
          ks = this.normal.x,
          Es = this.normal.y,
          Ps = this.normal.z,
          Os = this.d,
          zs = ks * ts[0] + Es * ts[1] + Ps * ts[2] + Os * ts[3],
          hs = ks * ts[4] + Es * ts[5] + Ps * ts[6] + Os * ts[7],
          ps = ks * ts[8] + Es * ts[9] + Ps * ts[10] + Os * ts[11],
          xs = ks * ts[12] + Es * ts[13] + Ps * ts[14] + Os * ts[15];
        return new os(zs, hs, ps, xs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Cs, ts) {
        const ks = Cs.x - ss.x,
          os = Cs.y - ss.y,
          Es = Cs.z - ss.z,
          Ps = ts.x - ss.x,
          Os = ts.y - ss.y,
          zs = ts.z - ss.z,
          hs = os * zs - Es * Os,
          ps = Es * Ps - ks * zs,
          xs = ks * Os - os * Ps,
          Ds = Math.sqrt(hs * hs + ps * ps + xs * xs);
        let qs;
        return qs = 0 !== Ds ? 1 / Ds : 0, this.normal.x = hs * qs, this.normal.y = ps * qs, this.normal.z = xs * qs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Cs) {
        return ks.r.Dot(this.normal, ss) <= Cs
      }
      signedDistanceTo(ss) {
        return ks.r.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new os(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Cs, ts) {
        const ks = new os(0, 0, 0, 0);
        return ks.copyFromPoints(ss, Cs, ts), ks
      }
      static FromPositionAndNormal(ss, Cs) {
        const ts = new os(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Cs, ts)
      }
      static FromPositionAndNormalToRef(ss, Cs, ts) {
        return ts.normal.UW(Cs), ts.normal.normalize(), ts.d = -ss.dot(ts.normal), ts
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Cs, ts) {
        const os = -(Cs.x * ss.x + Cs.y * ss.y + Cs.z * ss.z);
        return ks.r.Dot(ts, Cs) + os
      }
    }
    os._TmpMatrix = ks.b.Identity()
  },
  41868: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(41872);
    const os = (ss, Cs, ts) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : ts && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Cs) : null;
    class Es {
      static DeepCopy(ss, Cs, ts, Es) {
        let Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Os = function(ss) {
          const Cs = [];
          do {
            const ts = Object.getOwnPropertyNames(ss);
            for (const ss of ts) - 1 === Cs.indexOf(ss) && Cs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Cs
        }(ss);
        for (const hs of Os) {
          if ("_" === hs[0] && (!Es || -1 === Es.indexOf(hs))) continue;
          if (hs.endsWith("Observable")) continue;
          if (ts && -1 !== ts.indexOf(hs)) continue;
          const Os = ss[hs],
            ps = typeof Os;
          if ("function" !== ps) try {
            if ("object" === ps)
              if (Os instanceof Uint8Array) Cs[hs] = Uint8Array.from(Os);
              else if (Os instanceof Array) {
              if (Cs[hs] = [], Os.length > 0)
                if ("object" == typeof Os[0])
                  for (let ss = 0; ss < Os.length; ss++) {
                    const ts = os(Os[ss], Cs, Ps); - 1 === Cs[hs].indexOf(ts) && Cs[hs].push(ts)
                  } else Cs[hs] = Os.slice(0)
            } else Cs[hs] = os(Os, Cs, Ps);
            else Cs[hs] = Os
          } catch (zs) {
            ks.e.Warn(zs.message)
          }
        }
      }
    }
  },
  40984: (ss, Cs, ts) => {
    function ks() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Cs = 16 * Math.random() | 0;
        return ("x" === ss ? Cs : 3 & Cs | 8).toString(16)
      }))
    }
    ts.d(Cs, {
      d: () => ks
    })
  },
  41872: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      static _CheckLimit(ss, Cs) {
        let ts = ks._LogLimitOutputs[ss];
        return ts ? ts.current++ : (ts = {
          limit: Cs,
          current: 1
        }, ks._LogLimitOutputs[ss] = ts), ts.current <= ts.limit
      }
      static _GenerateLimitMessage(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ts = ks._LogLimitOutputs[ss];
        if (!ts || !ks.MessageLimitReached) return;
        const os = this._Levels[Cs];
        ts.current === ts.limit && ks[os.name](ks.MessageLimitReached.replace(/%LIMIT%/g, "" + ts.limit).replace(/%TYPE%/g, os.name ?? ""))
      }
      static _AddLogEntry(ss) {
        ks._LogCache = ss + ks._LogCache, ks.OnNewCacheEntry && ks.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Cs = ss => ss < 10 ? "0" + ss : "" + ss,
          ts = new Date;
        return "[" + Cs(ts.getHours()) + ":" + Cs(ts.getMinutes()) + ":" + Cs(ts.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Cs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const os = Array.isArray(Cs) ? Cs[0] : Cs;
        if (void 0 !== ts && !ks._CheckLimit(os, ts)) return;
        const Es = ks._FormatMessage(os),
          Ps = this._Levels[ss],
          Os = Array.isArray(Cs) ? Cs.slice(1) : [];
        Ps.logFunc && Ps.logFunc("BJS - " + Es, ...Os);
        const zs = `<div style='color:${Ps.color}'>${Es}</div><br>`;
        ks._AddLogEntry(zs), ks._GenerateLimitMessage(os, ss)
      }
      static get LogCache() {
        return ks._LogCache
      }
      static ClearLogCache() {
        ks._LogCache = "", ks._LogLimitOutputs = {}, ks.errorsCount = 0
      }
      static set LogLevels(ss) {
        ks.Log = ks._LogDisabled, ks.Warn = ks._LogDisabled, ks.Error = ks._LogDisabled;
        const Cs = [ks.MessageLogLevel, ks.WarningLogLevel, ks.ErrorLogLevel];
        for (const ts of Cs)
          if ((ss & ts) === ts) {
            const ss = this._Levels[ts];
            ks[ss.name] = ks._LogEnabled.bind(ks, ts)
          }
      }
    }
    ks.NoneLogLevel = 0, ks.MessageLogLevel = 1, ks.WarningLogLevel = 2, ks.ErrorLogLevel = 4, ks.AllLogLevel = 7, ks.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", ks._LogCache = "", ks._LogLimitOutputs = {}, ks._Levels = [{}, {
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
    }], ks.errorsCount = 0, ks.Log = ks._LogEnabled.bind(ks, ks.MessageLogLevel), ks.Warn = ks._LogEnabled.bind(ks, ks.WarningLogLevel), ks.Error = ks._LogEnabled.bind(ks, ks.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);