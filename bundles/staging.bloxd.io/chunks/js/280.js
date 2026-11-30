export const id = 280;
export const ids = [279, 280];
export const modules = {
  65035: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      RegisterShaderMaterial: () => oC.b,
      ShaderMaterial: () => oC.o,
      ShaderMaterialCreateFromSnippetAsync: () => oC.d,
      ShaderMaterialParse: () => oC.m,
      ShaderMaterialParseFromFileAsync: () => oC.h,
      ShaderMaterialParseFromSnippetAsync: () => oC.l
    });
    var oC = lC(43001);
    (0, oC.b)()
  },
  39847: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(39854);
    class aC {
      static GetPlanes(CC) {
        const DC = [];
        for (let lC = 0; lC < 6; lC++) DC.push(new oC.c(0, 0, 0, 0));
        return aC.GetPlanesToRef(CC, DC), DC
      }
      static GetNearPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
      }
      static GetFarPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
      }
      static GetLeftPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
      }
      static GetRightPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
      }
      static GetTopPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] - lC[1], DC.normal.y = lC[7] - lC[5], DC.normal.z = lC[11] - lC[9], DC.d = lC[15] - lC[13], DC.normalize()
      }
      static GetBottomPlaneToRef(CC, DC) {
        const lC = CC.m;
        DC.normal.x = lC[3] + lC[1], DC.normal.y = lC[7] + lC[5], DC.normal.z = lC[11] + lC[9], DC.d = lC[15] + lC[13], DC.normalize()
      }
      static GetPlanesToRef(CC, DC) {
        aC.GetNearPlaneToRef(CC, DC[0]), aC.GetFarPlaneToRef(CC, DC[1]), aC.GetLeftPlaneToRef(CC, DC[2]), aC.GetRightPlaneToRef(CC, DC[3]), aC.GetTopPlaneToRef(CC, DC[4]), aC.GetBottomPlaneToRef(CC, DC[5])
      }
      static IsPointInFrustum(CC, DC) {
        for (let lC = 0; lC < 6; lC++)
          if (DC[lC].dotCoordinate(CC) < 0) return !1;
        return !0
      }
    }
  },
  39854: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => aC
    });
    var oC = lC(39144);
    class aC {
      constructor(CC, DC, lC, aC) {
        this.normal = new oC.k(CC, DC, lC), this.d = aC
      }
      OaC() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let CC = this.normal.getHashCode();
        return CC = 397 * CC ^ this.d, CC
      }
      normalize() {
        const CC = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let DC = 0;
        return 0 !== CC && (DC = 1 / CC), this.normal.x *= DC, this.normal.y *= DC, this.normal.z *= DC, this.d *= DC, this
      }
      transform(CC) {
        const DC = aC._TmpMatrix;
        CC.invertToRef(DC);
        const lC = DC.m,
          oC = this.normal.x,
          PC = this.normal.y,
          AC = this.normal.z,
          KC = this.d,
          LC = oC * lC[0] + PC * lC[1] + AC * lC[2] + KC * lC[3],
          vC = oC * lC[4] + PC * lC[5] + AC * lC[6] + KC * lC[7],
          bC = oC * lC[8] + PC * lC[9] + AC * lC[10] + KC * lC[11],
          cC = oC * lC[12] + PC * lC[13] + AC * lC[14] + KC * lC[15];
        return new aC(LC, vC, bC, cC)
      }
      dotCoordinate(CC) {
        return this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z + this.d
      }
      copyFromPoints(CC, DC, lC) {
        const oC = DC.x - CC.x,
          aC = DC.y - CC.y,
          PC = DC.z - CC.z,
          AC = lC.x - CC.x,
          KC = lC.y - CC.y,
          LC = lC.z - CC.z,
          vC = aC * LC - PC * KC,
          bC = PC * AC - oC * LC,
          cC = oC * KC - aC * AC,
          hC = Math.sqrt(vC * vC + bC * bC + cC * cC);
        let kC;
        return kC = 0 !== hC ? 1 / hC : 0, this.normal.x = vC * kC, this.normal.y = bC * kC, this.normal.z = cC * kC, this.d = -(this.normal.x * CC.x + this.normal.y * CC.y + this.normal.z * CC.z), this
      }
      isFrontFacingTo(CC, DC) {
        return oC.k.Dot(this.normal, CC) <= DC
      }
      signedDistanceTo(CC) {
        return oC.k.Dot(CC, this.normal) + this.d
      }
      static FromArray(CC) {
        return new aC(CC[0], CC[1], CC[2], CC[3])
      }
      static FromPoints(CC, DC, lC) {
        const oC = new aC(0, 0, 0, 0);
        return oC.copyFromPoints(CC, DC, lC), oC
      }
      static FromPositionAndNormal(CC, DC) {
        const lC = new aC(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(CC, DC, lC)
      }
      static FromPositionAndNormalToRef(CC, DC, lC) {
        return lC.normal.mF(DC), lC.normal.normalize(), lC.d = -CC.dot(lC.normal), lC
      }
      static SignedDistanceToPlaneFromPositionAndNormal(CC, DC, lC) {
        const aC = -(DC.x * CC.x + DC.y * CC.y + DC.z * CC.z);
        return oC.k.Dot(lC, DC) + aC
      }
    }
    aC._TmpMatrix = oC.d.Identity()
  },
  40806: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC
    });
    var oC = lC(40814);
    const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
      ...CC
    } : null : CC.clone(DC) : null;
    class PC {
      static DeepCopy(CC, DC, lC, PC) {
        let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KC = function(CC) {
          const DC = [];
          do {
            const lC = Object.getOwnPropertyNames(CC);
            for (const CC of lC) - 1 === DC.indexOf(CC) && DC.push(CC)
          } while (CC = Object.getPrototypeOf(CC));
          return DC
        }(CC);
        for (const vC of KC) {
          if ("_" === vC[0] && (!PC || -1 === PC.indexOf(vC))) continue;
          if (vC.endsWith("Observable")) continue;
          if (lC && -1 !== lC.indexOf(vC)) continue;
          const KC = CC[vC],
            bC = typeof KC;
          if ("function" !== bC) try {
            if ("object" === bC)
              if (KC instanceof Uint8Array) DC[vC] = Uint8Array.from(KC);
              else if (KC instanceof Array) {
              if (DC[vC] = [], KC.length > 0)
                if ("object" == typeof KC[0])
                  for (let CC = 0; CC < KC.length; CC++) {
                    const lC = aC(KC[CC], DC, AC); - 1 === DC[vC].indexOf(lC) && DC[vC].push(lC)
                  } else DC[vC] = KC.slice(0)
            } else DC[vC] = aC(KC, DC, AC);
            else DC[vC] = KC
          } catch (LC) {
            oC.c.Warn(LC.message)
          }
        }
      }
    }
  },
  40003: (CC, DC, lC) => {
    function oC() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
        const DC = 16 * Math.random() | 0;
        return ("x" === CC ? DC : 3 & DC | 8).toString(16)
      }))
    }
    lC.d(DC, {
      e: () => oC
    })
  },
  40814: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      static _CheckLimit(CC, DC) {
        let lC = oC._LogLimitOutputs[CC];
        return lC ? lC.current++ : (lC = {
          limit: DC,
          current: 1
        }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
      }
      static _GenerateLimitMessage(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const lC = oC._LogLimitOutputs[CC];
        if (!lC || !oC.MessageLimitReached) return;
        const aC = this._Levels[DC];
        lC.current === lC.limit && oC[aC.name](oC.MessageLimitReached.replace(/%LIMIT%/g, "" + lC.limit).replace(/%TYPE%/g, aC.name ?? ""))
      }
      static _AddLogEntry(CC) {
        oC._LogCache = CC + oC._LogCache, oC.OnNewCacheEntry && oC.OnNewCacheEntry(CC)
      }
      static _FormatMessage(CC) {
        const DC = CC => CC < 10 ? "0" + CC : "" + CC,
          lC = new Date;
        return "[" + DC(lC.getHours()) + ":" + DC(lC.getMinutes()) + ":" + DC(lC.getSeconds()) + "]: " + CC
      }
      static _LogDisabled(CC, DC) {}
      static _LogEnabled() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          DC = arguments.length > 1 ? arguments[1] : void 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        const aC = Array.isArray(DC) ? DC[0] : DC;
        if (void 0 !== lC && !oC._CheckLimit(aC, lC)) return;
        const PC = oC._FormatMessage(aC),
          AC = this._Levels[CC],
          KC = Array.isArray(DC) ? DC.slice(1) : [];
        AC.logFunc && AC.logFunc("BJS - " + PC, ...KC);
        const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
        oC._AddLogEntry(LC), oC._GenerateLimitMessage(aC, CC)
      }
      static get LogCache() {
        return oC._LogCache
      }
      static ClearLogCache() {
        oC._LogCache = "", oC._LogLimitOutputs = {}, oC.errorsCount = 0
      }
      static set LogLevels(CC) {
        oC.Log = oC._LogDisabled, oC.Warn = oC._LogDisabled, oC.Error = oC._LogDisabled;
        const DC = [oC.MessageLogLevel, oC.WarningLogLevel, oC.ErrorLogLevel];
        for (const lC of DC)
          if ((CC & lC) === lC) {
            const CC = this._Levels[lC];
            oC[CC.name] = oC._LogEnabled.bind(oC, lC)
          }
      }
    }
    oC.NoneLogLevel = 0, oC.MessageLogLevel = 1, oC.WarningLogLevel = 2, oC.ErrorLogLevel = 4, oC.AllLogLevel = 7, oC.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", oC._LogCache = "", oC._LogLimitOutputs = {}, oC._Levels = [{}, {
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
    }], oC.errorsCount = 0, oC.Log = oC._LogEnabled.bind(oC, oC.MessageLogLevel), oC.Warn = oC._LogEnabled.bind(oC, oC.WarningLogLevel), oC.Error = oC._LogEnabled.bind(oC, oC.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);