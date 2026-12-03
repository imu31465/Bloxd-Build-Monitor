export const id = 300;
export const ids = [299, 300];
export const modules = {
  67281: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      RegisterShaderMaterial: () => tU.e,
      ShaderMaterial: () => tU.q,
      ShaderMaterialCreateFromSnippetAsync: () => tU.g,
      ShaderMaterialParse: () => tU.n,
      ShaderMaterialParseFromFileAsync: () => tU.h,
      ShaderMaterialParseFromSnippetAsync: () => tU.l
    });
    var tU = FU(44256);
    (0, tU.e)()
  },
  41077: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(41083);
    class aU {
      static GetPlanes(UU) {
        const uU = [];
        for (let FU = 0; FU < 6; FU++) uU.push(new tU.b(0, 0, 0, 0));
        return aU.GetPlanesToRef(UU, uU), uU
      }
      static GetNearPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[2], uU.normal.y = FU[7] + FU[6], uU.normal.z = FU[11] + FU[10], uU.d = FU[15] + FU[14], uU.normalize()
      }
      static GetFarPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[2], uU.normal.y = FU[7] - FU[6], uU.normal.z = FU[11] - FU[10], uU.d = FU[15] - FU[14], uU.normalize()
      }
      static GetLeftPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[0], uU.normal.y = FU[7] + FU[4], uU.normal.z = FU[11] + FU[8], uU.d = FU[15] + FU[12], uU.normalize()
      }
      static GetRightPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[0], uU.normal.y = FU[7] - FU[4], uU.normal.z = FU[11] - FU[8], uU.d = FU[15] - FU[12], uU.normalize()
      }
      static GetTopPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] - FU[1], uU.normal.y = FU[7] - FU[5], uU.normal.z = FU[11] - FU[9], uU.d = FU[15] - FU[13], uU.normalize()
      }
      static GetBottomPlaneToRef(UU, uU) {
        const FU = UU.m;
        uU.normal.x = FU[3] + FU[1], uU.normal.y = FU[7] + FU[5], uU.normal.z = FU[11] + FU[9], uU.d = FU[15] + FU[13], uU.normalize()
      }
      static GetPlanesToRef(UU, uU) {
        aU.GetNearPlaneToRef(UU, uU[0]), aU.GetFarPlaneToRef(UU, uU[1]), aU.GetLeftPlaneToRef(UU, uU[2]), aU.GetRightPlaneToRef(UU, uU[3]), aU.GetTopPlaneToRef(UU, uU[4]), aU.GetBottomPlaneToRef(UU, uU[5])
      }
      static IsPointInFrustum(UU, uU) {
        for (let FU = 0; FU < 6; FU++)
          if (uU[FU].dotCoordinate(UU) < 0) return !1;
        return !0
      }
    }
  },
  41083: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU
    });
    var tU = FU(40401);
    class aU {
      constructor(UU, uU, FU, aU) {
        this.normal = new tU.p(UU, uU, FU), this.d = aU
      }
      opU() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aU(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let UU = this.normal.getHashCode();
        return UU = 397 * UU ^ this.d, UU
      }
      normalize() {
        const UU = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let uU = 0;
        return 0 !== UU && (uU = 1 / UU), this.normal.x *= uU, this.normal.y *= uU, this.normal.z *= uU, this.d *= uU, this
      }
      transform(UU) {
        const uU = aU._TmpMatrix;
        UU.invertToRef(uU);
        const FU = uU.m,
          tU = this.normal.x,
          gU = this.normal.y,
          pU = this.normal.z,
          nU = this.d,
          NU = tU * FU[0] + gU * FU[1] + pU * FU[2] + nU * FU[3],
          dU = tU * FU[4] + gU * FU[5] + pU * FU[6] + nU * FU[7],
          AU = tU * FU[8] + gU * FU[9] + pU * FU[10] + nU * FU[11],
          oU = tU * FU[12] + gU * FU[13] + pU * FU[14] + nU * FU[15];
        return new aU(NU, dU, AU, oU)
      }
      dotCoordinate(UU) {
        return this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z + this.d
      }
      copyFromPoints(UU, uU, FU) {
        const tU = uU.x - UU.x,
          aU = uU.y - UU.y,
          gU = uU.z - UU.z,
          pU = FU.x - UU.x,
          nU = FU.y - UU.y,
          NU = FU.z - UU.z,
          dU = aU * NU - gU * nU,
          AU = gU * pU - tU * NU,
          oU = tU * nU - aU * pU,
          WU = Math.sqrt(dU * dU + AU * AU + oU * oU);
        let KU;
        return KU = 0 !== WU ? 1 / WU : 0, this.normal.x = dU * KU, this.normal.y = AU * KU, this.normal.z = oU * KU, this.d = -(this.normal.x * UU.x + this.normal.y * UU.y + this.normal.z * UU.z), this
      }
      isFrontFacingTo(UU, uU) {
        return tU.p.Dot(this.normal, UU) <= uU
      }
      signedDistanceTo(UU) {
        return tU.p.Dot(UU, this.normal) + this.d
      }
      static FromArray(UU) {
        return new aU(UU[0], UU[1], UU[2], UU[3])
      }
      static FromPoints(UU, uU, FU) {
        const tU = new aU(0, 0, 0, 0);
        return tU.copyFromPoints(UU, uU, FU), tU
      }
      static FromPositionAndNormal(UU, uU) {
        const FU = new aU(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(UU, uU, FU)
      }
      static FromPositionAndNormalToRef(UU, uU, FU) {
        return FU.normal.XM(uU), FU.normal.normalize(), FU.d = -UU.dot(FU.normal), FU
      }
      static SignedDistanceToPlaneFromPositionAndNormal(UU, uU, FU) {
        const aU = -(uU.x * UU.x + uU.y * UU.y + uU.z * UU.z);
        return tU.p.Dot(FU, uU) + aU
      }
    }
    aU._TmpMatrix = tU.e.Identity()
  },
  42042: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(42047);
    const aU = (UU, uU, FU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : FU && "object" === typeof UU ? {
      ...UU
    } : null : UU.clone(uU) : null;
    class gU {
      static DeepCopy(UU, uU, FU, gU) {
        let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nU = function(UU) {
          const uU = [];
          do {
            const FU = Object.getOwnPropertyNames(UU);
            for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
          } while (UU = Object.getPrototypeOf(UU));
          return uU
        }(UU);
        for (const dU of nU) {
          if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
          if (dU.endsWith("Observable")) continue;
          if (FU && -1 !== FU.indexOf(dU)) continue;
          const nU = UU[dU],
            AU = typeof nU;
          if ("function" !== AU) try {
            if ("object" === AU)
              if (nU instanceof Uint8Array) uU[dU] = Uint8Array.from(nU);
              else if (nU instanceof Array) {
              if (uU[dU] = [], nU.length > 0)
                if ("object" == typeof nU[0])
                  for (let UU = 0; UU < nU.length; UU++) {
                    const FU = aU(nU[UU], uU, pU); - 1 === uU[dU].indexOf(FU) && uU[dU].push(FU)
                  } else uU[dU] = nU.slice(0)
            } else uU[dU] = aU(nU, uU, pU);
            else uU[dU] = nU
          } catch (NU) {
            tU.c.Warn(NU.message)
          }
        }
      }
    }
  },
  41232: (UU, uU, FU) => {
    function tU() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (UU => {
        const uU = 16 * Math.random() | 0;
        return ("x" === UU ? uU : 3 & uU | 8).toString(16)
      }))
    }
    FU.d(uU, {
      d: () => tU
    })
  },
  42047: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      static _CheckLimit(UU, uU) {
        let FU = tU._LogLimitOutputs[UU];
        return FU ? FU.current++ : (FU = {
          limit: uU,
          current: 1
        }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
      }
      static _GenerateLimitMessage(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const FU = tU._LogLimitOutputs[UU];
        if (!FU || !tU.MessageLimitReached) return;
        const aU = this._Levels[uU];
        FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
      }
      static _AddLogEntry(UU) {
        tU._LogCache = UU + tU._LogCache, tU.OnNewCacheEntry && tU.OnNewCacheEntry(UU)
      }
      static _FormatMessage(UU) {
        const uU = UU => UU < 10 ? "0" + UU : "" + UU,
          FU = new Date;
        return "[" + uU(FU.getHours()) + ":" + uU(FU.getMinutes()) + ":" + uU(FU.getSeconds()) + "]: " + UU
      }
      static _LogDisabled(UU, uU) {}
      static _LogEnabled() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const aU = Array.isArray(uU) ? uU[0] : uU;
        if (void 0 !== FU && !tU._CheckLimit(aU, FU)) return;
        const gU = tU._FormatMessage(aU),
          pU = this._Levels[UU],
          nU = Array.isArray(uU) ? uU.slice(1) : [];
        pU.logFunc && pU.logFunc("BJS - " + gU, ...nU);
        const NU = `<div style='color:${pU.color}'>${gU}</div><br>`;
        tU._AddLogEntry(NU), tU._GenerateLimitMessage(aU, UU)
      }
      static get LogCache() {
        return tU._LogCache
      }
      static ClearLogCache() {
        tU._LogCache = "", tU._LogLimitOutputs = {}, tU.errorsCount = 0
      }
      static set LogLevels(UU) {
        tU.Log = tU._LogDisabled, tU.Warn = tU._LogDisabled, tU.Error = tU._LogDisabled;
        const uU = [tU.MessageLogLevel, tU.WarningLogLevel, tU.ErrorLogLevel];
        for (const FU of uU)
          if ((UU & FU) === FU) {
            const UU = this._Levels[FU];
            tU[UU.name] = tU._LogEnabled.bind(tU, FU)
          }
      }
    }
    tU.NoneLogLevel = 0, tU.MessageLogLevel = 1, tU.WarningLogLevel = 2, tU.ErrorLogLevel = 4, tU.AllLogLevel = 7, tU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tU._LogCache = "", tU._LogLimitOutputs = {}, tU._Levels = [{}, {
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
    }], tU.errorsCount = 0, tU.Log = tU._LogEnabled.bind(tU, tU.MessageLogLevel), tU.Warn = tU._LogEnabled.bind(tU, tU.WarningLogLevel), tU.Error = tU._LogEnabled.bind(tU, tU.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);