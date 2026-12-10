export const id = 312;
export const ids = [311, 312];
export const modules = {
  68505: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      RegisterShaderMaterial: () => tN.e,
      ShaderMaterial: () => tN.t,
      ShaderMaterialCreateFromSnippetAsync: () => tN.h,
      ShaderMaterialParse: () => tN.q,
      ShaderMaterialParseFromFileAsync: () => tN.l,
      ShaderMaterialParseFromSnippetAsync: () => tN.o
    });
    var tN = eN(45228);
    (0, tN.e)()
  },
  41956: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41965);
    class ON {
      static GetPlanes(NN) {
        const nN = [];
        for (let eN = 0; eN < 6; eN++) nN.push(new tN.e(0, 0, 0, 0));
        return ON.GetPlanesToRef(NN, nN), nN
      }
      static GetNearPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[2], nN.normal.y = eN[7] + eN[6], nN.normal.z = eN[11] + eN[10], nN.d = eN[15] + eN[14], nN.normalize()
      }
      static GetFarPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[2], nN.normal.y = eN[7] - eN[6], nN.normal.z = eN[11] - eN[10], nN.d = eN[15] - eN[14], nN.normalize()
      }
      static GetLeftPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[0], nN.normal.y = eN[7] + eN[4], nN.normal.z = eN[11] + eN[8], nN.d = eN[15] + eN[12], nN.normalize()
      }
      static GetRightPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[0], nN.normal.y = eN[7] - eN[4], nN.normal.z = eN[11] - eN[8], nN.d = eN[15] - eN[12], nN.normalize()
      }
      static GetTopPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] - eN[1], nN.normal.y = eN[7] - eN[5], nN.normal.z = eN[11] - eN[9], nN.d = eN[15] - eN[13], nN.normalize()
      }
      static GetBottomPlaneToRef(NN, nN) {
        const eN = NN.m;
        nN.normal.x = eN[3] + eN[1], nN.normal.y = eN[7] + eN[5], nN.normal.z = eN[11] + eN[9], nN.d = eN[15] + eN[13], nN.normalize()
      }
      static GetPlanesToRef(NN, nN) {
        ON.GetNearPlaneToRef(NN, nN[0]), ON.GetFarPlaneToRef(NN, nN[1]), ON.GetLeftPlaneToRef(NN, nN[2]), ON.GetRightPlaneToRef(NN, nN[3]), ON.GetTopPlaneToRef(NN, nN[4]), ON.GetBottomPlaneToRef(NN, nN[5])
      }
      static IsPointInFrustum(NN, nN) {
        for (let eN = 0; eN < 6; eN++)
          if (nN[eN].dotCoordinate(NN) < 0) return !1;
        return !0
      }
    }
  },
  41965: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON
    });
    var tN = eN(41256);
    class ON {
      constructor(NN, nN, eN, ON) {
        this.normal = new tN.q(NN, nN, eN), this.d = ON
      }
      muN() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new ON(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let NN = this.normal.getHashCode();
        return NN = 397 * NN ^ this.d, NN
      }
      normalize() {
        const NN = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let nN = 0;
        return 0 !== NN && (nN = 1 / NN), this.normal.x *= nN, this.normal.y *= nN, this.normal.z *= nN, this.d *= nN, this
      }
      transform(NN) {
        const nN = ON._TmpMatrix;
        NN.invertToRef(nN);
        const eN = nN.m,
          tN = this.normal.x,
          VN = this.normal.y,
          uN = this.normal.z,
          KN = this.d,
          HN = tN * eN[0] + VN * eN[1] + uN * eN[2] + KN * eN[3],
          FN = tN * eN[4] + VN * eN[5] + uN * eN[6] + KN * eN[7],
          fN = tN * eN[8] + VN * eN[9] + uN * eN[10] + KN * eN[11],
          rN = tN * eN[12] + VN * eN[13] + uN * eN[14] + KN * eN[15];
        return new ON(HN, FN, fN, rN)
      }
      dotCoordinate(NN) {
        return this.normal.x * NN.x + this.normal.y * NN.y + this.normal.z * NN.z + this.d
      }
      copyFromPoints(NN, nN, eN) {
        const tN = nN.x - NN.x,
          ON = nN.y - NN.y,
          VN = nN.z - NN.z,
          uN = eN.x - NN.x,
          KN = eN.y - NN.y,
          HN = eN.z - NN.z,
          FN = ON * HN - VN * KN,
          fN = VN * uN - tN * HN,
          rN = tN * KN - ON * uN,
          dN = Math.sqrt(FN * FN + fN * fN + rN * rN);
        let LN;
        return LN = 0 !== dN ? 1 / dN : 0, this.normal.x = FN * LN, this.normal.y = fN * LN, this.normal.z = rN * LN, this.d = -(this.normal.x * NN.x + this.normal.y * NN.y + this.normal.z * NN.z), this
      }
      isFrontFacingTo(NN, nN) {
        return tN.q.Dot(this.normal, NN) <= nN
      }
      signedDistanceTo(NN) {
        return tN.q.Dot(NN, this.normal) + this.d
      }
      static FromArray(NN) {
        return new ON(NN[0], NN[1], NN[2], NN[3])
      }
      static FromPoints(NN, nN, eN) {
        const tN = new ON(0, 0, 0, 0);
        return tN.copyFromPoints(NN, nN, eN), tN
      }
      static FromPositionAndNormal(NN, nN) {
        const eN = new ON(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(NN, nN, eN)
      }
      static FromPositionAndNormalToRef(NN, nN, eN) {
        return eN.normal.bS(nN), eN.normal.normalize(), eN.d = -NN.dot(eN.normal), eN
      }
      static SignedDistanceToPlaneFromPositionAndNormal(NN, nN, eN) {
        const ON = -(nN.x * NN.x + nN.y * NN.y + nN.z * NN.z);
        return tN.q.Dot(eN, nN) + ON
      }
    }
    ON._TmpMatrix = tN.d.Identity()
  },
  42986: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(42991);
    const ON = (NN, nN, eN) => NN ? NN.getClassName && "Mesh" === NN.getClassName() ? null : !NN.getClassName || "SubMesh" !== NN.getClassName() && "PhysicsBody" !== NN.getClassName() ? NN.clone ? NN.clone() : Array.isArray(NN) ? NN.slice() : eN && "object" === typeof NN ? {
      ...NN
    } : null : NN.clone(nN) : null;
    class VN {
      static DeepCopy(NN, nN, eN, VN) {
        let uN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KN = function(NN) {
          const nN = [];
          do {
            const eN = Object.getOwnPropertyNames(NN);
            for (const NN of eN) - 1 === nN.indexOf(NN) && nN.push(NN)
          } while (NN = Object.getPrototypeOf(NN));
          return nN
        }(NN);
        for (const FN of KN) {
          if ("_" === FN[0] && (!VN || -1 === VN.indexOf(FN))) continue;
          if (FN.endsWith("Observable")) continue;
          if (eN && -1 !== eN.indexOf(FN)) continue;
          const KN = NN[FN],
            fN = typeof KN;
          if ("function" !== fN) try {
            if ("object" === fN)
              if (KN instanceof Uint8Array) nN[FN] = Uint8Array.from(KN);
              else if (KN instanceof Array) {
              if (nN[FN] = [], KN.length > 0)
                if ("object" == typeof KN[0])
                  for (let NN = 0; NN < KN.length; NN++) {
                    const eN = ON(KN[NN], nN, uN); - 1 === nN[FN].indexOf(eN) && nN[FN].push(eN)
                  } else nN[FN] = KN.slice(0)
            } else nN[FN] = ON(KN, nN, uN);
            else nN[FN] = KN
          } catch (HN) {
            tN.c.Warn(HN.message)
          }
        }
      }
    }
  },
  42121: (NN, nN, eN) => {
    function tN() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (NN => {
        const nN = 16 * Math.random() | 0;
        return ("x" === NN ? nN : 3 & nN | 8).toString(16)
      }))
    }
    eN.d(nN, {
      c: () => tN
    })
  },
  42991: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      static _CheckLimit(NN, nN) {
        let eN = tN._LogLimitOutputs[NN];
        return eN ? eN.current++ : (eN = {
          limit: nN,
          current: 1
        }, tN._LogLimitOutputs[NN] = eN), eN.current <= eN.limit
      }
      static _GenerateLimitMessage(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eN = tN._LogLimitOutputs[NN];
        if (!eN || !tN.MessageLimitReached) return;
        const ON = this._Levels[nN];
        eN.current === eN.limit && tN[ON.name](tN.MessageLimitReached.replace(/%LIMIT%/g, "" + eN.limit).replace(/%TYPE%/g, ON.name ?? ""))
      }
      static _AddLogEntry(NN) {
        tN._LogCache = NN + tN._LogCache, tN.OnNewCacheEntry && tN.OnNewCacheEntry(NN)
      }
      static _FormatMessage(NN) {
        const nN = NN => NN < 10 ? "0" + NN : "" + NN,
          eN = new Date;
        return "[" + nN(eN.getHours()) + ":" + nN(eN.getMinutes()) + ":" + nN(eN.getSeconds()) + "]: " + NN
      }
      static _LogDisabled(NN, nN) {}
      static _LogEnabled() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const ON = Array.isArray(nN) ? nN[0] : nN;
        if (void 0 !== eN && !tN._CheckLimit(ON, eN)) return;
        const VN = tN._FormatMessage(ON),
          uN = this._Levels[NN],
          KN = Array.isArray(nN) ? nN.slice(1) : [];
        uN.logFunc && uN.logFunc("BJS - " + VN, ...KN);
        const HN = `<div style='color:${uN.color}'>${VN}</div><br>`;
        tN._AddLogEntry(HN), tN._GenerateLimitMessage(ON, NN)
      }
      static get LogCache() {
        return tN._LogCache
      }
      static ClearLogCache() {
        tN._LogCache = "", tN._LogLimitOutputs = {}, tN.errorsCount = 0
      }
      static set LogLevels(NN) {
        tN.Log = tN._LogDisabled, tN.Warn = tN._LogDisabled, tN.Error = tN._LogDisabled;
        const nN = [tN.MessageLogLevel, tN.WarningLogLevel, tN.ErrorLogLevel];
        for (const eN of nN)
          if ((NN & eN) === eN) {
            const NN = this._Levels[eN];
            tN[NN.name] = tN._LogEnabled.bind(tN, eN)
          }
      }
    }
    tN.NoneLogLevel = 0, tN.MessageLogLevel = 1, tN.WarningLogLevel = 2, tN.ErrorLogLevel = 4, tN.AllLogLevel = 7, tN.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tN._LogCache = "", tN._LogLimitOutputs = {}, tN._Levels = [{}, {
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
    }], tN.errorsCount = 0, tN.Log = tN._LogEnabled.bind(tN, tN.MessageLogLevel), tN.Warn = tN._LogEnabled.bind(tN, tN.WarningLogLevel), tN.Error = tN._LogEnabled.bind(tN, tN.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);