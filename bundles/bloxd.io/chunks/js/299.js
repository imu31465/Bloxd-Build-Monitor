export const id = 299;
export const ids = [298, 299];
export const modules = {
  67028: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      RegisterShaderMaterial: () => KF.b,
      ShaderMaterial: () => KF.o,
      ShaderMaterialCreateFromSnippetAsync: () => KF.e,
      ShaderMaterialParse: () => KF.l,
      ShaderMaterialParseFromFileAsync: () => KF.g,
      ShaderMaterialParseFromSnippetAsync: () => KF.i
    });
    var KF = IF(43926);
    (0, KF.b)()
  },
  40754: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40762);
    class sF {
      static GetPlanes(FF) {
        const cF = [];
        for (let IF = 0; IF < 6; IF++) cF.push(new KF.d(0, 0, 0, 0));
        return sF.GetPlanesToRef(FF, cF), cF
      }
      static GetNearPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[2], cF.normal.y = IF[7] + IF[6], cF.normal.z = IF[11] + IF[10], cF.d = IF[15] + IF[14], cF.normalize()
      }
      static GetFarPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[2], cF.normal.y = IF[7] - IF[6], cF.normal.z = IF[11] - IF[10], cF.d = IF[15] - IF[14], cF.normalize()
      }
      static GetLeftPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[0], cF.normal.y = IF[7] + IF[4], cF.normal.z = IF[11] + IF[8], cF.d = IF[15] + IF[12], cF.normalize()
      }
      static GetRightPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[0], cF.normal.y = IF[7] - IF[4], cF.normal.z = IF[11] - IF[8], cF.d = IF[15] - IF[12], cF.normalize()
      }
      static GetTopPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] - IF[1], cF.normal.y = IF[7] - IF[5], cF.normal.z = IF[11] - IF[9], cF.d = IF[15] - IF[13], cF.normalize()
      }
      static GetBottomPlaneToRef(FF, cF) {
        const IF = FF.m;
        cF.normal.x = IF[3] + IF[1], cF.normal.y = IF[7] + IF[5], cF.normal.z = IF[11] + IF[9], cF.d = IF[15] + IF[13], cF.normalize()
      }
      static GetPlanesToRef(FF, cF) {
        sF.GetNearPlaneToRef(FF, cF[0]), sF.GetFarPlaneToRef(FF, cF[1]), sF.GetLeftPlaneToRef(FF, cF[2]), sF.GetRightPlaneToRef(FF, cF[3]), sF.GetTopPlaneToRef(FF, cF[4]), sF.GetBottomPlaneToRef(FF, cF[5])
      }
      static IsPointInFrustum(FF, cF) {
        for (let IF = 0; IF < 6; IF++)
          if (cF[IF].dotCoordinate(FF) < 0) return !1;
        return !0
      }
    }
  },
  40762: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(40071);
    class sF {
      constructor(FF, cF, IF, sF) {
        this.normal = new KF.o(FF, cF, IF), this.d = sF
      }
      fuF() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sF(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let FF = this.normal.getHashCode();
        return FF = 397 * FF ^ this.d, FF
      }
      normalize() {
        const FF = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let cF = 0;
        return 0 !== FF && (cF = 1 / FF), this.normal.x *= cF, this.normal.y *= cF, this.normal.z *= cF, this.d *= cF, this
      }
      transform(FF) {
        const cF = sF._TmpMatrix;
        FF.invertToRef(cF);
        const IF = cF.m,
          KF = this.normal.x,
          AF = this.normal.y,
          uF = this.normal.z,
          iF = this.d,
          bF = KF * IF[0] + AF * IF[1] + uF * IF[2] + iF * IF[3],
          oF = KF * IF[4] + AF * IF[5] + uF * IF[6] + iF * IF[7],
          rF = KF * IF[8] + AF * IF[9] + uF * IF[10] + iF * IF[11],
          GF = KF * IF[12] + AF * IF[13] + uF * IF[14] + iF * IF[15];
        return new sF(bF, oF, rF, GF)
      }
      dotCoordinate(FF) {
        return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
      }
      copyFromPoints(FF, cF, IF) {
        const KF = cF.x - FF.x,
          sF = cF.y - FF.y,
          AF = cF.z - FF.z,
          uF = IF.x - FF.x,
          iF = IF.y - FF.y,
          bF = IF.z - FF.z,
          oF = sF * bF - AF * iF,
          rF = AF * uF - KF * bF,
          GF = KF * iF - sF * uF,
          kF = Math.sqrt(oF * oF + rF * rF + GF * GF);
        let QF;
        return QF = 0 !== kF ? 1 / kF : 0, this.normal.x = oF * QF, this.normal.y = rF * QF, this.normal.z = GF * QF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
      }
      isFrontFacingTo(FF, cF) {
        return KF.o.Dot(this.normal, FF) <= cF
      }
      signedDistanceTo(FF) {
        return KF.o.Dot(FF, this.normal) + this.d
      }
      static FromArray(FF) {
        return new sF(FF[0], FF[1], FF[2], FF[3])
      }
      static FromPoints(FF, cF, IF) {
        const KF = new sF(0, 0, 0, 0);
        return KF.copyFromPoints(FF, cF, IF), KF
      }
      static FromPositionAndNormal(FF, cF) {
        const IF = new sF(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(FF, cF, IF)
      }
      static FromPositionAndNormalToRef(FF, cF, IF) {
        return IF.normal.vy(cF), IF.normal.normalize(), IF.d = -FF.dot(IF.normal), IF
      }
      static SignedDistanceToPlaneFromPositionAndNormal(FF, cF, IF) {
        const sF = -(cF.x * FF.x + cF.y * FF.y + cF.z * FF.z);
        return KF.o.Dot(IF, cF) + sF
      }
    }
    sF._TmpMatrix = KF.e.Identity()
  },
  41713: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(41720);
    const sF = (FF, cF, IF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : IF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(cF) : null;
    class AF {
      static DeepCopy(FF, cF, IF, AF) {
        let uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const iF = function(FF) {
          const cF = [];
          do {
            const IF = Object.getOwnPropertyNames(FF);
            for (const FF of IF) - 1 === cF.indexOf(FF) && cF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return cF
        }(FF);
        for (const oF of iF) {
          if ("_" === oF[0] && (!AF || -1 === AF.indexOf(oF))) continue;
          if (oF.endsWith("Observable")) continue;
          if (IF && -1 !== IF.indexOf(oF)) continue;
          const iF = FF[oF],
            rF = typeof iF;
          if ("function" !== rF) try {
            if ("object" === rF)
              if (iF instanceof Uint8Array) cF[oF] = Uint8Array.from(iF);
              else if (iF instanceof Array) {
              if (cF[oF] = [], iF.length > 0)
                if ("object" == typeof iF[0])
                  for (let FF = 0; FF < iF.length; FF++) {
                    const IF = sF(iF[FF], cF, uF); - 1 === cF[oF].indexOf(IF) && cF[oF].push(IF)
                  } else cF[oF] = iF.slice(0)
            } else cF[oF] = sF(iF, cF, uF);
            else cF[oF] = iF
          } catch (bF) {
            KF.e.Warn(bF.message)
          }
        }
      }
    }
  },
  40896: (FF, cF, IF) => {
    function KF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const cF = 16 * Math.random() | 0;
        return ("x" === FF ? cF : 3 & cF | 8).toString(16)
      }))
    }
    IF.d(cF, {
      c: () => KF
    })
  },
  41720: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    class KF {
      static _CheckLimit(FF, cF) {
        let IF = KF._LogLimitOutputs[FF];
        return IF ? IF.current++ : (IF = {
          limit: cF,
          current: 1
        }, KF._LogLimitOutputs[FF] = IF), IF.current <= IF.limit
      }
      static _GenerateLimitMessage(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const IF = KF._LogLimitOutputs[FF];
        if (!IF || !KF.MessageLimitReached) return;
        const sF = this._Levels[cF];
        IF.current === IF.limit && KF[sF.name](KF.MessageLimitReached.replace(/%LIMIT%/g, "" + IF.limit).replace(/%TYPE%/g, sF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        KF._LogCache = FF + KF._LogCache, KF.OnNewCacheEntry && KF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const cF = FF => FF < 10 ? "0" + FF : "" + FF,
          IF = new Date;
        return "[" + cF(IF.getHours()) + ":" + cF(IF.getMinutes()) + ":" + cF(IF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, cF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const sF = Array.isArray(cF) ? cF[0] : cF;
        if (void 0 !== IF && !KF._CheckLimit(sF, IF)) return;
        const AF = KF._FormatMessage(sF),
          uF = this._Levels[FF],
          iF = Array.isArray(cF) ? cF.slice(1) : [];
        uF.logFunc && uF.logFunc("BJS - " + AF, ...iF);
        const bF = `<div style='color:${uF.color}'>${AF}</div><br>`;
        KF._AddLogEntry(bF), KF._GenerateLimitMessage(sF, FF)
      }
      static get LogCache() {
        return KF._LogCache
      }
      static ClearLogCache() {
        KF._LogCache = "", KF._LogLimitOutputs = {}, KF.errorsCount = 0
      }
      static set LogLevels(FF) {
        KF.Log = KF._LogDisabled, KF.Warn = KF._LogDisabled, KF.Error = KF._LogDisabled;
        const cF = [KF.MessageLogLevel, KF.WarningLogLevel, KF.ErrorLogLevel];
        for (const IF of cF)
          if ((FF & IF) === IF) {
            const FF = this._Levels[IF];
            KF[FF.name] = KF._LogEnabled.bind(KF, IF)
          }
      }
    }
    KF.NoneLogLevel = 0, KF.MessageLogLevel = 1, KF.WarningLogLevel = 2, KF.ErrorLogLevel = 4, KF.AllLogLevel = 7, KF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", KF._LogCache = "", KF._LogLimitOutputs = {}, KF._Levels = [{}, {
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
    }], KF.errorsCount = 0, KF.Log = KF._LogEnabled.bind(KF, KF.MessageLogLevel), KF.Warn = KF._LogEnabled.bind(KF, KF.WarningLogLevel), KF.Error = KF._LogEnabled.bind(KF, KF.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);