export const id = 292;
export const ids = [292];
export const modules = {
  44194: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      i: () => ZV,
      m: () => jV
    });
    var tV, pV = PV(40003),
      fV = PV(39969);
    ! function(VV) {
      VV[VV.CW = 0] = "CW", VV[VV.CCW = 1] = "CCW"
    }(tV || (tV = {}));
    class IV {
      static Interpolate(VV, XV, PV, tV, pV) {
        if (0 === VV) return 0;
        const fV = 1 - 3 * tV + 3 * XV,
          IV = 3 * tV - 6 * XV,
          SV = 3 * XV;
        let gV = VV;
        for (let jV = 0; jV < 5; jV++) {
          const XV = gV * gV;
          gV -= (fV * (XV * gV) + IV * XV + SV * gV - VV) * (1 / (3 * fV * XV + 2 * IV * gV + SV)), gV = Math.min(1, Math.max(0, gV))
        }
        return 3 * Math.pow(1 - gV, 2) * gV * PV + 3 * (1 - gV) * Math.pow(gV, 2) * pV + Math.pow(gV, 3)
      }
    }
    class SV {
      constructor(VV) {
        this._radians = VV, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(VV, XV) {
        const PV = XV.subtract(VV),
          tV = Math.atan2(PV.y, PV.x);
        return new SV(tV)
      }
      static BetweenTwoVectors(VV, XV) {
        let PV = VV.lengthSquared() * XV.lengthSquared();
        if (0 === PV) return new SV(Math.PI / 2);
        PV = Math.sqrt(PV);
        let tV = VV.dot(XV) / PV;
        tV = (0, pV.Clamp)(tV, -1, 1);
        const fV = Math.acos(tV);
        return new SV(fV)
      }
      static FromRadians(VV) {
        return new SV(VV)
      }
      static FromDegrees(VV) {
        return new SV(VV * Math.PI / 180)
      }
    }
    class gV {
      constructor(VV, XV, PV) {
        this.startPoint = VV, this.midPoint = XV, this.endPoint = PV;
        const tV = Math.pow(XV.x, 2) + Math.pow(XV.y, 2),
          pV = (Math.pow(VV.x, 2) + Math.pow(VV.y, 2) - tV) / 2,
          IV = (tV - Math.pow(PV.x, 2) - Math.pow(PV.y, 2)) / 2,
          gV = (VV.x - XV.x) * (XV.y - PV.y) - (XV.x - PV.x) * (VV.y - XV.y);
        this.centerPoint = new fV.n((pV * (XV.y - PV.y) - IV * (VV.y - XV.y)) / gV, ((VV.x - XV.x) * IV - (XV.x - PV.x) * pV) / gV), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = SV.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const jV = this.startAngle.degrees();
        let ZV = SV.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          cV = SV.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        ZV - jV > 180 && (ZV -= 360), ZV - jV < -180 && (ZV += 360), cV - ZV > 180 && (cV -= 360), cV - ZV < -180 && (cV += 360), this.orientation = ZV - jV < 0 ? 0 : 1, this.angle = SV.FromDegrees(0 === this.orientation ? jV - cV : cV - jV)
      }
    }
    class jV {
      constructor(VV, XV) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new fV.n(VV, XV))
      }
      addLineTo(VV, XV) {
        if (this.closed) return this;
        const PV = new fV.n(VV, XV),
          tV = this._points[this._points.length - 1];
        return this._points.push(PV), this._length += PV.subtract(tV).length(), this
      }
      addArcTo(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const IV = this._points[this._points.length - 1],
          SV = new fV.n(VV, XV),
          jV = new fV.n(PV, tV),
          ZV = new gV(IV, SV, jV);
        let cV = ZV.angle.radians() / pV;
        0 === ZV.orientation && (cV *= -1);
        let bV = ZV.startAngle.radians() + cV;
        for (let fV = 0; fV < pV; fV++) {
          const VV = Math.cos(bV) * ZV.radius + ZV.centerPoint.x,
            XV = Math.sin(bV) * ZV.radius + ZV.centerPoint.y;
          this.addLineTo(VV, XV), bV += cV
        }
        return this
      }
      addQuadraticCurveTo(VV, XV, PV, tV) {
        let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const fV = (VV, XV, PV, tV) => (1 - VV) * (1 - VV) * XV + 2 * VV * (1 - VV) * PV + VV * VV * tV,
          IV = this._points[this._points.length - 1];
        for (let SV = 0; SV <= pV; SV++) {
          const gV = SV / pV,
            jV = fV(gV, IV.x, VV, PV),
            ZV = fV(gV, IV.y, XV, tV);
          this.addLineTo(jV, ZV)
        }
        return this
      }
      addBezierCurveTo(VV, XV, PV, tV, pV, fV) {
        let IV = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const SV = (VV, XV, PV, tV, pV) => (1 - VV) * (1 - VV) * (1 - VV) * XV + 3 * VV * (1 - VV) * (1 - VV) * PV + 3 * VV * VV * (1 - VV) * tV + VV * VV * VV * pV,
          gV = this._points[this._points.length - 1];
        for (let jV = 0; jV <= IV; jV++) {
          const ZV = jV / IV,
            cV = SV(ZV, gV.x, VV, PV, pV),
            bV = SV(ZV, gV.y, XV, tV, fV);
          this.addLineTo(cV, bV)
        }
        return this
      }
      isPointInside(VV) {
        let XV = !1;
        const PV = this._points.length;
        for (let tV = PV - 1, pV = 0; pV < PV; tV = pV++) {
          let PV = this._points[tV],
            fV = this._points[pV],
            IV = fV.x - PV.x,
            SV = fV.y - PV.y;
          if (Math.abs(SV) > Number.EPSILON) {
            if (SV < 0 && (PV = this._points[pV], IV = -IV, fV = this._points[tV], SV = -SV), VV.y < PV.y || VV.y > fV.y) continue;
            if (VV.y === PV.y && VV.x === PV.x) return !0;
            {
              const tV = SV * (VV.x - PV.x) - IV * (VV.y - PV.y);
              if (0 === tV) return !0;
              if (tV < 0) continue;
              XV = !XV
            }
          } else {
            if (VV.y !== PV.y) continue;
            if (fV.x <= VV.x && VV.x <= PV.x || PV.x <= VV.x && VV.x <= fV.x) return !0
          }
        }
        return XV
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let VV = this._length;
        if (this.closed) {
          const XV = this._points[this._points.length - 1];
          VV += this._points[0].subtract(XV).length()
        }
        return VV
      }
      area() {
        const VV = this._points.length;
        let XV = 0;
        for (let PV = VV - 1, tV = 0; tV < VV; PV = tV++) XV += this._points[PV].x * this._points[tV].y - this._points[tV].x * this._points[PV].y;
        return .5 * XV
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(VV) {
        if (VV < 0 || VV > 1) return fV.n.Zero();
        const XV = VV * this.length();
        let PV = 0;
        for (let tV = 0; tV < this._points.length; tV++) {
          const VV = (tV + 1) % this._points.length,
            pV = this._points[tV],
            IV = this._points[VV].subtract(pV),
            SV = IV.length() + PV;
          if (XV >= PV && XV <= SV) {
            const VV = IV.normalize(),
              tV = XV - PV;
            return new fV.n(pV.x + VV.x * tV, pV.y + VV.y * tV)
          }
          PV = SV
        }
        return fV.n.Zero()
      }
      static StartingAt(VV, XV) {
        return new jV(VV, XV)
      }
    }
    class ZV {
      static CreateQuadraticBezier(VV, XV, PV, tV) {
        tV = tV > 2 ? tV : 3;
        const pV = [],
          IV = (VV, XV, PV, tV) => (1 - VV) * (1 - VV) * XV + 2 * VV * (1 - VV) * PV + VV * VV * tV;
        for (let SV = 0; SV <= tV; SV++) pV.push(new fV.o(IV(SV / tV, VV.x, XV.x, PV.x), IV(SV / tV, VV.y, XV.y, PV.y), IV(SV / tV, VV.z, XV.z, PV.z)));
        return new ZV(pV)
      }
      static CreateCubicBezier(VV, XV, PV, tV, pV) {
        pV = pV > 3 ? pV : 4;
        const IV = [],
          SV = (VV, XV, PV, tV, pV) => (1 - VV) * (1 - VV) * (1 - VV) * XV + 3 * VV * (1 - VV) * (1 - VV) * PV + 3 * VV * VV * (1 - VV) * tV + VV * VV * VV * pV;
        for (let gV = 0; gV <= pV; gV++) IV.push(new fV.o(SV(gV / pV, VV.x, XV.x, PV.x, tV.x), SV(gV / pV, VV.y, XV.y, PV.y, tV.y), SV(gV / pV, VV.z, XV.z, PV.z, tV.z)));
        return new ZV(IV)
      }
      static CreateHermiteSpline(VV, XV, PV, tV, pV) {
        const IV = [],
          SV = 1 / pV;
        for (let gV = 0; gV <= pV; gV++) IV.push(fV.o.Hermite(VV, XV, PV, tV, gV * SV));
        return new ZV(IV)
      }
      static CreateCatmullRomSpline(VV, XV, PV) {
        const tV = [],
          pV = 1 / XV;
        let IV = 0;
        if (PV) {
          const PV = VV.length;
          for (let SV = 0; SV < PV; SV++) {
            IV = 0;
            for (let gV = 0; gV < XV; gV++) tV.push(fV.o.CatmullRom(VV[SV % PV], VV[(SV + 1) % PV], VV[(SV + 2) % PV], VV[(SV + 3) % PV], IV)), IV += pV
          }
          tV.push(tV[0])
        } else {
          const PV = [];
          PV.push(VV[0].clone()), PV.push(...VV), PV.push(VV[VV.length - 1].clone());
          let SV = 0;
          for (; SV < PV.length - 3; SV++) {
            IV = 0;
            for (let VV = 0; VV < XV; VV++) tV.push(fV.o.CatmullRom(PV[SV], PV[SV + 1], PV[SV + 2], PV[SV + 3], IV)), IV += pV
          }
          SV--, tV.push(fV.o.CatmullRom(PV[SV], PV[SV + 1], PV[SV + 2], PV[SV + 3], IV))
        }
        return new ZV(tV)
      }
      static ArcThru3Points(VV, XV, PV) {
        let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          pV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          IV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const SV = [],
          gV = XV.subtract(VV),
          jV = PV.subtract(XV),
          cV = VV.subtract(PV),
          bV = fV.o.Cross(gV, jV),
          kV = bV.length();
        if (kV < Math.pow(10, -8)) return new ZV(SV);
        const LV = gV.lengthSquared(),
          TV = jV.lengthSquared(),
          wV = cV.lengthSquared(),
          nV = bV.lengthSquared(),
          eV = .5 * gV.length() * jV.length() * cV.length() / kV,
          sV = -.5 * TV * fV.o.Dot(gV, cV) / nV,
          YV = -.5 * wV * fV.o.Dot(gV, jV) / nV,
          UV = -.5 * LV * fV.o.Dot(jV, cV) / nV,
          CV = VV.scale(sV).add(XV.scale(YV)).add(PV.scale(UV)),
          lV = VV.subtract(CV).normalize(),
          EV = fV.o.Cross(bV, lV).normalize();
        if (IV) {
          const XV = 2 * Math.PI / tV;
          for (let VV = 0; VV <= 2 * Math.PI; VV += XV) SV.push(CV.add(lV.scale(eV * Math.cos(VV)).add(EV.scale(eV * Math.sin(VV)))));
          SV.push(VV)
        } else {
          const XV = 1 / tV;
          let fV, IV = 0;
          do {
            fV = CV.add(lV.scale(eV * Math.cos(IV)).add(EV.scale(eV * Math.sin(IV)))), SV.push(fV), IV += XV
          } while (!fV.equalsWithEpsilon(PV, eV * XV * 1.1));
          SV.push(PV), pV && SV.push(VV)
        }
        return new ZV(SV)
      }
      constructor(VV) {
        this._length = 0, this._points = VV, this._length = this._computeLength(VV)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (VV) {
        const XV = this._points[this._points.length - 1],
          PV = this._points.slice(),
          tV = VV.getPoints();
        for (let pV = 1; pV < tV.length; pV++) PV.push(tV[pV].subtract(tV[0]).add(XV));
        return new ZV(PV)
      }
      _computeLength(VV) {
        let XV = 0;
        for (let PV = 1; PV < VV.length; PV++) XV += VV[PV].subtract(VV[PV - 1]).length();
        return XV
      }
    }
  },
  41663: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(41666);
    const pV = (VV, XV, PV) => VV ? VV.getClassName && "Mesh" === VV.getClassName() ? null : !VV.getClassName || "SubMesh" !== VV.getClassName() && "PhysicsBody" !== VV.getClassName() ? VV.clone ? VV.clone() : Array.isArray(VV) ? VV.slice() : PV && "object" === typeof VV ? {
      ...VV
    } : null : VV.clone(XV) : null;
    class fV {
      static DeepCopy(VV, XV, PV, fV) {
        let IV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const SV = function(VV) {
          const XV = [];
          do {
            const PV = Object.getOwnPropertyNames(VV);
            for (const VV of PV) - 1 === XV.indexOf(VV) && XV.push(VV)
          } while (VV = Object.getPrototypeOf(VV));
          return XV
        }(VV);
        for (const jV of SV) {
          if ("_" === jV[0] && (!fV || -1 === fV.indexOf(jV))) continue;
          if (jV.endsWith("Observable")) continue;
          if (PV && -1 !== PV.indexOf(jV)) continue;
          const SV = VV[jV],
            ZV = typeof SV;
          if ("function" !== ZV) try {
            if ("object" === ZV)
              if (SV instanceof Uint8Array) XV[jV] = Uint8Array.from(SV);
              else if (SV instanceof Array) {
              if (XV[jV] = [], SV.length > 0)
                if ("object" == typeof SV[0])
                  for (let VV = 0; VV < SV.length; VV++) {
                    const PV = pV(SV[VV], XV, IV); - 1 === XV[jV].indexOf(PV) && XV[jV].push(PV)
                  } else XV[jV] = SV.slice(0)
            } else XV[jV] = pV(SV, XV, IV);
            else XV[jV] = SV
          } catch (gV) {
            tV.d.Warn(gV.message)
          }
        }
      }
    }
  },
  41666: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => tV
    });
    class tV {
      static _CheckLimit(VV, XV) {
        let PV = tV._LogLimitOutputs[VV];
        return PV ? PV.current++ : (PV = {
          limit: XV,
          current: 1
        }, tV._LogLimitOutputs[VV] = PV), PV.current <= PV.limit
      }
      static _GenerateLimitMessage(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const PV = tV._LogLimitOutputs[VV];
        if (!PV || !tV.MessageLimitReached) return;
        const pV = this._Levels[XV];
        PV.current === PV.limit && tV[pV.name](tV.MessageLimitReached.replace(/%LIMIT%/g, "" + PV.limit).replace(/%TYPE%/g, pV.name ?? ""))
      }
      static _AddLogEntry(VV) {
        tV._LogCache = VV + tV._LogCache, tV.OnNewCacheEntry && tV.OnNewCacheEntry(VV)
      }
      static _FormatMessage(VV) {
        const XV = VV => VV < 10 ? "0" + VV : "" + VV,
          PV = new Date;
        return "[" + XV(PV.getHours()) + ":" + XV(PV.getMinutes()) + ":" + XV(PV.getSeconds()) + "]: " + VV
      }
      static _LogDisabled(VV, XV) {}
      static _LogEnabled() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          XV = arguments.length > 1 ? arguments[1] : void 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        const pV = Array.isArray(XV) ? XV[0] : XV;
        if (void 0 !== PV && !tV._CheckLimit(pV, PV)) return;
        const fV = tV._FormatMessage(pV),
          IV = this._Levels[VV],
          SV = Array.isArray(XV) ? XV.slice(1) : [];
        IV.logFunc && IV.logFunc("BJS - " + fV, ...SV);
        const gV = `<div style='color:${IV.color}'>${fV}</div><br>`;
        tV._AddLogEntry(gV), tV._GenerateLimitMessage(pV, VV)
      }
      static get LogCache() {
        return tV._LogCache
      }
      static ClearLogCache() {
        tV._LogCache = "", tV._LogLimitOutputs = {}, tV.errorsCount = 0
      }
      static set LogLevels(VV) {
        tV.Log = tV._LogDisabled, tV.Warn = tV._LogDisabled, tV.Error = tV._LogDisabled;
        const XV = [tV.MessageLogLevel, tV.WarningLogLevel, tV.ErrorLogLevel];
        for (const PV of XV)
          if ((VV & PV) === PV) {
            const VV = this._Levels[PV];
            tV[VV.name] = tV._LogEnabled.bind(tV, PV)
          }
      }
    }
    tV.NoneLogLevel = 0, tV.MessageLogLevel = 1, tV.WarningLogLevel = 2, tV.ErrorLogLevel = 4, tV.AllLogLevel = 7, tV.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tV._LogCache = "", tV._LogLimitOutputs = {}, tV._Levels = [{}, {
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
    }], tV.errorsCount = 0, tV.Log = tV._LogEnabled.bind(tV, tV.MessageLogLevel), tV.Warn = tV._LogEnabled.bind(tV, tV.WarningLogLevel), tV.Error = tV._LogEnabled.bind(tV, tV.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);