export const id = 274;
export const ids = [273, 274];
export const modules = {
  64780: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      RegisterShaderMaterial: () => fX.e,
      ShaderMaterial: () => fX.r,
      ShaderMaterialCreateFromSnippetAsync: () => fX.f,
      ShaderMaterialParse: () => fX.o,
      ShaderMaterialParseFromFileAsync: () => fX.g,
      ShaderMaterialParseFromSnippetAsync: () => fX.k
    });
    var fX = CX(42445);
    (0, fX.e)()
  },
  39261: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX
    });
    var fX = CX(39263);
    class aX {
      static GetPlanes(XX) {
        const RX = [];
        for (let CX = 0; CX < 6; CX++) RX.push(new fX.b(0, 0, 0, 0));
        return aX.GetPlanesToRef(XX, RX), RX
      }
      static GetNearPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[2], RX.normal.y = CX[7] + CX[6], RX.normal.z = CX[11] + CX[10], RX.d = CX[15] + CX[14], RX.normalize()
      }
      static GetFarPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[2], RX.normal.y = CX[7] - CX[6], RX.normal.z = CX[11] - CX[10], RX.d = CX[15] - CX[14], RX.normalize()
      }
      static GetLeftPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[0], RX.normal.y = CX[7] + CX[4], RX.normal.z = CX[11] + CX[8], RX.d = CX[15] + CX[12], RX.normalize()
      }
      static GetRightPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[0], RX.normal.y = CX[7] - CX[4], RX.normal.z = CX[11] - CX[8], RX.d = CX[15] - CX[12], RX.normalize()
      }
      static GetTopPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] - CX[1], RX.normal.y = CX[7] - CX[5], RX.normal.z = CX[11] - CX[9], RX.d = CX[15] - CX[13], RX.normalize()
      }
      static GetBottomPlaneToRef(XX, RX) {
        const CX = XX.m;
        RX.normal.x = CX[3] + CX[1], RX.normal.y = CX[7] + CX[5], RX.normal.z = CX[11] + CX[9], RX.d = CX[15] + CX[13], RX.normalize()
      }
      static GetPlanesToRef(XX, RX) {
        aX.GetNearPlaneToRef(XX, RX[0]), aX.GetFarPlaneToRef(XX, RX[1]), aX.GetLeftPlaneToRef(XX, RX[2]), aX.GetRightPlaneToRef(XX, RX[3]), aX.GetTopPlaneToRef(XX, RX[4]), aX.GetBottomPlaneToRef(XX, RX[5])
      }
      static IsPointInFrustum(XX, RX) {
        for (let CX = 0; CX < 6; CX++)
          if (RX[CX].dotCoordinate(XX) < 0) return !1;
        return !0
      }
    }
  },
  39263: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => aX
    });
    var fX = CX(38547);
    class aX {
      constructor(XX, RX, CX, aX) {
        this.normal = new fX.r(XX, RX, CX), this.d = aX
      }
      CaX() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aX(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let XX = this.normal.getHashCode();
        return XX = 397 * XX ^ this.d, XX
      }
      normalize() {
        const XX = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let RX = 0;
        return 0 !== XX && (RX = 1 / XX), this.normal.x *= RX, this.normal.y *= RX, this.normal.z *= RX, this.d *= RX, this
      }
      transform(XX) {
        const RX = aX._TmpMatrix;
        XX.invertToRef(RX);
        const CX = RX.m,
          fX = this.normal.x,
          nX = this.normal.y,
          AX = this.normal.z,
          oX = this.d,
          iX = fX * CX[0] + nX * CX[1] + AX * CX[2] + oX * CX[3],
          LX = fX * CX[4] + nX * CX[5] + AX * CX[6] + oX * CX[7],
          cX = fX * CX[8] + nX * CX[9] + AX * CX[10] + oX * CX[11],
          dX = fX * CX[12] + nX * CX[13] + AX * CX[14] + oX * CX[15];
        return new aX(iX, LX, cX, dX)
      }
      dotCoordinate(XX) {
        return this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z + this.d
      }
      copyFromPoints(XX, RX, CX) {
        const fX = RX.x - XX.x,
          aX = RX.y - XX.y,
          nX = RX.z - XX.z,
          AX = CX.x - XX.x,
          oX = CX.y - XX.y,
          iX = CX.z - XX.z,
          LX = aX * iX - nX * oX,
          cX = nX * AX - fX * iX,
          dX = fX * oX - aX * AX,
          hX = Math.sqrt(LX * LX + cX * cX + dX * dX);
        let PX;
        return PX = 0 !== hX ? 1 / hX : 0, this.normal.x = LX * PX, this.normal.y = cX * PX, this.normal.z = dX * PX, this.d = -(this.normal.x * XX.x + this.normal.y * XX.y + this.normal.z * XX.z), this
      }
      isFrontFacingTo(XX, RX) {
        return fX.r.Dot(this.normal, XX) <= RX
      }
      signedDistanceTo(XX) {
        return fX.r.Dot(XX, this.normal) + this.d
      }
      static FromArray(XX) {
        return new aX(XX[0], XX[1], XX[2], XX[3])
      }
      static FromPoints(XX, RX, CX) {
        const fX = new aX(0, 0, 0, 0);
        return fX.copyFromPoints(XX, RX, CX), fX
      }
      static FromPositionAndNormal(XX, RX) {
        const CX = new aX(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(XX, RX, CX)
      }
      static FromPositionAndNormalToRef(XX, RX, CX) {
        return CX.normal.YV(RX), CX.normal.normalize(), CX.d = -XX.dot(CX.normal), CX
      }
      static SignedDistanceToPlaneFromPositionAndNormal(XX, RX, CX) {
        const aX = -(RX.x * XX.x + RX.y * XX.y + RX.z * XX.z);
        return fX.r.Dot(CX, RX) + aX
      }
    }
    aX._TmpMatrix = fX.b.Identity()
  },
  40274: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(40278);
    const aX = (XX, RX, CX) => XX ? XX.getClassName && "Mesh" === XX.getClassName() ? null : !XX.getClassName || "SubMesh" !== XX.getClassName() && "PhysicsBody" !== XX.getClassName() ? XX.clone ? XX.clone() : Array.isArray(XX) ? XX.slice() : CX && "object" === typeof XX ? {
      ...XX
    } : null : XX.clone(RX) : null;
    class nX {
      static DeepCopy(XX, RX, CX, nX) {
        let AX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const oX = function(XX) {
          const RX = [];
          do {
            const CX = Object.getOwnPropertyNames(XX);
            for (const XX of CX) - 1 === RX.indexOf(XX) && RX.push(XX)
          } while (XX = Object.getPrototypeOf(XX));
          return RX
        }(XX);
        for (const LX of oX) {
          if ("_" === LX[0] && (!nX || -1 === nX.indexOf(LX))) continue;
          if (LX.endsWith("Observable")) continue;
          if (CX && -1 !== CX.indexOf(LX)) continue;
          const oX = XX[LX],
            cX = typeof oX;
          if ("function" !== cX) try {
            if ("object" === cX)
              if (oX instanceof Uint8Array) RX[LX] = Uint8Array.from(oX);
              else if (oX instanceof Array) {
              if (RX[LX] = [], oX.length > 0)
                if ("object" == typeof oX[0])
                  for (let XX = 0; XX < oX.length; XX++) {
                    const CX = aX(oX[XX], RX, AX); - 1 === RX[LX].indexOf(CX) && RX[LX].push(CX)
                  } else RX[LX] = oX.slice(0)
            } else RX[LX] = aX(oX, RX, AX);
            else RX[LX] = oX
          } catch (iX) {
            fX.e.Warn(iX.message)
          }
        }
      }
    }
  },
  39424: (XX, RX, CX) => {
    function fX() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (XX => {
        const RX = 16 * Math.random() | 0;
        return ("x" === XX ? RX : 3 & RX | 8).toString(16)
      }))
    }
    CX.d(RX, {
      e: () => fX
    })
  },
  40278: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    class fX {
      static _CheckLimit(XX, RX) {
        let CX = fX._LogLimitOutputs[XX];
        return CX ? CX.current++ : (CX = {
          limit: RX,
          current: 1
        }, fX._LogLimitOutputs[XX] = CX), CX.current <= CX.limit
      }
      static _GenerateLimitMessage(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const CX = fX._LogLimitOutputs[XX];
        if (!CX || !fX.MessageLimitReached) return;
        const aX = this._Levels[RX];
        CX.current === CX.limit && fX[aX.name](fX.MessageLimitReached.replace(/%LIMIT%/g, "" + CX.limit).replace(/%TYPE%/g, aX.name ?? ""))
      }
      static _AddLogEntry(XX) {
        fX._LogCache = XX + fX._LogCache, fX.OnNewCacheEntry && fX.OnNewCacheEntry(XX)
      }
      static _FormatMessage(XX) {
        const RX = XX => XX < 10 ? "0" + XX : "" + XX,
          CX = new Date;
        return "[" + RX(CX.getHours()) + ":" + RX(CX.getMinutes()) + ":" + RX(CX.getSeconds()) + "]: " + XX
      }
      static _LogDisabled(XX, RX) {}
      static _LogEnabled() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const aX = Array.isArray(RX) ? RX[0] : RX;
        if (void 0 !== CX && !fX._CheckLimit(aX, CX)) return;
        const nX = fX._FormatMessage(aX),
          AX = this._Levels[XX],
          oX = Array.isArray(RX) ? RX.slice(1) : [];
        AX.logFunc && AX.logFunc("BJS - " + nX, ...oX);
        const iX = `<div style='color:${AX.color}'>${nX}</div><br>`;
        fX._AddLogEntry(iX), fX._GenerateLimitMessage(aX, XX)
      }
      static get LogCache() {
        return fX._LogCache
      }
      static ClearLogCache() {
        fX._LogCache = "", fX._LogLimitOutputs = {}, fX.errorsCount = 0
      }
      static set LogLevels(XX) {
        fX.Log = fX._LogDisabled, fX.Warn = fX._LogDisabled, fX.Error = fX._LogDisabled;
        const RX = [fX.MessageLogLevel, fX.WarningLogLevel, fX.ErrorLogLevel];
        for (const CX of RX)
          if ((XX & CX) === CX) {
            const XX = this._Levels[CX];
            fX[XX.name] = fX._LogEnabled.bind(fX, CX)
          }
      }
    }
    fX.NoneLogLevel = 0, fX.MessageLogLevel = 1, fX.WarningLogLevel = 2, fX.ErrorLogLevel = 4, fX.AllLogLevel = 7, fX.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fX._LogCache = "", fX._LogLimitOutputs = {}, fX._Levels = [{}, {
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
    }], fX.errorsCount = 0, fX.Log = fX._LogEnabled.bind(fX, fX.MessageLogLevel), fX.Warn = fX._LogEnabled.bind(fX, fX.WarningLogLevel), fX.Error = fX._LogEnabled.bind(fX, fX.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);