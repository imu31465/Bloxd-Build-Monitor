export const id = 286;
export const ids = [285, 286];
export const modules = {
  65702: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      RegisterShaderMaterial: () => HF.d,
      ShaderMaterial: () => HF.t,
      ShaderMaterialCreateFromSnippetAsync: () => HF.h,
      ShaderMaterialParse: () => HF.r,
      ShaderMaterialParseFromFileAsync: () => HF.k,
      ShaderMaterialParseFromSnippetAsync: () => HF.o
    });
    var HF = pF(43242);
    (0, HF.d)()
  },
  40065: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => oF
    });
    var HF = pF(40074);
    class oF {
      static GetPlanes(FF) {
        const jF = [];
        for (let pF = 0; pF < 6; pF++) jF.push(new HF.d(0, 0, 0, 0));
        return oF.GetPlanesToRef(FF, jF), jF
      }
      static GetNearPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[2], jF.normal.y = pF[7] + pF[6], jF.normal.z = pF[11] + pF[10], jF.d = pF[15] + pF[14], jF.normalize()
      }
      static GetFarPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[2], jF.normal.y = pF[7] - pF[6], jF.normal.z = pF[11] - pF[10], jF.d = pF[15] - pF[14], jF.normalize()
      }
      static GetLeftPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[0], jF.normal.y = pF[7] + pF[4], jF.normal.z = pF[11] + pF[8], jF.d = pF[15] + pF[12], jF.normalize()
      }
      static GetRightPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[0], jF.normal.y = pF[7] - pF[4], jF.normal.z = pF[11] - pF[8], jF.d = pF[15] - pF[12], jF.normalize()
      }
      static GetTopPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] - pF[1], jF.normal.y = pF[7] - pF[5], jF.normal.z = pF[11] - pF[9], jF.d = pF[15] - pF[13], jF.normalize()
      }
      static GetBottomPlaneToRef(FF, jF) {
        const pF = FF.m;
        jF.normal.x = pF[3] + pF[1], jF.normal.y = pF[7] + pF[5], jF.normal.z = pF[11] + pF[9], jF.d = pF[15] + pF[13], jF.normalize()
      }
      static GetPlanesToRef(FF, jF) {
        oF.GetNearPlaneToRef(FF, jF[0]), oF.GetFarPlaneToRef(FF, jF[1]), oF.GetLeftPlaneToRef(FF, jF[2]), oF.GetRightPlaneToRef(FF, jF[3]), oF.GetTopPlaneToRef(FF, jF[4]), oF.GetBottomPlaneToRef(FF, jF[5])
      }
      static IsPointInFrustum(FF, jF) {
        for (let pF = 0; pF < 6; pF++)
          if (jF[pF].dotCoordinate(FF) < 0) return !1;
        return !0
      }
    }
  },
  40074: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => oF
    });
    var HF = pF(39410);
    class oF {
      constructor(FF, jF, pF, oF) {
        this.normal = new HF.q(FF, jF, pF), this.d = oF
      }
      RvF() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new oF(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let jF = 0;
        return 0 !== FF && (jF = 1 / FF), this.normal.x *= jF, this.normal.y *= jF, this.normal.z *= jF, this.d *= jF, this
      }
      transform(FF) {
        const jF = oF._TmpMatrix;
        FF.invertToRef(jF);
        const pF = jF.m,
          HF = this.normal.x,
          vF = this.normal.y,
          WF = this.normal.z,
          tF = this.d,
          KF = HF * pF[0] + vF * pF[1] + WF * pF[2] + tF * pF[3],
          zF = HF * pF[4] + vF * pF[5] + WF * pF[6] + tF * pF[7],
          CF = HF * pF[8] + vF * pF[9] + WF * pF[10] + tF * pF[11],
          qF = HF * pF[12] + vF * pF[13] + WF * pF[14] + tF * pF[15];
        return new oF(KF, zF, CF, qF)
      }
      dotCoordinate(FF) {
        return this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z + this.d
      }
      copyFromPoints(FF, jF, pF) {
        const HF = jF.x - FF.x,
          oF = jF.y - FF.y,
          vF = jF.z - FF.z,
          WF = pF.x - FF.x,
          tF = pF.y - FF.y,
          KF = pF.z - FF.z,
          zF = oF * KF - vF * tF,
          CF = vF * WF - HF * KF,
          qF = HF * tF - oF * WF,
          gF = Math.sqrt(zF * zF + CF * CF + qF * qF);
        let iF;
        return iF = 0 !== gF ? 1 / gF : 0, this.normal.x = zF * iF, this.normal.y = CF * iF, this.normal.z = qF * iF, this.d = -(this.normal.x * FF.x + this.normal.y * FF.y + this.normal.z * FF.z), this
      }
      isFrontFacingTo(FF, jF) {
        return HF.q.Dot(this.normal, FF) <= jF
      }
      signedDistanceTo(FF) {
        return HF.q.Dot(FF, this.normal) + this.d
      }
      static FromArray(FF) {
        return new oF(FF[0], FF[1], FF[2], FF[3])
      }
      static FromPoints(FF, jF, pF) {
        const HF = new oF(0, 0, 0, 0);
        return HF.copyFromPoints(FF, jF, pF), HF
      }
      static FromPositionAndNormal(FF, jF) {
        const pF = new oF(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(FF, jF, pF)
      }
      static FromPositionAndNormalToRef(FF, jF, pF) {
        return pF.normal.wT(jF), pF.normal.normalize(), pF.d = -FF.dot(pF.normal), pF
      }
      static SignedDistanceToPlaneFromPositionAndNormal(FF, jF, pF) {
        const oF = -(jF.x * FF.x + jF.y * FF.y + jF.z * FF.z);
        return HF.q.Dot(pF, jF) + oF
      }
    }
    oF._TmpMatrix = HF.e.Identity()
  },
  41087: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(41093);
    const oF = (FF, jF, pF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : pF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(jF) : null;
    class vF {
      static DeepCopy(FF, jF, pF, vF) {
        let WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const tF = function(FF) {
          const jF = [];
          do {
            const pF = Object.getOwnPropertyNames(FF);
            for (const FF of pF) - 1 === jF.indexOf(FF) && jF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return jF
        }(FF);
        for (const zF of tF) {
          if ("_" === zF[0] && (!vF || -1 === vF.indexOf(zF))) continue;
          if (zF.endsWith("Observable")) continue;
          if (pF && -1 !== pF.indexOf(zF)) continue;
          const tF = FF[zF],
            CF = typeof tF;
          if ("function" !== CF) try {
            if ("object" === CF)
              if (tF instanceof Uint8Array) jF[zF] = Uint8Array.from(tF);
              else if (tF instanceof Array) {
              if (jF[zF] = [], tF.length > 0)
                if ("object" == typeof tF[0])
                  for (let FF = 0; FF < tF.length; FF++) {
                    const pF = oF(tF[FF], jF, WF); - 1 === jF[zF].indexOf(pF) && jF[zF].push(pF)
                  } else jF[zF] = tF.slice(0)
            } else jF[zF] = oF(tF, jF, WF);
            else jF[zF] = tF
          } catch (KF) {
            HF.e.Warn(KF.message)
          }
        }
      }
    }
  },
  40227: (FF, jF, pF) => {
    function HF() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (FF => {
        const jF = 16 * Math.random() | 0;
        return ("x" === FF ? jF : 3 & jF | 8).toString(16)
      }))
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  41093: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      static _CheckLimit(FF, jF) {
        let pF = HF._LogLimitOutputs[FF];
        return pF ? pF.current++ : (pF = {
          limit: jF,
          current: 1
        }, HF._LogLimitOutputs[FF] = pF), pF.current <= pF.limit
      }
      static _GenerateLimitMessage(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const pF = HF._LogLimitOutputs[FF];
        if (!pF || !HF.MessageLimitReached) return;
        const oF = this._Levels[jF];
        pF.current === pF.limit && HF[oF.name](HF.MessageLimitReached.replace(/%LIMIT%/g, "" + pF.limit).replace(/%TYPE%/g, oF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        HF._LogCache = FF + HF._LogCache, HF.OnNewCacheEntry && HF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const jF = FF => FF < 10 ? "0" + FF : "" + FF,
          pF = new Date;
        return "[" + jF(pF.getHours()) + ":" + jF(pF.getMinutes()) + ":" + jF(pF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, jF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const oF = Array.isArray(jF) ? jF[0] : jF;
        if (void 0 !== pF && !HF._CheckLimit(oF, pF)) return;
        const vF = HF._FormatMessage(oF),
          WF = this._Levels[FF],
          tF = Array.isArray(jF) ? jF.slice(1) : [];
        WF.logFunc && WF.logFunc("BJS - " + vF, ...tF);
        const KF = `<div style='color:${WF.color}'>${vF}</div><br>`;
        HF._AddLogEntry(KF), HF._GenerateLimitMessage(oF, FF)
      }
      static get LogCache() {
        return HF._LogCache
      }
      static ClearLogCache() {
        HF._LogCache = "", HF._LogLimitOutputs = {}, HF.errorsCount = 0
      }
      static set LogLevels(FF) {
        HF.Log = HF._LogDisabled, HF.Warn = HF._LogDisabled, HF.Error = HF._LogDisabled;
        const jF = [HF.MessageLogLevel, HF.WarningLogLevel, HF.ErrorLogLevel];
        for (const pF of jF)
          if ((FF & pF) === pF) {
            const FF = this._Levels[pF];
            HF[FF.name] = HF._LogEnabled.bind(HF, pF)
          }
      }
    }
    HF.NoneLogLevel = 0, HF.MessageLogLevel = 1, HF.WarningLogLevel = 2, HF.ErrorLogLevel = 4, HF.AllLogLevel = 7, HF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", HF._LogCache = "", HF._LogLimitOutputs = {}, HF._Levels = [{}, {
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
    }], HF.errorsCount = 0, HF.Log = HF._LogEnabled.bind(HF, HF.MessageLogLevel), HF.Warn = HF._LogEnabled.bind(HF, HF.WarningLogLevel), HF.Error = HF._LogEnabled.bind(HF, HF.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);