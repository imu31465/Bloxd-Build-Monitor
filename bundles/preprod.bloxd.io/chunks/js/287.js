export const id = 287;
export const ids = [286, 287];
export const modules = {
  65858: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      RegisterShaderMaterial: () => tV.c,
      ShaderMaterial: () => tV.m,
      ShaderMaterialCreateFromSnippetAsync: () => tV.d,
      ShaderMaterialParse: () => tV.i,
      ShaderMaterialParseFromFileAsync: () => tV.g,
      ShaderMaterialParseFromSnippetAsync: () => tV.h
    });
    var tV = PV(43787);
    (0, tV.c)()
  },
  40643: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(40651);
    class pV {
      static GetPlanes(VV) {
        const XV = [];
        for (let PV = 0; PV < 6; PV++) XV.push(new tV.d(0, 0, 0, 0));
        return pV.GetPlanesToRef(VV, XV), XV
      }
      static GetNearPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[2], XV.normal.y = PV[7] + PV[6], XV.normal.z = PV[11] + PV[10], XV.d = PV[15] + PV[14], XV.normalize()
      }
      static GetFarPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[2], XV.normal.y = PV[7] - PV[6], XV.normal.z = PV[11] - PV[10], XV.d = PV[15] - PV[14], XV.normalize()
      }
      static GetLeftPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[0], XV.normal.y = PV[7] + PV[4], XV.normal.z = PV[11] + PV[8], XV.d = PV[15] + PV[12], XV.normalize()
      }
      static GetRightPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[0], XV.normal.y = PV[7] - PV[4], XV.normal.z = PV[11] - PV[8], XV.d = PV[15] - PV[12], XV.normalize()
      }
      static GetTopPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] - PV[1], XV.normal.y = PV[7] - PV[5], XV.normal.z = PV[11] - PV[9], XV.d = PV[15] - PV[13], XV.normalize()
      }
      static GetBottomPlaneToRef(VV, XV) {
        const PV = VV.m;
        XV.normal.x = PV[3] + PV[1], XV.normal.y = PV[7] + PV[5], XV.normal.z = PV[11] + PV[9], XV.d = PV[15] + PV[13], XV.normalize()
      }
      static GetPlanesToRef(VV, XV) {
        pV.GetNearPlaneToRef(VV, XV[0]), pV.GetFarPlaneToRef(VV, XV[1]), pV.GetLeftPlaneToRef(VV, XV[2]), pV.GetRightPlaneToRef(VV, XV[3]), pV.GetTopPlaneToRef(VV, XV[4]), pV.GetBottomPlaneToRef(VV, XV[5])
      }
      static IsPointInFrustum(VV, XV) {
        for (let PV = 0; PV < 6; PV++)
          if (XV[PV].dotCoordinate(VV) < 0) return !1;
        return !0
      }
    }
  },
  40651: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => pV
    });
    var tV = PV(39969);
    class pV {
      constructor(VV, XV, PV, pV) {
        this.normal = new tV.o(VV, XV, PV), this.d = pV
      }
      lfV() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new pV(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let VV = this.normal.getHashCode();
        return VV = 397 * VV ^ this.d, VV
      }
      normalize() {
        const VV = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let XV = 0;
        return 0 !== VV && (XV = 1 / VV), this.normal.x *= XV, this.normal.y *= XV, this.normal.z *= XV, this.d *= XV, this
      }
      transform(VV) {
        const XV = pV._TmpMatrix;
        VV.invertToRef(XV);
        const PV = XV.m,
          tV = this.normal.x,
          fV = this.normal.y,
          IV = this.normal.z,
          SV = this.d,
          gV = tV * PV[0] + fV * PV[1] + IV * PV[2] + SV * PV[3],
          jV = tV * PV[4] + fV * PV[5] + IV * PV[6] + SV * PV[7],
          ZV = tV * PV[8] + fV * PV[9] + IV * PV[10] + SV * PV[11],
          cV = tV * PV[12] + fV * PV[13] + IV * PV[14] + SV * PV[15];
        return new pV(gV, jV, ZV, cV)
      }
      dotCoordinate(VV) {
        return this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z + this.d
      }
      copyFromPoints(VV, XV, PV) {
        const tV = XV.x - VV.x,
          pV = XV.y - VV.y,
          fV = XV.z - VV.z,
          IV = PV.x - VV.x,
          SV = PV.y - VV.y,
          gV = PV.z - VV.z,
          jV = pV * gV - fV * SV,
          ZV = fV * IV - tV * gV,
          cV = tV * SV - pV * IV,
          bV = Math.sqrt(jV * jV + ZV * ZV + cV * cV);
        let kV;
        return kV = 0 !== bV ? 1 / bV : 0, this.normal.x = jV * kV, this.normal.y = ZV * kV, this.normal.z = cV * kV, this.d = -(this.normal.x * VV.x + this.normal.y * VV.y + this.normal.z * VV.z), this
      }
      isFrontFacingTo(VV, XV) {
        return tV.o.Dot(this.normal, VV) <= XV
      }
      signedDistanceTo(VV) {
        return tV.o.Dot(VV, this.normal) + this.d
      }
      static FromArray(VV) {
        return new pV(VV[0], VV[1], VV[2], VV[3])
      }
      static FromPoints(VV, XV, PV) {
        const tV = new pV(0, 0, 0, 0);
        return tV.copyFromPoints(VV, XV, PV), tV
      }
      static FromPositionAndNormal(VV, XV) {
        const PV = new pV(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(VV, XV, PV)
      }
      static FromPositionAndNormalToRef(VV, XV, PV) {
        return PV.normal.oB(XV), PV.normal.normalize(), PV.d = -VV.dot(PV.normal), PV
      }
      static SignedDistanceToPlaneFromPositionAndNormal(VV, XV, PV) {
        const pV = -(XV.x * VV.x + XV.y * VV.y + XV.z * VV.z);
        return tV.o.Dot(PV, XV) + pV
      }
    }
    pV._TmpMatrix = tV.b.Identity()
  },
  41663: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(41666);
    const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
      ...VV
    } : null : VV.clone(XV) : null;
    class fV {
      static DeepCopy(VV, XV, PV, fV) {
        let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const SV = function(VV) {
          const XV = [];
          do {
            const PV = Object.getOwnPropertyNames(VV);
            for (const VV of PV) - 1 === XV.indexOf(VV) && XV.push(VV)
          } while (VV = Object.getPrototypeOf(VV));
          return XV
        }(VV);
        for (const jV of SV) {
          if ("_" === jV[0] && (!fV || -1 === fV.indexOf(jV))) continue;
          if (jV.endsWith("Observable")) continue;
          if (PV && -1 !== PV.indexOf(jV)) continue;
          const SV = VV[jV],
            ZV = typeof SV;
          if ("function" !== ZV) try {
            if ("object" === ZV)
              if (SV instanceof Uint8Array) XV[jV] = Uint8Array.from(SV);
              else if (SV instanceof Array) {
              if (XV[jV] = [], SV.length > 0)
                if ("object" == typeof SV[0])
                  for (let VV = 0; VV < SV.length; VV++) {
                    const PV = pV(SV[VV], XV, IV); - 1 === XV[jV].indexOf(PV) && XV[jV].push(PV)
                  } else XV[jV] = SV.slice(0)
            } else XV[jV] = pV(SV, XV, IV);
            else XV[jV] = SV
          } catch (gV) {
            tV.d.Warn(gV.message)
          }
        }
      }
    }
  },
  40790: (VV, XV, PV) => {
    function tV() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (VV => {
        const XV = 16 * Math.random() | 0;
        return ("x" === VV ? XV : 3 & XV | 8).toString(16)
      }))
    }
    PV.d(XV, {
      b: () => tV
    })
  },
  41666: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      static _CheckLimit(VV, XV) {
        let PV = tV._LogLimitOutputs[VV];
        return PV ? PV.current++ : (PV = {
          limit: XV,
          current: 1
        }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
      }
      static _GenerateLimitMessage(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const PV = tV._LogLimitOutputs[VV];
        if (!PV || !tV.MessageLimitReached) return;
        const pV = this._Levels[XV];
        PV.current === PV.limit && tV[pV.name](tV.MessageLimitReached.replace(/%LIMIT%/g, "" + PV.limit).replace(/%TYPE%/g, pV.name ?? ""))
      }
      static _AddLogEntry(VV) {
        tV._LogCache = VV + tV._LogCache, tV.OnNewCacheEntry && tV.OnNewCacheEntry(VV)
      }
      static _FormatMessage(VV) {
        const XV = VV => VV < 10 ? "0" + VV : "" + VV,
          PV = new Date;
        return "[" + XV(PV.getHours()) + ":" + XV(PV.getMinutes()) + ":" + XV(PV.getSeconds()) + "]: " + VV
      }
      static _LogDisabled(VV, XV) {}
      static _LogEnabled() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const pV = Array.isArray(XV) ? XV[0] : XV;
        if (void 0 !== PV && !tV._CheckLimit(pV, PV)) return;
        const fV = tV._FormatMessage(pV),
          IV = this._Levels[VV],
          SV = Array.isArray(XV) ? XV.slice(1) : [];
        IV.logFunc && IV.logFunc("BJS - " + fV, ...SV);
        const gV = `<div style='color:${IV.color}'>${fV}</div><br>`;
        tV._AddLogEntry(gV), tV._GenerateLimitMessage(pV, VV)
      }
      static get LogCache() {
        return tV._LogCache
      }
      static ClearLogCache() {
        tV._LogCache = "", tV._LogLimitOutputs = {}, tV.errorsCount = 0
      }
      static set LogLevels(VV) {
        tV.Log = tV._LogDisabled, tV.Warn = tV._LogDisabled, tV.Error = tV._LogDisabled;
        const XV = [tV.MessageLogLevel, tV.WarningLogLevel, tV.ErrorLogLevel];
        for (const PV of XV)
          if ((VV & PV) === PV) {
            const VV = this._Levels[PV];
            tV[VV.name] = tV._LogEnabled.bind(tV, PV)
          }
      }
    }
    tV.NoneLogLevel = 0, tV.MessageLogLevel = 1, tV.WarningLogLevel = 2, tV.ErrorLogLevel = 4, tV.AllLogLevel = 7, tV.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tV._LogCache = "", tV._LogLimitOutputs = {}, tV._Levels = [{}, {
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
    }], tV.errorsCount = 0, tV.Log = tV._LogEnabled.bind(tV, tV.MessageLogLevel), tV.Warn = tV._LogEnabled.bind(tV, tV.WarningLogLevel), tV.Error = tV._LogEnabled.bind(tV, tV.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);