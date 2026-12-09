export const id = 307;
export const ids = [306, 307];
export const modules = {
  68149: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      RegisterShaderMaterial: () => le.e,
      ShaderMaterial: () => le.t,
      ShaderMaterialCreateFromSnippetAsync: () => le.h,
      ShaderMaterialParse: () => le.p,
      ShaderMaterialParseFromFileAsync: () => le.i,
      ShaderMaterialParseFromSnippetAsync: () => le.m
    });
    var le = je(44909);
    (0, le.e)()
  },
  41610: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me
    });
    var le = je(41618);
    class Me {
      static GetPlanes(ee) {
        const Qe = [];
        for (let je = 0; je < 6; je++) Qe.push(new le.c(0, 0, 0, 0));
        return Me.GetPlanesToRef(ee, Qe), Qe
      }
      static GetNearPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[2], Qe.normal.y = je[7] + je[6], Qe.normal.z = je[11] + je[10], Qe.d = je[15] + je[14], Qe.normalize()
      }
      static GetFarPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[2], Qe.normal.y = je[7] - je[6], Qe.normal.z = je[11] - je[10], Qe.d = je[15] - je[14], Qe.normalize()
      }
      static GetLeftPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[0], Qe.normal.y = je[7] + je[4], Qe.normal.z = je[11] + je[8], Qe.d = je[15] + je[12], Qe.normalize()
      }
      static GetRightPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[0], Qe.normal.y = je[7] - je[4], Qe.normal.z = je[11] - je[8], Qe.d = je[15] - je[12], Qe.normalize()
      }
      static GetTopPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] - je[1], Qe.normal.y = je[7] - je[5], Qe.normal.z = je[11] - je[9], Qe.d = je[15] - je[13], Qe.normalize()
      }
      static GetBottomPlaneToRef(ee, Qe) {
        const je = ee.m;
        Qe.normal.x = je[3] + je[1], Qe.normal.y = je[7] + je[5], Qe.normal.z = je[11] + je[9], Qe.d = je[15] + je[13], Qe.normalize()
      }
      static GetPlanesToRef(ee, Qe) {
        Me.GetNearPlaneToRef(ee, Qe[0]), Me.GetFarPlaneToRef(ee, Qe[1]), Me.GetLeftPlaneToRef(ee, Qe[2]), Me.GetRightPlaneToRef(ee, Qe[3]), Me.GetTopPlaneToRef(ee, Qe[4]), Me.GetBottomPlaneToRef(ee, Qe[5])
      }
      static IsPointInFrustum(ee, Qe) {
        for (let je = 0; je < 6; je++)
          if (Qe[je].dotCoordinate(ee) < 0) return !1;
        return !0
      }
    }
  },
  41618: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(40916);
    class Me {
      constructor(ee, Qe, je, Me) {
        this.normal = new le.q(ee, Qe, je), this.d = Me
      }
      XRe() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new Me(this.normal.x, this.normal.y, this.normal.z, this.d)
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
        let Qe = 0;
        return 0 !== ee && (Qe = 1 / ee), this.normal.x *= Qe, this.normal.y *= Qe, this.normal.z *= Qe, this.d *= Qe, this
      }
      transform(ee) {
        const Qe = Me._TmpMatrix;
        ee.invertToRef(Qe);
        const je = Qe.m,
          le = this.normal.x,
          ae = this.normal.y,
          Re = this.normal.z,
          ne = this.d,
          Ye = le * je[0] + ae * je[1] + Re * je[2] + ne * je[3],
          re = le * je[4] + ae * je[5] + Re * je[6] + ne * je[7],
          oe = le * je[8] + ae * je[9] + Re * je[10] + ne * je[11],
          Ke = le * je[12] + ae * je[13] + Re * je[14] + ne * je[15];
        return new Me(Ye, re, oe, Ke)
      }
      dotCoordinate(ee) {
        return this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z + this.d
      }
      copyFromPoints(ee, Qe, je) {
        const le = Qe.x - ee.x,
          Me = Qe.y - ee.y,
          ae = Qe.z - ee.z,
          Re = je.x - ee.x,
          ne = je.y - ee.y,
          Ye = je.z - ee.z,
          re = Me * Ye - ae * ne,
          oe = ae * Re - le * Ye,
          Ke = le * ne - Me * Re,
          ie = Math.sqrt(re * re + oe * oe + Ke * Ke);
        let Ae;
        return Ae = 0 !== ie ? 1 / ie : 0, this.normal.x = re * Ae, this.normal.y = oe * Ae, this.normal.z = Ke * Ae, this.d = -(this.normal.x * ee.x + this.normal.y * ee.y + this.normal.z * ee.z), this
      }
      isFrontFacingTo(ee, Qe) {
        return le.q.Dot(this.normal, ee) <= Qe
      }
      signedDistanceTo(ee) {
        return le.q.Dot(ee, this.normal) + this.d
      }
      static FromArray(ee) {
        return new Me(ee[0], ee[1], ee[2], ee[3])
      }
      static FromPoints(ee, Qe, je) {
        const le = new Me(0, 0, 0, 0);
        return le.copyFromPoints(ee, Qe, je), le
      }
      static FromPositionAndNormal(ee, Qe) {
        const je = new Me(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(ee, Qe, je)
      }
      static FromPositionAndNormalToRef(ee, Qe, je) {
        return je.normal.fC(Qe), je.normal.normalize(), je.d = -ee.dot(je.normal), je
      }
      static SignedDistanceToPlaneFromPositionAndNormal(ee, Qe, je) {
        const Me = -(Qe.x * ee.x + Qe.y * ee.y + Qe.z * ee.z);
        return le.q.Dot(je, Qe) + Me
      }
    }
    Me._TmpMatrix = le.b.Identity()
  },
  42664: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae
    });
    var le = je(42668);
    const Me = (ee, Qe, je) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : je && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Qe) : null;
    class ae {
      static DeepCopy(ee, Qe, je, ae) {
        let Re = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ne = function(ee) {
          const Qe = [];
          do {
            const je = Object.getOwnPropertyNames(ee);
            for (const ee of je) - 1 === Qe.indexOf(ee) && Qe.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Qe
        }(ee);
        for (const re of ne) {
          if ("_" === re[0] && (!ae || -1 === ae.indexOf(re))) continue;
          if (re.endsWith("Observable")) continue;
          if (je && -1 !== je.indexOf(re)) continue;
          const ne = ee[re],
            oe = typeof ne;
          if ("function" !== oe) try {
            if ("object" === oe)
              if (ne instanceof Uint8Array) Qe[re] = Uint8Array.from(ne);
              else if (ne instanceof Array) {
              if (Qe[re] = [], ne.length > 0)
                if ("object" == typeof ne[0])
                  for (let ee = 0; ee < ne.length; ee++) {
                    const je = Me(ne[ee], Qe, Re); - 1 === Qe[re].indexOf(je) && Qe[re].push(je)
                  } else Qe[re] = ne.slice(0)
            } else Qe[re] = Me(ne, Qe, Re);
            else Qe[re] = ne
          } catch (Ye) {
            le.d.Warn(Ye.message)
          }
        }
      }
    }
  },
  41789: (ee, Qe, je) => {
    function le() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (ee => {
        const Qe = 16 * Math.random() | 0;
        return ("x" === ee ? Qe : 3 & Qe | 8).toString(16)
      }))
    }
    je.d(Qe, {
      d: () => le
    })
  },
  42668: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    class le {
      static _CheckLimit(ee, Qe) {
        let je = le._LogLimitOutputs[ee];
        return je ? je.current++ : (je = {
          limit: Qe,
          current: 1
        }, le._LogLimitOutputs[ee] = je), je.current <= je.limit
      }
      static _GenerateLimitMessage(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const je = le._LogLimitOutputs[ee];
        if (!je || !le.MessageLimitReached) return;
        const Me = this._Levels[Qe];
        je.current === je.limit && le[Me.name](le.MessageLimitReached.replace(/%LIMIT%/g, "" + je.limit).replace(/%TYPE%/g, Me.name ?? ""))
      }
      static _AddLogEntry(ee) {
        le._LogCache = ee + le._LogCache, le.OnNewCacheEntry && le.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Qe = ee => ee < 10 ? "0" + ee : "" + ee,
          je = new Date;
        return "[" + Qe(je.getHours()) + ":" + Qe(je.getMinutes()) + ":" + Qe(je.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Qe) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qe = arguments.length > 1 ? arguments[1] : void 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        const Me = Array.isArray(Qe) ? Qe[0] : Qe;
        if (void 0 !== je && !le._CheckLimit(Me, je)) return;
        const ae = le._FormatMessage(Me),
          Re = this._Levels[ee],
          ne = Array.isArray(Qe) ? Qe.slice(1) : [];
        Re.logFunc && Re.logFunc("BJS - " + ae, ...ne);
        const Ye = `<div style='color:${Re.color}'>${ae}</div><br>`;
        le._AddLogEntry(Ye), le._GenerateLimitMessage(Me, ee)
      }
      static get LogCache() {
        return le._LogCache
      }
      static ClearLogCache() {
        le._LogCache = "", le._LogLimitOutputs = {}, le.errorsCount = 0
      }
      static set LogLevels(ee) {
        le.Log = le._LogDisabled, le.Warn = le._LogDisabled, le.Error = le._LogDisabled;
        const Qe = [le.MessageLogLevel, le.WarningLogLevel, le.ErrorLogLevel];
        for (const je of Qe)
          if ((ee & je) === je) {
            const ee = this._Levels[je];
            le[ee.name] = le._LogEnabled.bind(le, je)
          }
      }
    }
    le.NoneLogLevel = 0, le.MessageLogLevel = 1, le.WarningLogLevel = 2, le.ErrorLogLevel = 4, le.AllLogLevel = 7, le.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", le._LogCache = "", le._LogLimitOutputs = {}, le._Levels = [{}, {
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
    }], le.errorsCount = 0, le.Log = le._LogEnabled.bind(le, le.MessageLogLevel), le.Warn = le._LogEnabled.bind(le, le.WarningLogLevel), le.Error = le._LogEnabled.bind(le, le.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);