export const id = 287;
export const ids = [286, 287];
export const modules = {
  65501: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      RegisterShaderMaterial: () => pr.e,
      ShaderMaterial: () => pr.s,
      ShaderMaterialCreateFromSnippetAsync: () => pr.f,
      ShaderMaterialParse: () => pr.o,
      ShaderMaterialParseFromFileAsync: () => pr.j,
      ShaderMaterialParseFromSnippetAsync: () => pr.k
    });
    var pr = tr(43248);
    (0, pr.e)()
  },
  39991: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => sr
    });
    var pr = tr(39997);
    class sr {
      static GetPlanes(rr) {
        const Lr = [];
        for (let tr = 0; tr < 6; tr++) Lr.push(new pr.e(0, 0, 0, 0));
        return sr.GetPlanesToRef(rr, Lr), Lr
      }
      static GetNearPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[2], Lr.normal.y = tr[7] + tr[6], Lr.normal.z = tr[11] + tr[10], Lr.d = tr[15] + tr[14], Lr.normalize()
      }
      static GetFarPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[2], Lr.normal.y = tr[7] - tr[6], Lr.normal.z = tr[11] - tr[10], Lr.d = tr[15] - tr[14], Lr.normalize()
      }
      static GetLeftPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[0], Lr.normal.y = tr[7] + tr[4], Lr.normal.z = tr[11] + tr[8], Lr.d = tr[15] + tr[12], Lr.normalize()
      }
      static GetRightPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[0], Lr.normal.y = tr[7] - tr[4], Lr.normal.z = tr[11] - tr[8], Lr.d = tr[15] - tr[12], Lr.normalize()
      }
      static GetTopPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] - tr[1], Lr.normal.y = tr[7] - tr[5], Lr.normal.z = tr[11] - tr[9], Lr.d = tr[15] - tr[13], Lr.normalize()
      }
      static GetBottomPlaneToRef(rr, Lr) {
        const tr = rr.m;
        Lr.normal.x = tr[3] + tr[1], Lr.normal.y = tr[7] + tr[5], Lr.normal.z = tr[11] + tr[9], Lr.d = tr[15] + tr[13], Lr.normalize()
      }
      static GetPlanesToRef(rr, Lr) {
        sr.GetNearPlaneToRef(rr, Lr[0]), sr.GetFarPlaneToRef(rr, Lr[1]), sr.GetLeftPlaneToRef(rr, Lr[2]), sr.GetRightPlaneToRef(rr, Lr[3]), sr.GetTopPlaneToRef(rr, Lr[4]), sr.GetBottomPlaneToRef(rr, Lr[5])
      }
      static IsPointInFrustum(rr, Lr) {
        for (let tr = 0; tr < 6; tr++)
          if (Lr[tr].dotCoordinate(rr) < 0) return !1;
        return !0
      }
    }
  },
  39997: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => sr
    });
    var pr = tr(39282);
    class sr {
      constructor(rr, Lr, tr, sr) {
        this.normal = new pr.r(rr, Lr, tr), this.d = sr
      }
      VKr() {
        return [this.normal.x, this.normal.y, this.normal.z, this.d]
      }
      clone() {
        return new sr(this.normal.x, this.normal.y, this.normal.z, this.d)
      }
      getClassName() {
        return "Plane"
      }
      getHashCode() {
        let rr = this.normal.getHashCode();
        return rr = 397 * rr ^ this.d, rr
      }
      normalize() {
        const rr = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
        let Lr = 0;
        return 0 !== rr && (Lr = 1 / rr), this.normal.x *= Lr, this.normal.y *= Lr, this.normal.z *= Lr, this.d *= Lr, this
      }
      transform(rr) {
        const Lr = sr._TmpMatrix;
        rr.invertToRef(Lr);
        const tr = Lr.m,
          pr = this.normal.x,
          Kr = this.normal.y,
          Cr = this.normal.z,
          br = this.d,
          kr = pr * tr[0] + Kr * tr[1] + Cr * tr[2] + br * tr[3],
          Sr = pr * tr[4] + Kr * tr[5] + Cr * tr[6] + br * tr[7],
          Rr = pr * tr[8] + Kr * tr[9] + Cr * tr[10] + br * tr[11],
          Nr = pr * tr[12] + Kr * tr[13] + Cr * tr[14] + br * tr[15];
        return new sr(kr, Sr, Rr, Nr)
      }
      dotCoordinate(rr) {
        return this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z + this.d
      }
      copyFromPoints(rr, Lr, tr) {
        const pr = Lr.x - rr.x,
          sr = Lr.y - rr.y,
          Kr = Lr.z - rr.z,
          Cr = tr.x - rr.x,
          br = tr.y - rr.y,
          kr = tr.z - rr.z,
          Sr = sr * kr - Kr * br,
          Rr = Kr * Cr - pr * kr,
          Nr = pr * br - sr * Cr,
          yr = Math.sqrt(Sr * Sr + Rr * Rr + Nr * Nr);
        let qr;
        return qr = 0 !== yr ? 1 / yr : 0, this.normal.x = Sr * qr, this.normal.y = Rr * qr, this.normal.z = Nr * qr, this.d = -(this.normal.x * rr.x + this.normal.y * rr.y + this.normal.z * rr.z), this
      }
      isFrontFacingTo(rr, Lr) {
        return pr.r.Dot(this.normal, rr) <= Lr
      }
      signedDistanceTo(rr) {
        return pr.r.Dot(rr, this.normal) + this.d
      }
      static FromArray(rr) {
        return new sr(rr[0], rr[1], rr[2], rr[3])
      }
      static FromPoints(rr, Lr, tr) {
        const pr = new sr(0, 0, 0, 0);
        return pr.copyFromPoints(rr, Lr, tr), pr
      }
      static FromPositionAndNormal(rr, Lr) {
        const tr = new sr(0, 0, 0, 0);
        return this.FromPositionAndNormalToRef(rr, Lr, tr)
      }
      static FromPositionAndNormalToRef(rr, Lr, tr) {
        return tr.normal.gJ(Lr), tr.normal.normalize(), tr.d = -rr.dot(tr.normal), tr
      }
      static SignedDistanceToPlaneFromPositionAndNormal(rr, Lr, tr) {
        const sr = -(Lr.x * rr.x + Lr.y * rr.y + Lr.z * rr.z);
        return pr.r.Dot(tr, Lr) + sr
      }
    }
    sr._TmpMatrix = pr.c.Identity()
  },
  41024: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => Kr
    });
    var pr = tr(41029);
    const sr = (rr, Lr, tr) => rr ? rr.getClassName && "Mesh" === rr.getClassName() ? null : !rr.getClassName || "SubMesh" !== rr.getClassName() && "PhysicsBody" !== rr.getClassName() ? rr.clone ? rr.clone() : Array.isArray(rr) ? rr.slice() : tr && "object" === typeof rr ? {
      ...rr
    } : null : rr.clone(Lr) : null;
    class Kr {
      static DeepCopy(rr, Lr, tr, Kr) {
        let Cr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const br = function(rr) {
          const Lr = [];
          do {
            const tr = Object.getOwnPropertyNames(rr);
            for (const rr of tr) - 1 === Lr.indexOf(rr) && Lr.push(rr)
          } while (rr = Object.getPrototypeOf(rr));
          return Lr
        }(rr);
        for (const Sr of br) {
          if ("_" === Sr[0] && (!Kr || -1 === Kr.indexOf(Sr))) continue;
          if (Sr.endsWith("Observable")) continue;
          if (tr && -1 !== tr.indexOf(Sr)) continue;
          const br = rr[Sr],
            Rr = typeof br;
          if ("function" !== Rr) try {
            if ("object" === Rr)
              if (br instanceof Uint8Array) Lr[Sr] = Uint8Array.from(br);
              else if (br instanceof Array) {
              if (Lr[Sr] = [], br.length > 0)
                if ("object" == typeof br[0])
                  for (let rr = 0; rr < br.length; rr++) {
                    const tr = sr(br[rr], Lr, Cr); - 1 === Lr[Sr].indexOf(tr) && Lr[Sr].push(tr)
                  } else Lr[Sr] = br.slice(0)
            } else Lr[Sr] = sr(br, Lr, Cr);
            else Lr[Sr] = br
          } catch (kr) {
            pr.b.Warn(kr.message)
          }
        }
      }
    }
  },
  40150: (rr, Lr, tr) => {
    function pr() {
      return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (rr => {
        const Lr = 16 * Math.random() | 0;
        return ("x" === rr ? Lr : 3 & Lr | 8).toString(16)
      }))
    }
    tr.d(Lr, {
      d: () => pr
    })
  },
  41029: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => pr
    });
    class pr {
      static _CheckLimit(rr, Lr) {
        let tr = pr._LogLimitOutputs[rr];
        return tr ? tr.current++ : (tr = {
          limit: Lr,
          current: 1
        }, pr._LogLimitOutputs[rr] = tr), tr.current <= tr.limit
      }
      static _GenerateLimitMessage(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const tr = pr._LogLimitOutputs[rr];
        if (!tr || !pr.MessageLimitReached) return;
        const sr = this._Levels[Lr];
        tr.current === tr.limit && pr[sr.name](pr.MessageLimitReached.replace(/%LIMIT%/g, "" + tr.limit).replace(/%TYPE%/g, sr.name ?? ""))
      }
      static _AddLogEntry(rr) {
        pr._LogCache = rr + pr._LogCache, pr.OnNewCacheEntry && pr.OnNewCacheEntry(rr)
      }
      static _FormatMessage(rr) {
        const Lr = rr => rr < 10 ? "0" + rr : "" + rr,
          tr = new Date;
        return "[" + Lr(tr.getHours()) + ":" + Lr(tr.getMinutes()) + ":" + Lr(tr.getSeconds()) + "]: " + rr
      }
      static _LogDisabled(rr, Lr) {}
      static _LogEnabled() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lr = arguments.length > 1 ? arguments[1] : void 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        const sr = Array.isArray(Lr) ? Lr[0] : Lr;
        if (void 0 !== tr && !pr._CheckLimit(sr, tr)) return;
        const Kr = pr._FormatMessage(sr),
          Cr = this._Levels[rr],
          br = Array.isArray(Lr) ? Lr.slice(1) : [];
        Cr.logFunc && Cr.logFunc("BJS - " + Kr, ...br);
        const kr = `<div style='color:${Cr.color}'>${Kr}</div><br>`;
        pr._AddLogEntry(kr), pr._GenerateLimitMessage(sr, rr)
      }
      static get LogCache() {
        return pr._LogCache
      }
      static ClearLogCache() {
        pr._LogCache = "", pr._LogLimitOutputs = {}, pr.errorsCount = 0
      }
      static set LogLevels(rr) {
        pr.Log = pr._LogDisabled, pr.Warn = pr._LogDisabled, pr.Error = pr._LogDisabled;
        const Lr = [pr.MessageLogLevel, pr.WarningLogLevel, pr.ErrorLogLevel];
        for (const tr of Lr)
          if ((rr & tr) === tr) {
            const rr = this._Levels[tr];
            pr[rr.name] = pr._LogEnabled.bind(pr, tr)
          }
      }
    }
    pr.NoneLogLevel = 0, pr.MessageLogLevel = 1, pr.WarningLogLevel = 2, pr.ErrorLogLevel = 4, pr.AllLogLevel = 7, pr.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", pr._LogCache = "", pr._LogLimitOutputs = {}, pr._Levels = [{}, {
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
    }], pr.errorsCount = 0, pr.Log = pr._LogEnabled.bind(pr, pr.MessageLogLevel), pr.Warn = pr._LogEnabled.bind(pr, pr.WarningLogLevel), pr.Error = pr._LogEnabled.bind(pr, pr.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);