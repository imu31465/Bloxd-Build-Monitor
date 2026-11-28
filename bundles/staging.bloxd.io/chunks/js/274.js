export const id = 274;
export const ids = [273, 274];
export const modules = {
  64883: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      RegisterShaderMaterial: () => eJ.e,
      ShaderMaterial: () => eJ.r,
      ShaderMaterialCreateFromSnippetAsync: () => eJ.g,
      ShaderMaterialParse: () => eJ.p,
      ShaderMaterialParseFromFileAsync: () => eJ.k,
      ShaderMaterialParseFromSnippetAsync: () => eJ.l
    });
    var eJ = cJ(42440);
    (0, eJ.e)()
  },
  39259: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(39268);
    class sJ {
      static GetPlanes(JJ) {
        const ZJ = [];
        for (let cJ = 0; cJ < 6; cJ++) ZJ.push(new eJ.c(0, 0, 0, 0));
        return sJ.GetPlanesToRef(JJ, ZJ), ZJ
      }
      static GetNearPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[2], ZJ.normal.y = cJ[7] + cJ[6], ZJ.normal.z = cJ[11] + cJ[10], ZJ.d = cJ[15] + cJ[14], ZJ.normalize()
      }
      static GetFarPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[2], ZJ.normal.y = cJ[7] - cJ[6], ZJ.normal.z = cJ[11] - cJ[10], ZJ.d = cJ[15] - cJ[14], ZJ.normalize()
      }
      static GetLeftPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[0], ZJ.normal.y = cJ[7] + cJ[4], ZJ.normal.z = cJ[11] + cJ[8], ZJ.d = cJ[15] + cJ[12], ZJ.normalize()
      }
      static GetRightPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[0], ZJ.normal.y = cJ[7] - cJ[4], ZJ.normal.z = cJ[11] - cJ[8], ZJ.d = cJ[15] - cJ[12], ZJ.normalize()
      }
      static GetTopPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] - cJ[1], ZJ.normal.y = cJ[7] - cJ[5], ZJ.normal.z = cJ[11] - cJ[9], ZJ.d = cJ[15] - cJ[13], ZJ.normalize()
      }
      static GetBottomPlaneToRef(JJ, ZJ) {
        const cJ = JJ.m;
        ZJ.normal.x = cJ[3] + cJ[1], ZJ.normal.y = cJ[7] + cJ[5], ZJ.normal.z = cJ[11] + cJ[9], ZJ.d = cJ[15] + cJ[13], ZJ.normalize()
      }
      static GetPlanesToRef(JJ, ZJ) {
        sJ.GetNearPlaneToRef(JJ, ZJ[0]), sJ.GetFarPlaneToRef(JJ, ZJ[1]), sJ.GetLeftPlaneToRef(JJ, ZJ[2]), sJ.GetRightPlaneToRef(JJ, ZJ[3]), sJ.GetTopPlaneToRef(JJ, ZJ[4]), sJ.GetBottomPlaneToRef(JJ, ZJ[5])
      }
      static IsPointInFrustum(JJ, ZJ) {
        for (let cJ = 0; cJ < 6; cJ++)
          if (ZJ[cJ].dotCoordinate(JJ) < 0) return !1;
        return !0
      }
    }
  },
  39268: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => sJ
    });
    var eJ = cJ(38579);
    class sJ {
      constructor(JJ, ZJ, cJ, sJ) {
        this.normal = new eJ.o(JJ, ZJ, cJ), this.d = sJ
      }
      gsJ() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sJ(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let JJ = this.normal.getHashCode();
        return JJ = 397 * JJ ^ this.d, JJ
      }
      normalize() {
        const JJ = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let ZJ = 0;
        return 0 !== JJ && (ZJ = 1 / JJ), this.normal.x *= ZJ, this.normal.y *= ZJ, this.normal.z *= ZJ, this.d *= ZJ, this
      }
      transform(JJ) {
        const ZJ = sJ._TmpMatrix;
        JJ.invertToRef(ZJ);
        const cJ = ZJ.m,
          eJ = this.normal.x,
          nJ = this.normal.y,
          WJ = this.normal.z,
          PJ = this.d,
          xJ = eJ * cJ[0] + nJ * cJ[1] + WJ * cJ[2] + PJ * cJ[3],
          FJ = eJ * cJ[4] + nJ * cJ[5] + WJ * cJ[6] + PJ * cJ[7],
          iJ = eJ * cJ[8] + nJ * cJ[9] + WJ * cJ[10] + PJ * cJ[11],
          hJ = eJ * cJ[12] + nJ * cJ[13] + WJ * cJ[14] + PJ * cJ[15];
        return new sJ(xJ, FJ, iJ, hJ)
      }
      dotCoordinate(JJ) {
        return this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z + this.d
      }
      copyFromPoints(JJ, ZJ, cJ) {
        const eJ = ZJ.x - JJ.x,
          sJ = ZJ.y - JJ.y,
          nJ = ZJ.z - JJ.z,
          WJ = cJ.x - JJ.x,
          PJ = cJ.y - JJ.y,
          xJ = cJ.z - JJ.z,
          FJ = sJ * xJ - nJ * PJ,
          iJ = nJ * WJ - eJ * xJ,
          hJ = eJ * PJ - sJ * WJ,
          SJ = Math.sqrt(FJ * FJ + iJ * iJ + hJ * hJ);
        let RJ;
        return RJ = 0 !== SJ ? 1 / SJ : 0, this.normal.x = FJ * RJ, this.normal.y = iJ * RJ, this.normal.z = hJ * RJ, this.d = -(this.normal.x * JJ.x + this.normal.y * JJ.y + this.normal.z * JJ.z), this
      }
      isFrontFacingTo(JJ, ZJ) {
        return eJ.o.Dot(this.normal, JJ) <= ZJ
      }
      signedDistanceTo(JJ) {
        return eJ.o.Dot(JJ, this.normal) + this.d
      }
      static FromArray(JJ) {
        return new sJ(JJ[0], JJ[1], JJ[2], JJ[3])
      }
      static FromPoints(JJ, ZJ, cJ) {
        const eJ = new sJ(0, 0, 0, 0);
        return eJ.copyFromPoints(JJ, ZJ, cJ), eJ
      }
      static FromPositionAndNormal(JJ, ZJ) {
        const cJ = new sJ(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(JJ, ZJ, cJ)
      }
      static FromPositionAndNormalToRef(JJ, ZJ, cJ) {
        return cJ.normal.yV(ZJ), cJ.normal.normalize(), cJ.d = -JJ.dot(cJ.normal), cJ
      }
      static SignedDistanceToPlaneFromPositionAndNormal(JJ, ZJ, cJ) {
        const sJ = -(ZJ.x * JJ.x + ZJ.y * JJ.y + ZJ.z * JJ.z);
        return eJ.o.Dot(cJ, ZJ) + sJ
      }
    }
    sJ._TmpMatrix = eJ.e.Identity()
  },
  40249: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(40256);
    const sJ = (JJ, ZJ, cJ) => JJ ? JJ.getClassName && "Mesh" === JJ.getClassName() ? null : !JJ.getClassName || "SubMesh" !== JJ.getClassName() && "PhysicsBody" !== JJ.getClassName() ? JJ.clone ? JJ.clone() : Array.isArray(JJ) ? JJ.slice() : cJ && "object" === typeof JJ ? {
      ...JJ
    } : null : JJ.clone(ZJ) : null;
    class nJ {
      static DeepCopy(JJ, ZJ, cJ, nJ) {
        let WJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const PJ = function(JJ) {
          const ZJ = [];
          do {
            const cJ = Object.getOwnPropertyNames(JJ);
            for (const JJ of cJ) - 1 === ZJ.indexOf(JJ) && ZJ.push(JJ)
          } while (JJ = Object.getPrototypeOf(JJ));
          return ZJ
        }(JJ);
        for (const FJ of PJ) {
          if ("_" === FJ[0] && (!nJ || -1 === nJ.indexOf(FJ))) continue;
          if (FJ.endsWith("Observable")) continue;
          if (cJ && -1 !== cJ.indexOf(FJ)) continue;
          const PJ = JJ[FJ],
            iJ = typeof PJ;
          if ("function" !== iJ) try {
            if ("object" === iJ)
              if (PJ instanceof Uint8Array) ZJ[FJ] = Uint8Array.from(PJ);
              else if (PJ instanceof Array) {
              if (ZJ[FJ] = [], PJ.length > 0)
                if ("object" == typeof PJ[0])
                  for (let JJ = 0; JJ < PJ.length; JJ++) {
                    const cJ = sJ(PJ[JJ], ZJ, WJ); - 1 === ZJ[FJ].indexOf(cJ) && ZJ[FJ].push(cJ)
                  } else ZJ[FJ] = PJ.slice(0)
            } else ZJ[FJ] = sJ(PJ, ZJ, WJ);
            else ZJ[FJ] = PJ
          } catch (xJ) {
            eJ.b.Warn(xJ.message)
          }
        }
      }
    }
  },
  39407: (JJ, ZJ, cJ) => {
    function eJ() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (JJ => {
        const ZJ = 16 * Math.random() | 0;
        return ("x" === JJ ? ZJ : 3 & ZJ | 8).toString(16)
      }))
    }
    cJ.d(ZJ, {
      c: () => eJ
    })
  },
  40256: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      static _CheckLimit(JJ, ZJ) {
        let cJ = eJ._LogLimitOutputs[JJ];
        return cJ ? cJ.current++ : (cJ = {
          limit: ZJ,
          current: 1
        }, eJ._LogLimitOutputs[JJ] = cJ), cJ.current <= cJ.limit
      }
      static _GenerateLimitMessage(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const cJ = eJ._LogLimitOutputs[JJ];
        if (!cJ || !eJ.MessageLimitReached) return;
        const sJ = this._Levels[ZJ];
        cJ.current === cJ.limit && eJ[sJ.name](eJ.MessageLimitReached.replace(/%LIMIT%/g, "" + cJ.limit).replace(/%TYPE%/g, sJ.name ?? ""))
      }
      static _AddLogEntry(JJ) {
        eJ._LogCache = JJ + eJ._LogCache, eJ.OnNewCacheEntry && eJ.OnNewCacheEntry(JJ)
      }
      static _FormatMessage(JJ) {
        const ZJ = JJ => JJ < 10 ? "0" + JJ : "" + JJ,
          cJ = new Date;
        return "[" + ZJ(cJ.getHours()) + ":" + ZJ(cJ.getMinutes()) + ":" + ZJ(cJ.getSeconds()) + "]: " + JJ
      }
      static _LogDisabled(JJ, ZJ) {}
      static _LogEnabled() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const sJ = Array.isArray(ZJ) ? ZJ[0] : ZJ;
        if (void 0 !== cJ && !eJ._CheckLimit(sJ, cJ)) return;
        const nJ = eJ._FormatMessage(sJ),
          WJ = this._Levels[JJ],
          PJ = Array.isArray(ZJ) ? ZJ.slice(1) : [];
        WJ.logFunc && WJ.logFunc("BJS - " + nJ, ...PJ);
        const xJ = `<div style='color:${WJ.color}'>${nJ}</div><br>`;
        eJ._AddLogEntry(xJ), eJ._GenerateLimitMessage(sJ, JJ)
      }
      static get LogCache() {
        return eJ._LogCache
      }
      static ClearLogCache() {
        eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ.errorsCount = 0
      }
      static set LogLevels(JJ) {
        eJ.Log = eJ._LogDisabled, eJ.Warn = eJ._LogDisabled, eJ.Error = eJ._LogDisabled;
        const ZJ = [eJ.MessageLogLevel, eJ.WarningLogLevel, eJ.ErrorLogLevel];
        for (const cJ of ZJ)
          if ((JJ & cJ) === cJ) {
            const JJ = this._Levels[cJ];
            eJ[JJ.name] = eJ._LogEnabled.bind(eJ, cJ)
          }
      }
    }
    eJ.NoneLogLevel = 0, eJ.MessageLogLevel = 1, eJ.WarningLogLevel = 2, eJ.ErrorLogLevel = 4, eJ.AllLogLevel = 7, eJ.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ._Levels = [{}, {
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
    }], eJ.errorsCount = 0, eJ.Log = eJ._LogEnabled.bind(eJ, eJ.MessageLogLevel), eJ.Warn = eJ._LogEnabled.bind(eJ, eJ.WarningLogLevel), eJ.Error = eJ._LogEnabled.bind(eJ, eJ.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);