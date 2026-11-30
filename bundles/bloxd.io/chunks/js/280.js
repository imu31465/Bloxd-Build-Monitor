export const id = 280;
export const ids = [279, 280];
export const modules = {
  65134: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      RegisterShaderMaterial: () => Ts.d,
      ShaderMaterial: () => Ts.t,
      ShaderMaterialCreateFromSnippetAsync: () => Ts.g,
      ShaderMaterialParse: () => Ts.q,
      ShaderMaterialParseFromFileAsync: () => Ts.k,
      ShaderMaterialParseFromSnippetAsync: () => Ts.n
    });
    var Ts = fs(42853);
    (0, Ts.d)()
  },
  39764: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39771);
    class ws {
      static GetPlanes(ss) {
        const Qs = [];
        for (let fs = 0; fs < 6; fs++) Qs.push(new Ts.c(0, 0, 0, 0));
        return ws.GetPlanesToRef(ss, Qs), Qs
      }
      static GetNearPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[2], Qs.normal.y = fs[7] + fs[6], Qs.normal.z = fs[11] + fs[10], Qs.d = fs[15] + fs[14], Qs.normalize()
      }
      static GetFarPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[2], Qs.normal.y = fs[7] - fs[6], Qs.normal.z = fs[11] - fs[10], Qs.d = fs[15] - fs[14], Qs.normalize()
      }
      static GetLeftPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[0], Qs.normal.y = fs[7] + fs[4], Qs.normal.z = fs[11] + fs[8], Qs.d = fs[15] + fs[12], Qs.normalize()
      }
      static GetRightPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[0], Qs.normal.y = fs[7] - fs[4], Qs.normal.z = fs[11] - fs[8], Qs.d = fs[15] - fs[12], Qs.normalize()
      }
      static GetTopPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] - fs[1], Qs.normal.y = fs[7] - fs[5], Qs.normal.z = fs[11] - fs[9], Qs.d = fs[15] - fs[13], Qs.normalize()
      }
      static GetBottomPlaneToRef(ss, Qs) {
        const fs = ss.m;
        Qs.normal.x = fs[3] + fs[1], Qs.normal.y = fs[7] + fs[5], Qs.normal.z = fs[11] + fs[9], Qs.d = fs[15] + fs[13], Qs.normalize()
      }
      static GetPlanesToRef(ss, Qs) {
        ws.GetNearPlaneToRef(ss, Qs[0]), ws.GetFarPlaneToRef(ss, Qs[1]), ws.GetLeftPlaneToRef(ss, Qs[2]), ws.GetRightPlaneToRef(ss, Qs[3]), ws.GetTopPlaneToRef(ss, Qs[4]), ws.GetBottomPlaneToRef(ss, Qs[5])
      }
      static IsPointInFrustum(ss, Qs) {
        for (let fs = 0; fs < 6; fs++)
          if (Qs[fs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  39771: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(39049);
    class ws {
      constructor(ss, Qs, fs, ws) {
        this.normal = new Ts.m(ss, Qs, fs), this.d = ws
      }
      aDs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ws(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Qs = 0;
        return 0 !== ss && (Qs = 1 / ss), this.normal.x *= Qs, this.normal.y *= Qs, this.normal.z *= Qs, this.d *= Qs, this
      }
      transform(ss) {
        const Qs = ws._TmpMatrix;
        ss.invertToRef(Qs);
        const fs = Qs.m,
          Ts = this.normal.x,
          Ds = this.normal.y,
          Ks = this.normal.z,
          ls = this.d,
          Fs = Ts * fs[0] + Ds * fs[1] + Ks * fs[2] + ls * fs[3],
          vs = Ts * fs[4] + Ds * fs[5] + Ks * fs[6] + ls * fs[7],
          Us = Ts * fs[8] + Ds * fs[9] + Ks * fs[10] + ls * fs[11],
          Hs = Ts * fs[12] + Ds * fs[13] + Ks * fs[14] + ls * fs[15];
        return new ws(Fs, vs, Us, Hs)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, Qs, fs) {
        const Ts = Qs.x - ss.x,
          ws = Qs.y - ss.y,
          Ds = Qs.z - ss.z,
          Ks = fs.x - ss.x,
          ls = fs.y - ss.y,
          Fs = fs.z - ss.z,
          vs = ws * Fs - Ds * ls,
          Us = Ds * Ks - Ts * Fs,
          Hs = Ts * ls - ws * Ks,
          as = Math.sqrt(vs * vs + Us * Us + Hs * Hs);
        let Bs;
        return Bs = 0 !== as ? 1 / as : 0, this.normal.x = vs * Bs, this.normal.y = Us * Bs, this.normal.z = Hs * Bs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, Qs) {
        return Ts.m.Dot(this.normal, ss) <= Qs
      }
      signedDistanceTo(ss) {
        return Ts.m.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new ws(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, Qs, fs) {
        const Ts = new ws(0, 0, 0, 0);
        return Ts.copyFromPoints(ss, Qs, fs), Ts
      }
      static FromPositionAndNormal(ss, Qs) {
        const fs = new ws(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, Qs, fs)
      }
      static FromPositionAndNormalToRef(ss, Qs, fs) {
        return fs.normal.RJ(Qs), fs.normal.normalize(), fs.d = -ss.dot(fs.normal), fs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, Qs, fs) {
        const ws = -(Qs.x * ss.x + Qs.y * ss.y + Qs.z * ss.z);
        return Ts.m.Dot(fs, Qs) + ws
      }
    }
    ws._TmpMatrix = Ts.c.Identity()
  },
  40750: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(40759);
    const ws = (ss, Qs, fs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : fs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Qs) : null;
    class Ds {
      static DeepCopy(ss, Qs, fs, Ds) {
        let Ks = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ls = function(ss) {
          const Qs = [];
          do {
            const fs = Object.getOwnPropertyNames(ss);
            for (const ss of fs) - 1 === Qs.indexOf(ss) && Qs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Qs
        }(ss);
        for (const vs of ls) {
          if ("_" === vs[0] && (!Ds || -1 === Ds.indexOf(vs))) continue;
          if (vs.endsWith("Observable")) continue;
          if (fs && -1 !== fs.indexOf(vs)) continue;
          const ls = ss[vs],
            Us = typeof ls;
          if ("function" !== Us) try {
            if ("object" === Us)
              if (ls instanceof Uint8Array) Qs[vs] = Uint8Array.from(ls);
              else if (ls instanceof Array) {
              if (Qs[vs] = [], ls.length > 0)
                if ("object" == typeof ls[0])
                  for (let ss = 0; ss < ls.length; ss++) {
                    const fs = ws(ls[ss], Qs, Ks); - 1 === Qs[vs].indexOf(fs) && Qs[vs].push(fs)
                  } else Qs[vs] = ls.slice(0)
            } else Qs[vs] = ws(ls, Qs, Ks);
            else Qs[vs] = ls
          } catch (Fs) {
            Ts.e.Warn(Fs.message)
          }
        }
      }
    }
  },
  39913: (ss, Qs, fs) => {
    function Ts() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const Qs = 16 * Math.random() | 0;
        return ("x" === ss ? Qs : 3 & Qs | 8).toString(16)
      }))
    }
    fs.d(Qs, {
      e: () => Ts
    })
  },
  40759: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      static _CheckLimit(ss, Qs) {
        let fs = Ts._LogLimitOutputs[ss];
        return fs ? fs.current++ : (fs = {
          limit: Qs,
          current: 1
        }, Ts._LogLimitOutputs[ss] = fs), fs.current <= fs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const fs = Ts._LogLimitOutputs[ss];
        if (!fs || !Ts.MessageLimitReached) return;
        const ws = this._Levels[Qs];
        fs.current === fs.limit && Ts[ws.name](Ts.MessageLimitReached.replace(/%LIMIT%/g, "" + fs.limit).replace(/%TYPE%/g, ws.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ts._LogCache = ss + Ts._LogCache, Ts.OnNewCacheEntry && Ts.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Qs = ss => ss < 10 ? "0" + ss : "" + ss,
          fs = new Date;
        return "[" + Qs(fs.getHours()) + ":" + Qs(fs.getMinutes()) + ":" + Qs(fs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Qs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const ws = Array.isArray(Qs) ? Qs[0] : Qs;
        if (void 0 !== fs && !Ts._CheckLimit(ws, fs)) return;
        const Ds = Ts._FormatMessage(ws),
          Ks = this._Levels[ss],
          ls = Array.isArray(Qs) ? Qs.slice(1) : [];
        Ks.logFunc && Ks.logFunc("BJS - " + Ds, ...ls);
        const Fs = `<div style='color:${Ks.color}'>${Ds}</div><br>`;
        Ts._AddLogEntry(Fs), Ts._GenerateLimitMessage(ws, ss)
      }
      static get LogCache() {
        return Ts._LogCache
      }
      static ClearLogCache() {
        Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ts.Log = Ts._LogDisabled, Ts.Warn = Ts._LogDisabled, Ts.Error = Ts._LogDisabled;
        const Qs = [Ts.MessageLogLevel, Ts.WarningLogLevel, Ts.ErrorLogLevel];
        for (const fs of Qs)
          if ((ss & fs) === fs) {
            const ss = this._Levels[fs];
            Ts[ss.name] = Ts._LogEnabled.bind(Ts, fs)
          }
      }
    }
    Ts.NoneLogLevel = 0, Ts.MessageLogLevel = 1, Ts.WarningLogLevel = 2, Ts.ErrorLogLevel = 4, Ts.AllLogLevel = 7, Ts.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts._Levels = [{}, {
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
    }], Ts.errorsCount = 0, Ts.Log = Ts._LogEnabled.bind(Ts, Ts.MessageLogLevel), Ts.Warn = Ts._LogEnabled.bind(Ts, Ts.WarningLogLevel), Ts.Error = Ts._LogEnabled.bind(Ts, Ts.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);