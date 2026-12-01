export const id = 286;
export const ids = [285, 286];
export const modules = {
  65995: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      RegisterShaderMaterial: () => Be.b,
      ShaderMaterial: () => Be.l,
      ShaderMaterialCreateFromSnippetAsync: () => Be.d,
      ShaderMaterialParse: () => Be.j,
      ShaderMaterialParseFromFileAsync: () => Be.g,
      ShaderMaterialParseFromSnippetAsync: () => Be.h
    });
    var Be = Pe(43480);
    (0, Be.b)()
  },
  40247: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(40253);
    class fe {
      static GetPlanes(ee) {
        const Me = [];
        for (let Pe = 0; Pe < 6; Pe++) Me.push(new Be.d(0, 0, 0, 0));
        return fe.GetPlanesToRef(ee, Me), Me
      }
      static GetNearPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[2], Me.normal.y = Pe[7] + Pe[6], Me.normal.z = Pe[11] + Pe[10], Me.d = Pe[15] + Pe[14], Me.normalize()
      }
      static GetFarPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[2], Me.normal.y = Pe[7] - Pe[6], Me.normal.z = Pe[11] - Pe[10], Me.d = Pe[15] - Pe[14], Me.normalize()
      }
      static GetLeftPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[0], Me.normal.y = Pe[7] + Pe[4], Me.normal.z = Pe[11] + Pe[8], Me.d = Pe[15] + Pe[12], Me.normalize()
      }
      static GetRightPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[0], Me.normal.y = Pe[7] - Pe[4], Me.normal.z = Pe[11] - Pe[8], Me.d = Pe[15] - Pe[12], Me.normalize()
      }
      static GetTopPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] - Pe[1], Me.normal.y = Pe[7] - Pe[5], Me.normal.z = Pe[11] - Pe[9], Me.d = Pe[15] - Pe[13], Me.normalize()
      }
      static GetBottomPlaneToRef(ee, Me) {
        const Pe = ee.m;
        Me.normal.x = Pe[3] + Pe[1], Me.normal.y = Pe[7] + Pe[5], Me.normal.z = Pe[11] + Pe[9], Me.d = Pe[15] + Pe[13], Me.normalize()
      }
      static GetPlanesToRef(ee, Me) {
        fe.GetNearPlaneToRef(ee, Me[0]), fe.GetFarPlaneToRef(ee, Me[1]), fe.GetLeftPlaneToRef(ee, Me[2]), fe.GetRightPlaneToRef(ee, Me[3]), fe.GetTopPlaneToRef(ee, Me[4]), fe.GetBottomPlaneToRef(ee, Me[5])
      }
      static IsPointInFrustum(ee, Me) {
        for (let Pe = 0; Pe < 6; Pe++)
          if (Me[Pe].dotCoordinate(ee) < 0) return !1;
        return !0
      }
    }
  },
  40253: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(39549);
    class fe {
      constructor(ee, Me, Pe, fe) {
        this.normal = new Be.v(ee, Me, Pe), this.d = fe
      }
      GEe() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new fe(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let ee = this.normal.getHashCode();
        return ee = 397 * ee ^ this.d, ee
      }
      normalize() {
        const ee = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Me = 0;
        return 0 !== ee && (Me = 1 / ee), this.normal.x *= Me, this.normal.y *= Me, this.normal.z *= Me, this.d *= Me, this
      }
      transform(ee) {
        const Me = fe._TmpMatrix;
        ee.invertToRef(Me);
        const Pe = Me.m,
          Be = this.normal.x,
          Ee = this.normal.y,
          Ne = this.normal.z,
          Qe = this.d,
          Fe = Be * Pe[0] + Ee * Pe[1] + Ne * Pe[2] + Qe * Pe[3],
          ge = Be * Pe[4] + Ee * Pe[5] + Ne * Pe[6] + Qe * Pe[7],
          Ue = Be * Pe[8] + Ee * Pe[9] + Ne * Pe[10] + Qe * Pe[11],
          Ke = Be * Pe[12] + Ee * Pe[13] + Ne * Pe[14] + Qe * Pe[15];
        return new fe(Fe, ge, Ue, Ke)
      }
      dotCoordinate(ee) {
        return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
      }
      copyFromPoints(ee, Me, Pe) {
        const Be = Me.x - ee.x,
          fe = Me.y - ee.y,
          Ee = Me.z - ee.z,
          Ne = Pe.x - ee.x,
          Qe = Pe.y - ee.y,
          Fe = Pe.z - ee.z,
          ge = fe * Fe - Ee * Qe,
          Ue = Ee * Ne - Be * Fe,
          Ke = Be * Qe - fe * Ne,
          ke = Math.sqrt(ge * ge + Ue * Ue + Ke * Ke);
        let ie;
        return ie = 0 !== ke ? 1 / ke : 0, this.normal.x = ge * ie, this.normal.y = Ue * ie, this.normal.z = Ke * ie, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
      }
      isFrontFacingTo(ee, Me) {
        return Be.v.Dot(this.normal, ee) <= Me
      }
      signedDistanceTo(ee) {
        return Be.v.Dot(ee, this.normal) + this.d
      }
      static FromArray(ee) {
        return new fe(ee[0], ee[1], ee[2], ee[3])
      }
      static FromPoints(ee, Me, Pe) {
        const Be = new fe(0, 0, 0, 0);
        return Be.copyFromPoints(ee, Me, Pe), Be
      }
      static FromPositionAndNormal(ee, Me) {
        const Pe = new fe(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ee, Me, Pe)
      }
      static FromPositionAndNormalToRef(ee, Me, Pe) {
        return Pe.normal.tV(Me), Pe.normal.normalize(), Pe.d = -ee.dot(Pe.normal), Pe
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ee, Me, Pe) {
        const fe = -(Me.x * ee.x + Me.y * ee.y + Me.z * ee.z);
        return Be.v.Dot(Pe, Me) + fe
      }
    }
    fe._TmpMatrix = Be.e.Identity()
  },
  41285: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(41287);
    const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Me) : null;
    class Ee {
      static DeepCopy(ee, Me, Pe, Ee) {
        let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Qe = function(ee) {
          const Me = [];
          do {
            const Pe = Object.getOwnPropertyNames(ee);
            for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Me
        }(ee);
        for (const ge of Qe) {
          if ("_" === ge[0] && (!Ee || -1 === Ee.indexOf(ge))) continue;
          if (ge.endsWith("Observable")) continue;
          if (Pe && -1 !== Pe.indexOf(ge)) continue;
          const Qe = ee[ge],
            Ue = typeof Qe;
          if ("function" !== Ue) try {
            if ("object" === Ue)
              if (Qe instanceof Uint8Array) Me[ge] = Uint8Array.from(Qe);
              else if (Qe instanceof Array) {
              if (Me[ge] = [], Qe.length > 0)
                if ("object" == typeof Qe[0])
                  for (let ee = 0; ee < Qe.length; ee++) {
                    const Pe = fe(Qe[ee], Me, Ne); - 1 === Me[ge].indexOf(Pe) && Me[ge].push(Pe)
                  } else Me[ge] = Qe.slice(0)
            } else Me[ge] = fe(Qe, Me, Ne);
            else Me[ge] = Qe
          } catch (Fe) {
            Be.d.Warn(Fe.message)
          }
        }
      }
    }
  },
  40391: (ee, Me, Pe) => {
    function Be() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Me = 16 * Math.random() | 0;
        return ("x" === ee ? Me : 3 & Me | 8).toString(16)
      }))
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  41287: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      static _CheckLimit(ee, Me) {
        let Pe = Be._LogLimitOutputs[ee];
        return Pe ? Pe.current++ : (Pe = {
          limit: Me,
          current: 1
        }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
      }
      static _GenerateLimitMessage(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Pe = Be._LogLimitOutputs[ee];
        if (!Pe || !Be.MessageLimitReached) return;
        const fe = this._Levels[Me];
        Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
      }
      static _AddLogEntry(ee) {
        Be._LogCache = ee + Be._LogCache, Be.OnNewCacheEntry && Be.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Me = ee => ee < 10 ? "0" + ee : "" + ee,
          Pe = new Date;
        return "[" + Me(Pe.getHours()) + ":" + Me(Pe.getMinutes()) + ":" + Me(Pe.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Me) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const fe = Array.isArray(Me) ? Me[0] : Me;
        if (void 0 !== Pe && !Be._CheckLimit(fe, Pe)) return;
        const Ee = Be._FormatMessage(fe),
          Ne = this._Levels[ee],
          Qe = Array.isArray(Me) ? Me.slice(1) : [];
        Ne.logFunc && Ne.logFunc("BJS - " + Ee, ...Qe);
        const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
        Be._AddLogEntry(Fe), Be._GenerateLimitMessage(fe, ee)
      }
      static get LogCache() {
        return Be._LogCache
      }
      static ClearLogCache() {
        Be._LogCache = "", Be._LogLimitOutputs = {}, Be.errorsCount = 0
      }
      static set LogLevels(ee) {
        Be.Log = Be._LogDisabled, Be.Warn = Be._LogDisabled, Be.Error = Be._LogDisabled;
        const Me = [Be.MessageLogLevel, Be.WarningLogLevel, Be.ErrorLogLevel];
        for (const Pe of Me)
          if ((ee & Pe) === Pe) {
            const ee = this._Levels[Pe];
            Be[ee.name] = Be._LogEnabled.bind(Be, Pe)
          }
      }
    }
    Be.NoneLogLevel = 0, Be.MessageLogLevel = 1, Be.WarningLogLevel = 2, Be.ErrorLogLevel = 4, Be.AllLogLevel = 7, Be.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Be._LogCache = "", Be._LogLimitOutputs = {}, Be._Levels = [{}, {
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
    }], Be.errorsCount = 0, Be.Log = Be._LogEnabled.bind(Be, Be.MessageLogLevel), Be.Warn = Be._LogEnabled.bind(Be, Be.WarningLogLevel), Be.Error = Be._LogEnabled.bind(Be, Be.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);