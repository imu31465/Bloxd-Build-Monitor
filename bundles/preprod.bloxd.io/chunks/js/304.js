export const id = 304;
export const ids = [304];
export const modules = {
  44864: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      e: () => AU,
      g: () => dU
    });
    var tU, aU = FU(40429),
      gU = FU(40401);
    ! function(UU) {
      UU[UU.CW = 0] = "CW", UU[UU.CCW = 1] = "CCW"
    }(tU || (tU = {}));
    class pU {
      static Interpolate(UU, uU, FU, tU, aU) {
        if (0 === UU) return 0;
        const gU = 1 - 3 * tU + 3 * uU,
          pU = 3 * tU - 6 * uU,
          nU = 3 * uU;
        let NU = UU;
        for (let dU = 0; dU < 5; dU++) {
          const uU = NU * NU;
          NU -= (gU * (uU * NU) + pU * uU + nU * NU - UU) * (1 / (3 * gU * uU + 2 * pU * NU + nU)), NU = Math.min(1, Math.max(0, NU))
        }
        return 3 * Math.pow(1 - NU, 2) * NU * FU + 3 * (1 - NU) * Math.pow(NU, 2) * aU + Math.pow(NU, 3)
      }
    }
    class nU {
      constructor(UU) {
        this._radians = UU, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(UU, uU) {
        const FU = uU.subtract(UU),
          tU = Math.atan2(FU.y, FU.x);
        return new nU(tU)
      }
      static BetweenTwoVectors(UU, uU) {
        let FU = UU.lengthSquared() * uU.lengthSquared();
        if (0 === FU) return new nU(Math.PI / 2);
        FU = Math.sqrt(FU);
        let tU = UU.dot(uU) / FU;
        tU = (0, aU.Clamp)(tU, -1, 1);
        const gU = Math.acos(tU);
        return new nU(gU)
      }
      static FromRadians(UU) {
        return new nU(UU)
      }
      static FromDegrees(UU) {
        return new nU(UU * Math.PI / 180)
      }
    }
    class NU {
      constructor(UU, uU, FU) {
        this.startPoint = UU, this.midPoint = uU, this.endPoint = FU;
        const tU = Math.pow(uU.x, 2) + Math.pow(uU.y, 2),
          aU = (Math.pow(UU.x, 2) + Math.pow(UU.y, 2) - tU) / 2,
          pU = (tU - Math.pow(FU.x, 2) - Math.pow(FU.y, 2)) / 2,
          NU = (UU.x - uU.x) * (uU.y - FU.y) - (uU.x - FU.x) * (UU.y - uU.y);
        this.centerPoint = new gU.n((aU * (uU.y - FU.y) - pU * (UU.y - uU.y)) / NU, ((UU.x - uU.x) * pU - (uU.x - FU.x) * aU) / NU), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = nU.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const dU = this.startAngle.degrees();
        let AU = nU.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          oU = nU.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        AU - dU > 180 && (AU -= 360), AU - dU < -180 && (AU += 360), oU - AU > 180 && (oU -= 360), oU - AU < -180 && (oU += 360), this.orientation = AU - dU < 0 ? 0 : 1, this.angle = nU.FromDegrees(0 === this.orientation ? dU - oU : oU - dU)
      }
    }
    class dU {
      constructor(UU, uU) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new gU.n(UU, uU))
      }
      addLineTo(UU, uU) {
        if (this.closed) return this;
        const FU = new gU.n(UU, uU),
          tU = this._points[this._points.length - 1];
        return this._points.push(FU), this._length += FU.subtract(tU).length(), this
      }
      addArcTo(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const pU = this._points[this._points.length - 1],
          nU = new gU.n(UU, uU),
          dU = new gU.n(FU, tU),
          AU = new NU(pU, nU, dU);
        let oU = AU.angle.radians() / aU;
        0 === AU.orientation && (oU *= -1);
        let WU = AU.startAngle.radians() + oU;
        for (let gU = 0; gU < aU; gU++) {
          const UU = Math.cos(WU) * AU.radius + AU.centerPoint.x,
            uU = Math.sin(WU) * AU.radius + AU.centerPoint.y;
          this.addLineTo(UU, uU), WU += oU
        }
        return this
      }
      addQuadraticCurveTo(UU, uU, FU, tU) {
        let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const gU = (UU, uU, FU, tU) => (1 - UU) * (1 - UU) * uU + 2 * UU * (1 - UU) * FU + UU * UU * tU,
          pU = this._points[this._points.length - 1];
        for (let nU = 0; nU <= aU; nU++) {
          const NU = nU / aU,
            dU = gU(NU, pU.x, UU, FU),
            AU = gU(NU, pU.y, uU, tU);
          this.addLineTo(dU, AU)
        }
        return this
      }
      addBezierCurveTo(UU, uU, FU, tU, aU, gU) {
        let pU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const nU = (UU, uU, FU, tU, aU) => (1 - UU) * (1 - UU) * (1 - UU) * uU + 3 * UU * (1 - UU) * (1 - UU) * FU + 3 * UU * UU * (1 - UU) * tU + UU * UU * UU * aU,
          NU = this._points[this._points.length - 1];
        for (let dU = 0; dU <= pU; dU++) {
          const AU = dU / pU,
            oU = nU(AU, NU.x, UU, FU, aU),
            WU = nU(AU, NU.y, uU, tU, gU);
          this.addLineTo(oU, WU)
        }
        return this
      }
      isPointInside(UU) {
        let uU = !1;
        const FU = this._points.length;
        for (let tU = FU - 1, aU = 0; aU < FU; tU = aU++) {
          let FU = this._points[tU],
            gU = this._points[aU],
            pU = gU.x - FU.x,
            nU = gU.y - FU.y;
          if (Math.abs(nU) > Number.EPSILON) {
            if (nU < 0 && (FU = this._points[aU], pU = -pU, gU = this._points[tU], nU = -nU), UU.y < FU.y || UU.y > gU.y) continue;
            if (UU.y === FU.y && UU.x === FU.x) return !0;
            {
              const tU = nU * (UU.x - FU.x) - pU * (UU.y - FU.y);
              if (0 === tU) return !0;
              if (tU < 0) continue;
              uU = !uU
            }
          } else {
            if (UU.y !== FU.y) continue;
            if (gU.x <= UU.x && UU.x <= FU.x || FU.x <= UU.x && UU.x <= gU.x) return !0
          }
        }
        return uU
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let UU = this._length;
        if (this.closed) {
          const uU = this._points[this._points.length - 1];
          UU += this._points[0].subtract(uU).length()
        }
        return UU
      }
      area() {
        const UU = this._points.length;
        let uU = 0;
        for (let FU = UU - 1, tU = 0; tU < UU; FU = tU++) uU += this._points[FU].x * this._points[tU].y - this._points[tU].x * this._points[FU].y;
        return .5 * uU
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(UU) {
        if (UU < 0 || UU > 1) return gU.n.Zero();
        const uU = UU * this.length();
        let FU = 0;
        for (let tU = 0; tU < this._points.length; tU++) {
          const UU = (tU + 1) % this._points.length,
            aU = this._points[tU],
            pU = this._points[UU].subtract(aU),
            nU = pU.length() + FU;
          if (uU >= FU && uU <= nU) {
            const UU = pU.normalize(),
              tU = uU - FU;
            return new gU.n(aU.x + UU.x * tU, aU.y + UU.y * tU)
          }
          FU = nU
        }
        return gU.n.Zero()
      }
      static StartingAt(UU, uU) {
        return new dU(UU, uU)
      }
    }
    class AU {
      static CreateQuadraticBezier(UU, uU, FU, tU) {
        tU = tU > 2 ? tU : 3;
        const aU = [],
          pU = (UU, uU, FU, tU) => (1 - UU) * (1 - UU) * uU + 2 * UU * (1 - UU) * FU + UU * UU * tU;
        for (let nU = 0; nU <= tU; nU++) aU.push(new gU.p(pU(nU / tU, UU.x, uU.x, FU.x), pU(nU / tU, UU.y, uU.y, FU.y), pU(nU / tU, UU.z, uU.z, FU.z)));
        return new AU(aU)
      }
      static CreateCubicBezier(UU, uU, FU, tU, aU) {
        aU = aU > 3 ? aU : 4;
        const pU = [],
          nU = (UU, uU, FU, tU, aU) => (1 - UU) * (1 - UU) * (1 - UU) * uU + 3 * UU * (1 - UU) * (1 - UU) * FU + 3 * UU * UU * (1 - UU) * tU + UU * UU * UU * aU;
        for (let NU = 0; NU <= aU; NU++) pU.push(new gU.p(nU(NU / aU, UU.x, uU.x, FU.x, tU.x), nU(NU / aU, UU.y, uU.y, FU.y, tU.y), nU(NU / aU, UU.z, uU.z, FU.z, tU.z)));
        return new AU(pU)
      }
      static CreateHermiteSpline(UU, uU, FU, tU, aU) {
        const pU = [],
          nU = 1 / aU;
        for (let NU = 0; NU <= aU; NU++) pU.push(gU.p.Hermite(UU, uU, FU, tU, NU * nU));
        return new AU(pU)
      }
      static CreateCatmullRomSpline(UU, uU, FU) {
        const tU = [],
          aU = 1 / uU;
        let pU = 0;
        if (FU) {
          const FU = UU.length;
          for (let nU = 0; nU < FU; nU++) {
            pU = 0;
            for (let NU = 0; NU < uU; NU++) tU.push(gU.p.CatmullRom(UU[nU % FU], UU[(nU + 1) % FU], UU[(nU + 2) % FU], UU[(nU + 3) % FU], pU)), pU += aU
          }
          tU.push(tU[0])
        } else {
          const FU = [];
          FU.push(UU[0].clone()), FU.push(...UU), FU.push(UU[UU.length - 1].clone());
          let nU = 0;
          for (; nU < FU.length - 3; nU++) {
            pU = 0;
            for (let UU = 0; UU < uU; UU++) tU.push(gU.p.CatmullRom(FU[nU], FU[nU + 1], FU[nU + 2], FU[nU + 3], pU)), pU += aU
          }
          nU--, tU.push(gU.p.CatmullRom(FU[nU], FU[nU + 1], FU[nU + 2], FU[nU + 3], pU))
        }
        return new AU(tU)
      }
      static ArcThru3Points(UU, uU, FU) {
        let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          pU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const nU = [],
          NU = uU.subtract(UU),
          dU = FU.subtract(uU),
          oU = UU.subtract(FU),
          WU = gU.p.Cross(NU, dU),
          KU = WU.length();
        if (KU < Math.pow(10, -8)) return new AU(nU);
        const xU = NU.lengthSquared(),
          LU = dU.lengthSquared(),
          eU = oU.lengthSquared(),
          bU = WU.lengthSquared(),
          qU = .5 * NU.length() * dU.length() * oU.length() / KU,
          CU = -.5 * LU * gU.p.Dot(NU, oU) / bU,
          vU = -.5 * eU * gU.p.Dot(NU, dU) / bU,
          iU = -.5 * xU * gU.p.Dot(dU, oU) / bU,
          sU = UU.scale(CU).add(uU.scale(vU)).add(FU.scale(iU)),
          GU = UU.subtract(sU).normalize(),
          PU = gU.p.Cross(WU, GU).normalize();
        if (pU) {
          const uU = 2 * Math.PI / tU;
          for (let UU = 0; UU <= 2 * Math.PI; UU += uU) nU.push(sU.add(GU.scale(qU * Math.cos(UU)).add(PU.scale(qU * Math.sin(UU)))));
          nU.push(UU)
        } else {
          const uU = 1 / tU;
          let gU, pU = 0;
          do {
            gU = sU.add(GU.scale(qU * Math.cos(pU)).add(PU.scale(qU * Math.sin(pU)))), nU.push(gU), pU += uU
          } while (!gU.equalsWithEpsilon(FU, qU * uU * 1.1));
          nU.push(FU), aU && nU.push(UU)
        }
        return new AU(nU)
      }
      constructor(UU) {
        this._length = 0, this._points = UU, this._length = this._computeLength(UU)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (UU) {
        const uU = this._points[this._points.length - 1],
          FU = this._points.slice(),
          tU = UU.getPoints();
        for (let aU = 1; aU < tU.length; aU++) FU.push(tU[aU].subtract(tU[0]).add(uU));
        return new AU(FU)
      }
      _computeLength(UU) {
        let uU = 0;
        for (let FU = 1; FU < UU.length; FU++) uU += UU[FU].subtract(UU[FU - 1]).length();
        return uU
      }
    }
  },
  42042: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(42047);
    const aU = (UU, uU, FU) => UU ? UU.getClassName && "Mesh" === UU.getClassName() ? null : !UU.getClassName || "SubMesh" !== UU.getClassName() && "PhysicsBody" !== UU.getClassName() ? UU.clone ? UU.clone() : Array.isArray(UU) ? UU.slice() : FU && "object" === typeof UU ? {
      ...UU
    } : null : UU.clone(uU) : null;
    class gU {
      static DeepCopy(UU, uU, FU, gU) {
        let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const nU = function(UU) {
          const uU = [];
          do {
            const FU = Object.getOwnPropertyNames(UU);
            for (const UU of FU) - 1 === uU.indexOf(UU) && uU.push(UU)
          } while (UU = Object.getPrototypeOf(UU));
          return uU
        }(UU);
        for (const dU of nU) {
          if ("_" === dU[0] && (!gU || -1 === gU.indexOf(dU))) continue;
          if (dU.endsWith("Observable")) continue;
          if (FU && -1 !== FU.indexOf(dU)) continue;
          const nU = UU[dU],
            AU = typeof nU;
          if ("function" !== AU) try {
            if ("object" === AU)
              if (nU instanceof Uint8Array) uU[dU] = Uint8Array.from(nU);
              else if (nU instanceof Array) {
              if (uU[dU] = [], nU.length > 0)
                if ("object" == typeof nU[0])
                  for (let UU = 0; UU < nU.length; UU++) {
                    const FU = aU(nU[UU], uU, pU); - 1 === uU[dU].indexOf(FU) && uU[dU].push(FU)
                  } else uU[dU] = nU.slice(0)
            } else uU[dU] = aU(nU, uU, pU);
            else uU[dU] = nU
          } catch (NU) {
            tU.c.Warn(NU.message)
          }
        }
      }
    }
  },
  42047: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => tU
    });
    class tU {
      static _CheckLimit(UU, uU) {
        let FU = tU._LogLimitOutputs[UU];
        return FU ? FU.current++ : (FU = {
          limit: uU,
          current: 1
        }, tU._LogLimitOutputs[UU] = FU), FU.current <= FU.limit
      }
      static _GenerateLimitMessage(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const FU = tU._LogLimitOutputs[UU];
        if (!FU || !tU.MessageLimitReached) return;
        const aU = this._Levels[uU];
        FU.current === FU.limit && tU[aU.name](tU.MessageLimitReached.replace(/%LIMIT%/g, "" + FU.limit).replace(/%TYPE%/g, aU.name ?? ""))
      }
      static _AddLogEntry(UU) {
        tU._LogCache = UU + tU._LogCache, tU.OnNewCacheEntry && tU.OnNewCacheEntry(UU)
      }
      static _FormatMessage(UU) {
        const uU = UU => UU < 10 ? "0" + UU : "" + UU,
          FU = new Date;
        return "[" + uU(FU.getHours()) + ":" + uU(FU.getMinutes()) + ":" + uU(FU.getSeconds()) + "]: " + UU
      }
      static _LogDisabled(UU, uU) {}
      static _LogEnabled() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          uU = arguments.length > 1 ? arguments[1] : void 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        const aU = Array.isArray(uU) ? uU[0] : uU;
        if (void 0 !== FU && !tU._CheckLimit(aU, FU)) return;
        const gU = tU._FormatMessage(aU),
          pU = this._Levels[UU],
          nU = Array.isArray(uU) ? uU.slice(1) : [];
        pU.logFunc && pU.logFunc("BJS - " + gU, ...nU);
        const NU = `<div style='color:${pU.color}'>${gU}</div><br>`;
        tU._AddLogEntry(NU), tU._GenerateLimitMessage(aU, UU)
      }
      static get LogCache() {
        return tU._LogCache
      }
      static ClearLogCache() {
        tU._LogCache = "", tU._LogLimitOutputs = {}, tU.errorsCount = 0
      }
      static set LogLevels(UU) {
        tU.Log = tU._LogDisabled, tU.Warn = tU._LogDisabled, tU.Error = tU._LogDisabled;
        const uU = [tU.MessageLogLevel, tU.WarningLogLevel, tU.ErrorLogLevel];
        for (const FU of uU)
          if ((UU & FU) === FU) {
            const UU = this._Levels[FU];
            tU[UU.name] = tU._LogEnabled.bind(tU, FU)
          }
      }
    }
    tU.NoneLogLevel = 0, tU.MessageLogLevel = 1, tU.WarningLogLevel = 2, tU.ErrorLogLevel = 4, tU.AllLogLevel = 7, tU.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tU._LogCache = "", tU._LogLimitOutputs = {}, tU._Levels = [{}, {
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
    }], tU.errorsCount = 0, tU.Log = tU._LogEnabled.bind(tU, tU.MessageLogLevel), tU.Warn = tU._LogEnabled.bind(tU, tU.WarningLogLevel), tU.Error = tU._LogEnabled.bind(tU, tU.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);