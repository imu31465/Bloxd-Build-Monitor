export const id = 279;
export const ids = [279];
export const modules = {
  43105: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      d: () => cX,
      f: () => LX
    });
    var fX, aX = CX(38584),
      nX = CX(38547);
    ! function(XX) {
      XX[XX.CW = 0] = "CW", XX[XX.CCW = 1] = "CCW"
    }(fX || (fX = {}));
    class AX {
      static Interpolate(XX, RX, CX, fX, aX) {
        if (0 === XX) return 0;
        const nX = 1 - 3 * fX + 3 * RX,
          AX = 3 * fX - 6 * RX,
          oX = 3 * RX;
        let iX = XX;
        for (let LX = 0; LX < 5; LX++) {
          const RX = iX * iX;
          iX -= (nX * (RX * iX) + AX * RX + oX * iX - XX) * (1 / (3 * nX * RX + 2 * AX * iX + oX)), iX = Math.min(1, Math.max(0, iX))
        }
        return 3 * Math.pow(1 - iX, 2) * iX * CX + 3 * (1 - iX) * Math.pow(iX, 2) * aX + Math.pow(iX, 3)
      }
    }
    class oX {
      constructor(XX) {
        this._radians = XX, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(XX, RX) {
        const CX = RX.subtract(XX),
          fX = Math.atan2(CX.y, CX.x);
        return new oX(fX)
      }
      static BetweenTwoVectors(XX, RX) {
        let CX = XX.lengthSquared() * RX.lengthSquared();
        if (0 === CX) return new oX(Math.PI / 2);
        CX = Math.sqrt(CX);
        let fX = XX.dot(RX) / CX;
        fX = (0, aX.Clamp)(fX, -1, 1);
        const nX = Math.acos(fX);
        return new oX(nX)
      }
      static FromRadians(XX) {
        return new oX(XX)
      }
      static FromDegrees(XX) {
        return new oX(XX * Math.PI / 180)
      }
    }
    class iX {
      constructor(XX, RX, CX) {
        this.startPoint = XX, this.midPoint = RX, this.endPoint = CX;
        const fX = Math.pow(RX.x, 2) + Math.pow(RX.y, 2),
          aX = (Math.pow(XX.x, 2) + Math.pow(XX.y, 2) - fX) / 2,
          AX = (fX - Math.pow(CX.x, 2) - Math.pow(CX.y, 2)) / 2,
          iX = (XX.x - RX.x) * (RX.y - CX.y) - (RX.x - CX.x) * (XX.y - RX.y);
        this.centerPoint = new nX.n((aX * (RX.y - CX.y) - AX * (XX.y - RX.y)) / iX, ((XX.x - RX.x) * AX - (RX.x - CX.x) * aX) / iX), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = oX.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const LX = this.startAngle.degrees();
        let cX = oX.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          dX = oX.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        cX - LX > 180 && (cX -= 360), cX - LX < -180 && (cX += 360), dX - cX > 180 && (dX -= 360), dX - cX < -180 && (dX += 360), this.orientation = cX - LX < 0 ? 0 : 1, this.angle = oX.FromDegrees(0 === this.orientation ? LX - dX : dX - LX)
      }
    }
    class LX {
      constructor(XX, RX) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new nX.n(XX, RX))
      }
      addLineTo(XX, RX) {
        if (this.closed) return this;
        const CX = new nX.n(XX, RX),
          fX = this._points[this._points.length - 1];
        return this._points.push(CX), this._length += CX.subtract(fX).length(), this
      }
      addArcTo(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const AX = this._points[this._points.length - 1],
          oX = new nX.n(XX, RX),
          LX = new nX.n(CX, fX),
          cX = new iX(AX, oX, LX);
        let dX = cX.angle.radians() / aX;
        0 === cX.orientation && (dX *= -1);
        let hX = cX.startAngle.radians() + dX;
        for (let nX = 0; nX < aX; nX++) {
          const XX = Math.cos(hX) * cX.radius + cX.centerPoint.x,
            RX = Math.sin(hX) * cX.radius + cX.centerPoint.y;
          this.addLineTo(XX, RX), hX += dX
        }
        return this
      }
      addQuadraticCurveTo(XX, RX, CX, fX) {
        let aX = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const nX = (XX, RX, CX, fX) => (1 - XX) * (1 - XX) * RX + 2 * XX * (1 - XX) * CX + XX * XX * fX,
          AX = this._points[this._points.length - 1];
        for (let oX = 0; oX <= aX; oX++) {
          const iX = oX / aX,
            LX = nX(iX, AX.x, XX, CX),
            cX = nX(iX, AX.y, RX, fX);
          this.addLineTo(LX, cX)
        }
        return this
      }
      addBezierCurveTo(XX, RX, CX, fX, aX, nX) {
        let AX = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const oX = (XX, RX, CX, fX, aX) => (1 - XX) * (1 - XX) * (1 - XX) * RX + 3 * XX * (1 - XX) * (1 - XX) * CX + 3 * XX * XX * (1 - XX) * fX + XX * XX * XX * aX,
          iX = this._points[this._points.length - 1];
        for (let LX = 0; LX <= AX; LX++) {
          const cX = LX / AX,
            dX = oX(cX, iX.x, XX, CX, aX),
            hX = oX(cX, iX.y, RX, fX, nX);
          this.addLineTo(dX, hX)
        }
        return this
      }
      isPointInside(XX) {
        let RX = !1;
        const CX = this._points.length;
        for (let fX = CX - 1, aX = 0; aX < CX; fX = aX++) {
          let CX = this._points[fX],
            nX = this._points[aX],
            AX = nX.x - CX.x,
            oX = nX.y - CX.y;
          if (Math.abs(oX) > Number.EPSILON) {
            if (oX < 0 && (CX = this._points[aX], AX = -AX, nX = this._points[fX], oX = -oX), XX.y < CX.y || XX.y > nX.y) continue;
            if (XX.y === CX.y && XX.x === CX.x) return !0;
            {
              const fX = oX * (XX.x - CX.x) - AX * (XX.y - CX.y);
              if (0 === fX) return !0;
              if (fX < 0) continue;
              RX = !RX
            }
          } else {
            if (XX.y !== CX.y) continue;
            if (nX.x <= XX.x && XX.x <= CX.x || CX.x <= XX.x && XX.x <= nX.x) return !0
          }
        }
        return RX
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let XX = this._length;
        if (this.closed) {
          const RX = this._points[this._points.length - 1];
          XX += this._points[0].subtract(RX).length()
        }
        return XX
      }
      area() {
        const XX = this._points.length;
        let RX = 0;
        for (let CX = XX - 1, fX = 0; fX < XX; CX = fX++) RX += this._points[CX].x * this._points[fX].y - this._points[fX].x * this._points[CX].y;
        return .5 * RX
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(XX) {
        if (XX < 0 || XX > 1) return nX.n.Zero();
        const RX = XX * this.length();
        let CX = 0;
        for (let fX = 0; fX < this._points.length; fX++) {
          const XX = (fX + 1) % this._points.length,
            aX = this._points[fX],
            AX = this._points[XX].subtract(aX),
            oX = AX.length() + CX;
          if (RX >= CX && RX <= oX) {
            const XX = AX.normalize(),
              fX = RX - CX;
            return new nX.n(aX.x + XX.x * fX, aX.y + XX.y * fX)
          }
          CX = oX
        }
        return nX.n.Zero()
      }
      static StartingAt(XX, RX) {
        return new LX(XX, RX)
      }
    }
    class cX {
      static CreateQuadraticBezier(XX, RX, CX, fX) {
        fX = fX > 2 ? fX : 3;
        const aX = [],
          AX = (XX, RX, CX, fX) => (1 - XX) * (1 - XX) * RX + 2 * XX * (1 - XX) * CX + XX * XX * fX;
        for (let oX = 0; oX <= fX; oX++) aX.push(new nX.r(AX(oX / fX, XX.x, RX.x, CX.x), AX(oX / fX, XX.y, RX.y, CX.y), AX(oX / fX, XX.z, RX.z, CX.z)));
        return new cX(aX)
      }
      static CreateCubicBezier(XX, RX, CX, fX, aX) {
        aX = aX > 3 ? aX : 4;
        const AX = [],
          oX = (XX, RX, CX, fX, aX) => (1 - XX) * (1 - XX) * (1 - XX) * RX + 3 * XX * (1 - XX) * (1 - XX) * CX + 3 * XX * XX * (1 - XX) * fX + XX * XX * XX * aX;
        for (let iX = 0; iX <= aX; iX++) AX.push(new nX.r(oX(iX / aX, XX.x, RX.x, CX.x, fX.x), oX(iX / aX, XX.y, RX.y, CX.y, fX.y), oX(iX / aX, XX.z, RX.z, CX.z, fX.z)));
        return new cX(AX)
      }
      static CreateHermiteSpline(XX, RX, CX, fX, aX) {
        const AX = [],
          oX = 1 / aX;
        for (let iX = 0; iX <= aX; iX++) AX.push(nX.r.Hermite(XX, RX, CX, fX, iX * oX));
        return new cX(AX)
      }
      static CreateCatmullRomSpline(XX, RX, CX) {
        const fX = [],
          aX = 1 / RX;
        let AX = 0;
        if (CX) {
          const CX = XX.length;
          for (let oX = 0; oX < CX; oX++) {
            AX = 0;
            for (let iX = 0; iX < RX; iX++) fX.push(nX.r.CatmullRom(XX[oX % CX], XX[(oX + 1) % CX], XX[(oX + 2) % CX], XX[(oX + 3) % CX], AX)), AX += aX
          }
          fX.push(fX[0])
        } else {
          const CX = [];
          CX.push(XX[0].clone()), CX.push(...XX), CX.push(XX[XX.length - 1].clone());
          let oX = 0;
          for (; oX < CX.length - 3; oX++) {
            AX = 0;
            for (let XX = 0; XX < RX; XX++) fX.push(nX.r.CatmullRom(CX[oX], CX[oX + 1], CX[oX + 2], CX[oX + 3], AX)), AX += aX
          }
          oX--, fX.push(nX.r.CatmullRom(CX[oX], CX[oX + 1], CX[oX + 2], CX[oX + 3], AX))
        }
        return new cX(fX)
      }
      static ArcThru3Points(XX, RX, CX) {
        let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          aX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          AX = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const oX = [],
          iX = RX.subtract(XX),
          LX = CX.subtract(RX),
          dX = XX.subtract(CX),
          hX = nX.r.Cross(iX, LX),
          PX = hX.length();
        if (PX < Math.pow(10, -8)) return new cX(oX);
        const GX = iX.lengthSquared(),
          NX = LX.lengthSquared(),
          eX = dX.lengthSquared(),
          bX = hX.lengthSquared(),
          QX = .5 * iX.length() * LX.length() * dX.length() / PX,
          TX = -.5 * NX * nX.r.Dot(iX, dX) / bX,
          uX = -.5 * eX * nX.r.Dot(iX, LX) / bX,
          jX = -.5 * GX * nX.r.Dot(LX, dX) / bX,
          SX = XX.scale(TX).add(RX.scale(uX)).add(CX.scale(jX)),
          zX = XX.subtract(SX).normalize(),
          WX = nX.r.Cross(hX, zX).normalize();
        if (AX) {
          const RX = 2 * Math.PI / fX;
          for (let XX = 0; XX <= 2 * Math.PI; XX += RX) oX.push(SX.add(zX.scale(QX * Math.cos(XX)).add(WX.scale(QX * Math.sin(XX)))));
          oX.push(XX)
        } else {
          const RX = 1 / fX;
          let nX, AX = 0;
          do {
            nX = SX.add(zX.scale(QX * Math.cos(AX)).add(WX.scale(QX * Math.sin(AX)))), oX.push(nX), AX += RX
          } while (!nX.equalsWithEpsilon(CX, QX * RX * 1.1));
          oX.push(CX), aX && oX.push(XX)
        }
        return new cX(oX)
      }
      constructor(XX) {
        this._length = 0, this._points = XX, this._length = this._computeLength(XX)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (XX) {
        const RX = this._points[this._points.length - 1],
          CX = this._points.slice(),
          fX = XX.getPoints();
        for (let aX = 1; aX < fX.length; aX++) CX.push(fX[aX].subtract(fX[0]).add(RX));
        return new cX(CX)
      }
      _computeLength(XX) {
        let RX = 0;
        for (let CX = 1; CX < XX.length; CX++) RX += XX[CX].subtract(XX[CX - 1]).length();
        return RX
      }
    }
  },
  40274: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX
    });
    var fX = CX(40278);
    const aX = (XX, RX, CX) => XX ? XX.getClassName && "Mesh" === XX.getClassName() ? null : !XX.getClassName || "SubMesh" !== XX.getClassName() && "PhysicsBody" !== XX.getClassName() ? XX.clone ? XX.clone() : Array.isArray(XX) ? XX.slice() : CX && "object" === typeof XX ? {
      ...XX
    } : null : XX.clone(RX) : null;
    class nX {
      static DeepCopy(XX, RX, CX, nX) {
        let AX = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const oX = function(XX) {
          const RX = [];
          do {
            const CX = Object.getOwnPropertyNames(XX);
            for (const XX of CX) - 1 === RX.indexOf(XX) && RX.push(XX)
          } while (XX = Object.getPrototypeOf(XX));
          return RX
        }(XX);
        for (const LX of oX) {
          if ("_" === LX[0] && (!nX || -1 === nX.indexOf(LX))) continue;
          if (LX.endsWith("Observable")) continue;
          if (CX && -1 !== CX.indexOf(LX)) continue;
          const oX = XX[LX],
            cX = typeof oX;
          if ("function" !== cX) try {
            if ("object" === cX)
              if (oX instanceof Uint8Array) RX[LX] = Uint8Array.from(oX);
              else if (oX instanceof Array) {
              if (RX[LX] = [], oX.length > 0)
                if ("object" == typeof oX[0])
                  for (let XX = 0; XX < oX.length; XX++) {
                    const CX = aX(oX[XX], RX, AX); - 1 === RX[LX].indexOf(CX) && RX[LX].push(CX)
                  } else RX[LX] = oX.slice(0)
            } else RX[LX] = aX(oX, RX, AX);
            else RX[LX] = oX
          } catch (iX) {
            fX.e.Warn(iX.message)
          }
        }
      }
    }
  },
  40278: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => fX
    });
    class fX {
      static _CheckLimit(XX, RX) {
        let CX = fX._LogLimitOutputs[XX];
        return CX ? CX.current++ : (CX = {
          limit: RX,
          current: 1
        }, fX._LogLimitOutputs[XX] = CX), CX.current <= CX.limit
      }
      static _GenerateLimitMessage(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const CX = fX._LogLimitOutputs[XX];
        if (!CX || !fX.MessageLimitReached) return;
        const aX = this._Levels[RX];
        CX.current === CX.limit && fX[aX.name](fX.MessageLimitReached.replace(/%LIMIT%/g, "" + CX.limit).replace(/%TYPE%/g, aX.name ?? ""))
      }
      static _AddLogEntry(XX) {
        fX._LogCache = XX + fX._LogCache, fX.OnNewCacheEntry && fX.OnNewCacheEntry(XX)
      }
      static _FormatMessage(XX) {
        const RX = XX => XX < 10 ? "0" + XX : "" + XX,
          CX = new Date;
        return "[" + RX(CX.getHours()) + ":" + RX(CX.getMinutes()) + ":" + RX(CX.getSeconds()) + "]: " + XX
      }
      static _LogDisabled(XX, RX) {}
      static _LogEnabled() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          RX = arguments.length > 1 ? arguments[1] : void 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        const aX = Array.isArray(RX) ? RX[0] : RX;
        if (void 0 !== CX && !fX._CheckLimit(aX, CX)) return;
        const nX = fX._FormatMessage(aX),
          AX = this._Levels[XX],
          oX = Array.isArray(RX) ? RX.slice(1) : [];
        AX.logFunc && AX.logFunc("BJS - " + nX, ...oX);
        const iX = `<div style='color:${AX.color}'>${nX}</div><br>`;
        fX._AddLogEntry(iX), fX._GenerateLimitMessage(aX, XX)
      }
      static get LogCache() {
        return fX._LogCache
      }
      static ClearLogCache() {
        fX._LogCache = "", fX._LogLimitOutputs = {}, fX.errorsCount = 0
      }
      static set LogLevels(XX) {
        fX.Log = fX._LogDisabled, fX.Warn = fX._LogDisabled, fX.Error = fX._LogDisabled;
        const RX = [fX.MessageLogLevel, fX.WarningLogLevel, fX.ErrorLogLevel];
        for (const CX of RX)
          if ((XX & CX) === CX) {
            const XX = this._Levels[CX];
            fX[XX.name] = fX._LogEnabled.bind(fX, CX)
          }
      }
    }
    fX.NoneLogLevel = 0, fX.MessageLogLevel = 1, fX.WarningLogLevel = 2, fX.ErrorLogLevel = 4, fX.AllLogLevel = 7, fX.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fX._LogCache = "", fX._LogLimitOutputs = {}, fX._Levels = [{}, {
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
    }], fX.errorsCount = 0, fX.Log = fX._LogEnabled.bind(fX, fX.MessageLogLevel), fX.Warn = fX._LogEnabled.bind(fX, fX.WarningLogLevel), fX.Error = fX._LogEnabled.bind(fX, fX.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);