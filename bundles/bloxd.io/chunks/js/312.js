export const id = 312;
export const ids = [311, 312];
export const modules = {
  68209: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      RegisterShaderMaterial: () => us.e,
      ShaderMaterial: () => us.p,
      ShaderMaterialCreateFromSnippetAsync: () => us.f,
      ShaderMaterialParse: () => us.o,
      ShaderMaterialParseFromFileAsync: () => us.j,
      ShaderMaterialParseFromSnippetAsync: () => us.n
    });
    var us = Gs(44976);
    (0, us.e)()
  },
  41738: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ns
    });
    var us = Gs(41747);
    class ns {
      static GetPlanes(ss) {
        const ws = [];
        for (let Gs = 0; Gs < 6; Gs++) ws.push(new us.e(0, 0, 0, 0));
        return ns.GetPlanesToRef(ss, ws), ws
      }
      static GetNearPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[2], ws.normal.y = Gs[7] + Gs[6], ws.normal.z = Gs[11] + Gs[10], ws.d = Gs[15] + Gs[14], ws.normalize()
      }
      static GetFarPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[2], ws.normal.y = Gs[7] - Gs[6], ws.normal.z = Gs[11] - Gs[10], ws.d = Gs[15] - Gs[14], ws.normalize()
      }
      static GetLeftPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[0], ws.normal.y = Gs[7] + Gs[4], ws.normal.z = Gs[11] + Gs[8], ws.d = Gs[15] + Gs[12], ws.normalize()
      }
      static GetRightPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[0], ws.normal.y = Gs[7] - Gs[4], ws.normal.z = Gs[11] - Gs[8], ws.d = Gs[15] - Gs[12], ws.normalize()
      }
      static GetTopPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] - Gs[1], ws.normal.y = Gs[7] - Gs[5], ws.normal.z = Gs[11] - Gs[9], ws.d = Gs[15] - Gs[13], ws.normalize()
      }
      static GetBottomPlaneToRef(ss, ws) {
        const Gs = ss.m;
        ws.normal.x = Gs[3] + Gs[1], ws.normal.y = Gs[7] + Gs[5], ws.normal.z = Gs[11] + Gs[9], ws.d = Gs[15] + Gs[13], ws.normalize()
      }
      static GetPlanesToRef(ss, ws) {
        ns.GetNearPlaneToRef(ss, ws[0]), ns.GetFarPlaneToRef(ss, ws[1]), ns.GetLeftPlaneToRef(ss, ws[2]), ns.GetRightPlaneToRef(ss, ws[3]), ns.GetTopPlaneToRef(ss, ws[4]), ns.GetBottomPlaneToRef(ss, ws[5])
      }
      static IsPointInFrustum(ss, ws) {
        for (let Gs = 0; Gs < 6; Gs++)
          if (ws[Gs].dotCoordinate(ss) < 0) return !1;
        return !0
      }
    }
  },
  41747: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns
    });
    var us = Gs(41092);
    class ns {
      constructor(ss, ws, Gs, ns) {
        this.normal = new us.o(ss, ws, Gs), this.d = ns
      }
      MJs() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ns(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let ws = 0;
        return 0 !== ss && (ws = 1 / ss), this.normal.x *= ws, this.normal.y *= ws, this.normal.z *= ws, this.d *= ws, this
      }
      transform(ss) {
        const ws = ns._TmpMatrix;
        ss.invertToRef(ws);
        const Gs = ws.m,
          us = this.normal.x,
          cs = this.normal.y,
          Es = this.normal.z,
          Ks = this.d,
          bs = us * Gs[0] + cs * Gs[1] + Es * Gs[2] + Ks * Gs[3],
          os = us * Gs[4] + cs * Gs[5] + Es * Gs[6] + Ks * Gs[7],
          Zs = us * Gs[8] + cs * Gs[9] + Es * Gs[10] + Ks * Gs[11],
          Us = us * Gs[12] + cs * Gs[13] + Es * Gs[14] + Ks * Gs[15];
        return new ns(bs, os, Zs, Us)
      }
      dotCoordinate(ss) {
        return this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z + this.d
      }
      copyFromPoints(ss, ws, Gs) {
        const us = ws.x - ss.x,
          ns = ws.y - ss.y,
          cs = ws.z - ss.z,
          Es = Gs.x - ss.x,
          Ks = Gs.y - ss.y,
          bs = Gs.z - ss.z,
          os = ns * bs - cs * Ks,
          Zs = cs * Es - us * bs,
          Us = us * Ks - ns * Es,
          Ps = Math.sqrt(os * os + Zs * Zs + Us * Us);
        let xs;
        return xs = 0 !== Ps ? 1 / Ps : 0, this.normal.x = os * xs, this.normal.y = Zs * xs, this.normal.z = Us * xs, this.d = -(this.normal.x * ss.x + this.normal.y * ss.y + this.normal.z * ss.z), this
      }
      isFrontFacingTo(ss, ws) {
        return us.o.Dot(this.normal, ss) <= ws
      }
      signedDistanceTo(ss) {
        return us.o.Dot(ss, this.normal) + this.d
      }
      static FromArray(ss) {
        return new ns(ss[0], ss[1], ss[2], ss[3])
      }
      static FromPoints(ss, ws, Gs) {
        const us = new ns(0, 0, 0, 0);
        return us.copyFromPoints(ss, ws, Gs), us
      }
      static FromPositionAndNormal(ss, ws) {
        const Gs = new ns(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ss, ws, Gs)
      }
      static FromPositionAndNormalToRef(ss, ws, Gs) {
        return Gs.normal.iW(ws), Gs.normal.normalize(), Gs.d = -ss.dot(Gs.normal), Gs
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ss, ws, Gs) {
        const ns = -(ws.x * ss.x + ws.y * ss.y + ws.z * ss.z);
        return us.o.Dot(Gs, ws) + ns
      }
    }
    ns._TmpMatrix = us.d.Identity()
  },
  42718: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(42727);
    const ns = (ss, ws, Gs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : Gs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ws) : null;
    class cs {
      static DeepCopy(ss, ws, Gs, cs) {
        let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ks = function(ss) {
          const ws = [];
          do {
            const Gs = Object.getOwnPropertyNames(ss);
            for (const ss of Gs) - 1 === ws.indexOf(ss) && ws.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ws
        }(ss);
        for (const os of Ks) {
          if ("_" === os[0] && (!cs || -1 === cs.indexOf(os))) continue;
          if (os.endsWith("Observable")) continue;
          if (Gs && -1 !== Gs.indexOf(os)) continue;
          const Ks = ss[os],
            Zs = typeof Ks;
          if ("function" !== Zs) try {
            if ("object" === Zs)
              if (Ks instanceof Uint8Array) ws[os] = Uint8Array.from(Ks);
              else if (Ks instanceof Array) {
              if (ws[os] = [], Ks.length > 0)
                if ("object" == typeof Ks[0])
                  for (let ss = 0; ss < Ks.length; ss++) {
                    const Gs = ns(Ks[ss], ws, Es); - 1 === ws[os].indexOf(Gs) && ws[os].push(Gs)
                  } else ws[os] = Ks.slice(0)
            } else ws[os] = ns(Ks, ws, Es);
            else ws[os] = Ks
          } catch (bs) {
            us.c.Warn(bs.message)
          }
        }
      }
    }
  },
  41901: (ss, ws, Gs) => {
    function us() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ss => {
        const ws = 16 * Math.random() | 0;
        return ("x" === ss ? ws : 3 & ws | 8).toString(16)
      }))
    }
    Gs.d(ws, {
      e: () => us
    })
  },
  42727: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    class us {
      static _CheckLimit(ss, ws) {
        let Gs = us._LogLimitOutputs[ss];
        return Gs ? Gs.current++ : (Gs = {
          limit: ws,
          current: 1
        }, us._LogLimitOutputs[ss] = Gs), Gs.current <= Gs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Gs = us._LogLimitOutputs[ss];
        if (!Gs || !us.MessageLimitReached) return;
        const ns = this._Levels[ws];
        Gs.current === Gs.limit && us[ns.name](us.MessageLimitReached.replace(/%LIMIT%/g, "" + Gs.limit).replace(/%TYPE%/g, ns.name ?? ""))
      }
      static _AddLogEntry(ss) {
        us._LogCache = ss + us._LogCache, us.OnNewCacheEntry && us.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ws = ss => ss < 10 ? "0" + ss : "" + ss,
          Gs = new Date;
        return "[" + ws(Gs.getHours()) + ":" + ws(Gs.getMinutes()) + ":" + ws(Gs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ws) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const ns = Array.isArray(ws) ? ws[0] : ws;
        if (void 0 !== Gs && !us._CheckLimit(ns, Gs)) return;
        const cs = us._FormatMessage(ns),
          Es = this._Levels[ss],
          Ks = Array.isArray(ws) ? ws.slice(1) : [];
        Es.logFunc && Es.logFunc("BJS - " + cs, ...Ks);
        const bs = `<div style='color:${Es.color}'>${cs}</div><br>`;
        us._AddLogEntry(bs), us._GenerateLimitMessage(ns, ss)
      }
      static get LogCache() {
        return us._LogCache
      }
      static ClearLogCache() {
        us._LogCache = "", us._LogLimitOutputs = {}, us.errorsCount = 0
      }
      static set LogLevels(ss) {
        us.Log = us._LogDisabled, us.Warn = us._LogDisabled, us.Error = us._LogDisabled;
        const ws = [us.MessageLogLevel, us.WarningLogLevel, us.ErrorLogLevel];
        for (const Gs of ws)
          if ((ss & Gs) === Gs) {
            const ss = this._Levels[Gs];
            us[ss.name] = us._LogEnabled.bind(us, Gs)
          }
      }
    }
    us.NoneLogLevel = 0, us.MessageLogLevel = 1, us.WarningLogLevel = 2, us.ErrorLogLevel = 4, us.AllLogLevel = 7, us.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", us._LogCache = "", us._LogLimitOutputs = {}, us._Levels = [{}, {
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
    }], us.errorsCount = 0, us.Log = us._LogEnabled.bind(us, us.MessageLogLevel), us.Warn = us._LogEnabled.bind(us, us.WarningLogLevel), us.Error = us._LogEnabled.bind(us, us.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);