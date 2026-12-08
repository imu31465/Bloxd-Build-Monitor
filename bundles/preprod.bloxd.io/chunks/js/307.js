export const id = 307;
export const ids = [306, 307];
export const modules = {
  68234: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      RegisterShaderMaterial: () => AP.c,
      ShaderMaterial: () => AP.s,
      ShaderMaterialCreateFromSnippetAsync: () => AP.f,
      ShaderMaterialParse: () => AP.q,
      ShaderMaterialParseFromFileAsync: () => AP.i,
      ShaderMaterialParseFromSnippetAsync: () => AP.m
    });
    var AP = RP(45017);
    (0, AP.c)()
  },
  41681: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(41688);
    class fP {
      static GetPlanes(PP) {
        const JP = [];
        for (let RP = 0; RP < 6; RP++) JP.push(new AP.b(0, 0, 0, 0));
        return fP.GetPlanesToRef(PP, JP), JP
      }
      static GetNearPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[2], JP.normal.y = RP[7] + RP[6], JP.normal.z = RP[11] + RP[10], JP.d = RP[15] + RP[14], JP.normalize()
      }
      static GetFarPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[2], JP.normal.y = RP[7] - RP[6], JP.normal.z = RP[11] - RP[10], JP.d = RP[15] - RP[14], JP.normalize()
      }
      static GetLeftPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[0], JP.normal.y = RP[7] + RP[4], JP.normal.z = RP[11] + RP[8], JP.d = RP[15] + RP[12], JP.normalize()
      }
      static GetRightPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[0], JP.normal.y = RP[7] - RP[4], JP.normal.z = RP[11] - RP[8], JP.d = RP[15] - RP[12], JP.normalize()
      }
      static GetTopPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] - RP[1], JP.normal.y = RP[7] - RP[5], JP.normal.z = RP[11] - RP[9], JP.d = RP[15] - RP[13], JP.normalize()
      }
      static GetBottomPlaneToRef(PP, JP) {
        const RP = PP.m;
        JP.normal.x = RP[3] + RP[1], JP.normal.y = RP[7] + RP[5], JP.normal.z = RP[11] + RP[9], JP.d = RP[15] + RP[13], JP.normalize()
      }
      static GetPlanesToRef(PP, JP) {
        fP.GetNearPlaneToRef(PP, JP[0]), fP.GetFarPlaneToRef(PP, JP[1]), fP.GetLeftPlaneToRef(PP, JP[2]), fP.GetRightPlaneToRef(PP, JP[3]), fP.GetTopPlaneToRef(PP, JP[4]), fP.GetBottomPlaneToRef(PP, JP[5])
      }
      static IsPointInFrustum(PP, JP) {
        for (let RP = 0; RP < 6; RP++)
          if (JP[RP].dotCoordinate(PP) < 0) return !1;
        return !0
      }
    }
  },
  41688: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(40968);
    class fP {
      constructor(PP, JP, RP, fP) {
        this.normal = new AP.s(PP, JP, RP), this.d = fP
      }
      sGP() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new fP(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let PP = this.normal.getHashCode();
        return PP = 397 * PP ^ this.d, PP
      }
      normalize() {
        const PP = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let JP = 0;
        return 0 !== PP && (JP = 1 / PP), this.normal.x *= JP, this.normal.y *= JP, this.normal.z *= JP, this.d *= JP, this
      }
      transform(PP) {
        const JP = fP._TmpMatrix;
        PP.invertToRef(JP);
        const RP = JP.m,
          AP = this.normal.x,
          sP = this.normal.y,
          SP = this.normal.z,
          GP = this.d,
          lP = AP * RP[0] + sP * RP[1] + SP * RP[2] + GP * RP[3],
          wP = AP * RP[4] + sP * RP[5] + SP * RP[6] + GP * RP[7],
          IP = AP * RP[8] + sP * RP[9] + SP * RP[10] + GP * RP[11],
          gP = AP * RP[12] + sP * RP[13] + SP * RP[14] + GP * RP[15];
        return new fP(lP, wP, IP, gP)
      }
      dotCoordinate(PP) {
        return this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z + this.d
      }
      copyFromPoints(PP, JP, RP) {
        const AP = JP.x - PP.x,
          fP = JP.y - PP.y,
          sP = JP.z - PP.z,
          SP = RP.x - PP.x,
          GP = RP.y - PP.y,
          lP = RP.z - PP.z,
          wP = fP * lP - sP * GP,
          IP = sP * SP - AP * lP,
          gP = AP * GP - fP * SP,
          jP = Math.sqrt(wP * wP + IP * IP + gP * gP);
        let vP;
        return vP = 0 !== jP ? 1 / jP : 0, this.normal.x = wP * vP, this.normal.y = IP * vP, this.normal.z = gP * vP, this.d = -(this.normal.x * PP.x + this.normal.y * PP.y + this.normal.z * PP.z), this
      }
      isFrontFacingTo(PP, JP) {
        return AP.s.Dot(this.normal, PP) <= JP
      }
      signedDistanceTo(PP) {
        return AP.s.Dot(PP, this.normal) + this.d
      }
      static FromArray(PP) {
        return new fP(PP[0], PP[1], PP[2], PP[3])
      }
      static FromPoints(PP, JP, RP) {
        const AP = new fP(0, 0, 0, 0);
        return AP.copyFromPoints(PP, JP, RP), AP
      }
      static FromPositionAndNormal(PP, JP) {
        const RP = new fP(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(PP, JP, RP)
      }
      static FromPositionAndNormalToRef(PP, JP, RP) {
        return RP.normal.Wk(JP), RP.normal.normalize(), RP.d = -PP.dot(RP.normal), RP
      }
      static SignedDistanceToPlaneFromPositionAndNormal(PP, JP, RP) {
        const fP = -(JP.x * PP.x + JP.y * PP.y + JP.z * PP.z);
        return AP.s.Dot(RP, JP) + fP
      }
    }
    fP._TmpMatrix = AP.d.Identity()
  },
  42694: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(42702);
    const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
      ...PP
    } : null : PP.clone(JP) : null;
    class sP {
      static DeepCopy(PP, JP, RP, sP) {
        let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const GP = function(PP) {
          const JP = [];
          do {
            const RP = Object.getOwnPropertyNames(PP);
            for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
          } while (PP = Object.getPrototypeOf(PP));
          return JP
        }(PP);
        for (const wP of GP) {
          if ("_" === wP[0] && (!sP || -1 === sP.indexOf(wP))) continue;
          if (wP.endsWith("Observable")) continue;
          if (RP && -1 !== RP.indexOf(wP)) continue;
          const GP = PP[wP],
            IP = typeof GP;
          if ("function" !== IP) try {
            if ("object" === IP)
              if (GP instanceof Uint8Array) JP[wP] = Uint8Array.from(GP);
              else if (GP instanceof Array) {
              if (JP[wP] = [], GP.length > 0)
                if ("object" == typeof GP[0])
                  for (let PP = 0; PP < GP.length; PP++) {
                    const RP = fP(GP[PP], JP, SP); - 1 === JP[wP].indexOf(RP) && JP[wP].push(RP)
                  } else JP[wP] = GP.slice(0)
            } else JP[wP] = fP(GP, JP, SP);
            else JP[wP] = GP
          } catch (lP) {
            AP.e.Warn(lP.message)
          }
        }
      }
    }
  },
  41835: (PP, JP, RP) => {
    function AP() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (PP => {
        const JP = 16 * Math.random() | 0;
        return ("x" === PP ? JP : 3 & JP | 8).toString(16)
      }))
    }
    RP.d(JP, {
      e: () => AP
    })
  },
  42702: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      static _CheckLimit(PP, JP) {
        let RP = AP._LogLimitOutputs[PP];
        return RP ? RP.current++ : (RP = {
          limit: JP,
          current: 1
        }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
      }
      static _GenerateLimitMessage(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const RP = AP._LogLimitOutputs[PP];
        if (!RP || !AP.MessageLimitReached) return;
        const fP = this._Levels[JP];
        RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
      }
      static _AddLogEntry(PP) {
        AP._LogCache = PP + AP._LogCache, AP.OnNewCacheEntry && AP.OnNewCacheEntry(PP)
      }
      static _FormatMessage(PP) {
        const JP = PP => PP < 10 ? "0" + PP : "" + PP,
          RP = new Date;
        return "[" + JP(RP.getHours()) + ":" + JP(RP.getMinutes()) + ":" + JP(RP.getSeconds()) + "]: " + PP
      }
      static _LogDisabled(PP, JP) {}
      static _LogEnabled() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const fP = Array.isArray(JP) ? JP[0] : JP;
        if (void 0 !== RP && !AP._CheckLimit(fP, RP)) return;
        const sP = AP._FormatMessage(fP),
          SP = this._Levels[PP],
          GP = Array.isArray(JP) ? JP.slice(1) : [];
        SP.logFunc && SP.logFunc("BJS - " + sP, ...GP);
        const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
        AP._AddLogEntry(lP), AP._GenerateLimitMessage(fP, PP)
      }
      static get LogCache() {
        return AP._LogCache
      }
      static ClearLogCache() {
        AP._LogCache = "", AP._LogLimitOutputs = {}, AP.errorsCount = 0
      }
      static set LogLevels(PP) {
        AP.Log = AP._LogDisabled, AP.Warn = AP._LogDisabled, AP.Error = AP._LogDisabled;
        const JP = [AP.MessageLogLevel, AP.WarningLogLevel, AP.ErrorLogLevel];
        for (const RP of JP)
          if ((PP & RP) === RP) {
            const PP = this._Levels[RP];
            AP[PP.name] = AP._LogEnabled.bind(AP, RP)
          }
      }
    }
    AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels = [{}, {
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
    }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);