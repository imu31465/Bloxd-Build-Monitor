export const id = 300;
export const ids = [299, 300];
export const modules = {
  67049: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      RegisterShaderMaterial: () => WI.e,
      ShaderMaterial: () => WI.o,
      ShaderMaterialCreateFromSnippetAsync: () => WI.i,
      ShaderMaterialParse: () => WI.n,
      ShaderMaterialParseFromFileAsync: () => WI.j,
      ShaderMaterialParseFromSnippetAsync: () => WI.m
    });
    var WI = sI(44115);
    (0, WI.e)()
  },
  40930: (II, RI, sI) => {
    sI.d(RI, {
      b: () => QI
    });
    var WI = sI(40938);
    class QI {
      static GetPlanes(II) {
        const RI = [];
        for (let sI = 0; sI < 6; sI++) RI.push(new WI.c(0, 0, 0, 0));
        return QI.GetPlanesToRef(II, RI), RI
      }
      static GetNearPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[2], RI.normal.y = sI[7] + sI[6], RI.normal.z = sI[11] + sI[10], RI.d = sI[15] + sI[14], RI.normalize()
      }
      static GetFarPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[2], RI.normal.y = sI[7] - sI[6], RI.normal.z = sI[11] - sI[10], RI.d = sI[15] - sI[14], RI.normalize()
      }
      static GetLeftPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[0], RI.normal.y = sI[7] + sI[4], RI.normal.z = sI[11] + sI[8], RI.d = sI[15] + sI[12], RI.normalize()
      }
      static GetRightPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[0], RI.normal.y = sI[7] - sI[4], RI.normal.z = sI[11] - sI[8], RI.d = sI[15] - sI[12], RI.normalize()
      }
      static GetTopPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] - sI[1], RI.normal.y = sI[7] - sI[5], RI.normal.z = sI[11] - sI[9], RI.d = sI[15] - sI[13], RI.normalize()
      }
      static GetBottomPlaneToRef(II, RI) {
        const sI = II.m;
        RI.normal.x = sI[3] + sI[1], RI.normal.y = sI[7] + sI[5], RI.normal.z = sI[11] + sI[9], RI.d = sI[15] + sI[13], RI.normalize()
      }
      static GetPlanesToRef(II, RI) {
        QI.GetNearPlaneToRef(II, RI[0]), QI.GetFarPlaneToRef(II, RI[1]), QI.GetLeftPlaneToRef(II, RI[2]), QI.GetRightPlaneToRef(II, RI[3]), QI.GetTopPlaneToRef(II, RI[4]), QI.GetBottomPlaneToRef(II, RI[5])
      }
      static IsPointInFrustum(II, RI) {
        for (let sI = 0; sI < 6; sI++)
          if (RI[sI].dotCoordinate(II) < 0) return !1;
        return !0
      }
    }
  },
  40938: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(40244);
    class QI {
      constructor(II, RI, sI, QI) {
        this.normal = new WI.n(II, RI, sI), this.d = QI
      }
      AeI() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new QI(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let II = this.normal.getHashCode();
        return II = 397 * II ^ this.d, II
      }
      normalize() {
        const II = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let RI = 0;
        return 0 !== II && (RI = 1 / II), this.normal.x *= RI, this.normal.y *= RI, this.normal.z *= RI, this.d *= RI, this
      }
      transform(II) {
        const RI = QI._TmpMatrix;
        II.invertToRef(RI);
        const sI = RI.m,
          WI = this.normal.x,
          TI = this.normal.y,
          eI = this.normal.z,
          gI = this.d,
          MI = WI * sI[0] + TI * sI[1] + eI * sI[2] + gI * sI[3],
          OI = WI * sI[4] + TI * sI[5] + eI * sI[6] + gI * sI[7],
          lI = WI * sI[8] + TI * sI[9] + eI * sI[10] + gI * sI[11],
          AI = WI * sI[12] + TI * sI[13] + eI * sI[14] + gI * sI[15];
        return new QI(MI, OI, lI, AI)
      }
      dotCoordinate(II) {
        return this.normal.x * II.x + this.normal.y * II.y + this.normal.z * II.z + this.d
      }
      copyFromPoints(II, RI, sI) {
        const WI = RI.x - II.x,
          QI = RI.y - II.y,
          TI = RI.z - II.z,
          eI = sI.x - II.x,
          gI = sI.y - II.y,
          MI = sI.z - II.z,
          OI = QI * MI - TI * gI,
          lI = TI * eI - WI * MI,
          AI = WI * gI - QI * eI,
          cI = Math.sqrt(OI * OI + lI * lI + AI * AI);
        let zI;
        return zI = 0 !== cI ? 1 / cI : 0, this.normal.x = OI * zI, this.normal.y = lI * zI, this.normal.z = AI * zI, this.d = -(this.normal.x * II.x + this.normal.y * II.y + this.normal.z * II.z), this
      }
      isFrontFacingTo(II, RI) {
        return WI.n.Dot(this.normal, II) <= RI
      }
      signedDistanceTo(II) {
        return WI.n.Dot(II, this.normal) + this.d
      }
      static FromArray(II) {
        return new QI(II[0], II[1], II[2], II[3])
      }
      static FromPoints(II, RI, sI) {
        const WI = new QI(0, 0, 0, 0);
        return WI.copyFromPoints(II, RI, sI), WI
      }
      static FromPositionAndNormal(II, RI) {
        const sI = new QI(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(II, RI, sI)
      }
      static FromPositionAndNormalToRef(II, RI, sI) {
        return sI.normal.VV(RI), sI.normal.normalize(), sI.d = -II.dot(sI.normal), sI
      }
      static SignedDistanceToPlaneFromPositionAndNormal(II, RI, sI) {
        const QI = -(RI.x * II.x + RI.y * II.y + RI.z * II.z);
        return WI.n.Dot(sI, RI) + QI
      }
    }
    QI._TmpMatrix = WI.c.Identity()
  },
  41901: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI
    });
    var WI = sI(41907);
    const QI = (II, RI, sI) => II ? II.getClassName && "Mesh" === II.getClassName() ? null : !II.getClassName || "SubMesh" !== II.getClassName() && "PhysicsBody" !== II.getClassName() ? II.clone ? II.clone() : Array.isArray(II) ? II.slice() : sI && "object" === typeof II ? {
      ...II
    } : null : II.clone(RI) : null;
    class TI {
      static DeepCopy(II, RI, sI, TI) {
        let eI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gI = function(II) {
          const RI = [];
          do {
            const sI = Object.getOwnPropertyNames(II);
            for (const II of sI) - 1 === RI.indexOf(II) && RI.push(II)
          } while (II = Object.getPrototypeOf(II));
          return RI
        }(II);
        for (const OI of gI) {
          if ("_" === OI[0] && (!TI || -1 === TI.indexOf(OI))) continue;
          if (OI.endsWith("Observable")) continue;
          if (sI && -1 !== sI.indexOf(OI)) continue;
          const gI = II[OI],
            lI = typeof gI;
          if ("function" !== lI) try {
            if ("object" === lI)
              if (gI instanceof Uint8Array) RI[OI] = Uint8Array.from(gI);
              else if (gI instanceof Array) {
              if (RI[OI] = [], gI.length > 0)
                if ("object" == typeof gI[0])
                  for (let II = 0; II < gI.length; II++) {
                    const sI = QI(gI[II], RI, eI); - 1 === RI[OI].indexOf(sI) && RI[OI].push(sI)
                  } else RI[OI] = gI.slice(0)
            } else RI[OI] = QI(gI, RI, eI);
            else RI[OI] = gI
          } catch (MI) {
            WI.c.Warn(MI.message)
          }
        }
      }
    }
  },
  41089: (II, RI, sI) => {
    function WI() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (II => {
        const RI = 16 * Math.random() | 0;
        return ("x" === II ? RI : 3 & RI | 8).toString(16)
      }))
    }
    sI.d(RI, {
      e: () => WI
    })
  },
  41907: (II, RI, sI) => {
    sI.d(RI, {
      c: () => WI
    });
    class WI {
      static _CheckLimit(II, RI) {
        let sI = WI._LogLimitOutputs[II];
        return sI ? sI.current++ : (sI = {
          limit: RI,
          current: 1
        }, WI._LogLimitOutputs[II] = sI), sI.current <= sI.limit
      }
      static _GenerateLimitMessage(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const sI = WI._LogLimitOutputs[II];
        if (!sI || !WI.MessageLimitReached) return;
        const QI = this._Levels[RI];
        sI.current === sI.limit && WI[QI.name](WI.MessageLimitReached.replace(/%LIMIT%/g, "" + sI.limit).replace(/%TYPE%/g, QI.name ?? ""))
      }
      static _AddLogEntry(II) {
        WI._LogCache = II + WI._LogCache, WI.OnNewCacheEntry && WI.OnNewCacheEntry(II)
      }
      static _FormatMessage(II) {
        const RI = II => II < 10 ? "0" + II : "" + II,
          sI = new Date;
        return "[" + RI(sI.getHours()) + ":" + RI(sI.getMinutes()) + ":" + RI(sI.getSeconds()) + "]: " + II
      }
      static _LogDisabled(II, RI) {}
      static _LogEnabled() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RI = arguments.length > 1 ? arguments[1] : void 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        const QI = Array.isArray(RI) ? RI[0] : RI;
        if (void 0 !== sI && !WI._CheckLimit(QI, sI)) return;
        const TI = WI._FormatMessage(QI),
          eI = this._Levels[II],
          gI = Array.isArray(RI) ? RI.slice(1) : [];
        eI.logFunc && eI.logFunc("BJS - " + TI, ...gI);
        const MI = `<div style='color:${eI.color}'>${TI}</div><br>`;
        WI._AddLogEntry(MI), WI._GenerateLimitMessage(QI, II)
      }
      static get LogCache() {
        return WI._LogCache
      }
      static ClearLogCache() {
        WI._LogCache = "", WI._LogLimitOutputs = {}, WI.errorsCount = 0
      }
      static set LogLevels(II) {
        WI.Log = WI._LogDisabled, WI.Warn = WI._LogDisabled, WI.Error = WI._LogDisabled;
        const RI = [WI.MessageLogLevel, WI.WarningLogLevel, WI.ErrorLogLevel];
        for (const sI of RI)
          if ((II & sI) === sI) {
            const II = this._Levels[sI];
            WI[II.name] = WI._LogEnabled.bind(WI, sI)
          }
      }
    }
    WI.NoneLogLevel = 0, WI.MessageLogLevel = 1, WI.WarningLogLevel = 2, WI.ErrorLogLevel = 4, WI.AllLogLevel = 7, WI.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", WI._LogCache = "", WI._LogLimitOutputs = {}, WI._Levels = [{}, {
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
    }], WI.errorsCount = 0, WI.Log = WI._LogEnabled.bind(WI, WI.MessageLogLevel), WI.Warn = WI._LogEnabled.bind(WI, WI.WarningLogLevel), WI.Error = WI._LogEnabled.bind(WI, WI.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);