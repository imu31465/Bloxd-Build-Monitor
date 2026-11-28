export const id = 279;
export const ids = [279];
export const modules = {
  43058: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      i: () => iJ,
      j: () => FJ
    });
    var eJ, sJ = cJ(38615),
      nJ = cJ(38579);
    ! function(JJ) {
      JJ[JJ.CW = 0] = "CW", JJ[JJ.CCW = 1] = "CCW"
    }(eJ || (eJ = {}));
    class WJ {
      static Interpolate(JJ, ZJ, cJ, eJ, sJ) {
        if (0 === JJ) return 0;
        const nJ = 1 - 3 * eJ + 3 * ZJ,
          WJ = 3 * eJ - 6 * ZJ,
          PJ = 3 * ZJ;
        let xJ = JJ;
        for (let FJ = 0; FJ < 5; FJ++) {
          const ZJ = xJ * xJ;
          xJ -= (nJ * (ZJ * xJ) + WJ * ZJ + PJ * xJ - JJ) * (1 / (3 * nJ * ZJ + 2 * WJ * xJ + PJ)), xJ = Math.min(1, Math.max(0, xJ))
        }
        return 3 * Math.pow(1 - xJ, 2) * xJ * cJ + 3 * (1 - xJ) * Math.pow(xJ, 2) * sJ + Math.pow(xJ, 3)
      }
    }
    class PJ {
      constructor(JJ) {
        this._radians = JJ, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(JJ, ZJ) {
        const cJ = ZJ.subtract(JJ),
          eJ = Math.atan2(cJ.y, cJ.x);
        return new PJ(eJ)
      }
      static BetweenTwoVectors(JJ, ZJ) {
        let cJ = JJ.lengthSquared() * ZJ.lengthSquared();
        if (0 === cJ) return new PJ(Math.PI / 2);
        cJ = Math.sqrt(cJ);
        let eJ = JJ.dot(ZJ) / cJ;
        eJ = (0, sJ.Clamp)(eJ, -1, 1);
        const nJ = Math.acos(eJ);
        return new PJ(nJ)
      }
      static FromRadians(JJ) {
        return new PJ(JJ)
      }
      static FromDegrees(JJ) {
        return new PJ(JJ * Math.PI / 180)
      }
    }
    class xJ {
      constructor(JJ, ZJ, cJ) {
        this.startPoint = JJ, this.midPoint = ZJ, this.endPoint = cJ;
        const eJ = Math.pow(ZJ.x, 2) + Math.pow(ZJ.y, 2),
          sJ = (Math.pow(JJ.x, 2) + Math.pow(JJ.y, 2) - eJ) / 2,
          WJ = (eJ - Math.pow(cJ.x, 2) - Math.pow(cJ.y, 2)) / 2,
          xJ = (JJ.x - ZJ.x) * (ZJ.y - cJ.y) - (ZJ.x - cJ.x) * (JJ.y - ZJ.y);
        this.centerPoint = new nJ.n((sJ * (ZJ.y - cJ.y) - WJ * (JJ.y - ZJ.y)) / xJ, ((JJ.x - ZJ.x) * WJ - (ZJ.x - cJ.x) * sJ) / xJ), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = PJ.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const FJ = this.startAngle.degrees();
        let iJ = PJ.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          hJ = PJ.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        iJ - FJ > 180 && (iJ -= 360), iJ - FJ < -180 && (iJ += 360), hJ - iJ > 180 && (hJ -= 360), hJ - iJ < -180 && (hJ += 360), this.orientation = iJ - FJ < 0 ? 0 : 1, this.angle = PJ.FromDegrees(0 === this.orientation ? FJ - hJ : hJ - FJ)
      }
    }
    class FJ {
      constructor(JJ, ZJ) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new nJ.n(JJ, ZJ))
      }
      addLineTo(JJ, ZJ) {
        if (this.closed) return this;
        const cJ = new nJ.n(JJ, ZJ),
          eJ = this._points[this._points.length - 1];
        return this._points.push(cJ), this._length += cJ.subtract(eJ).length(), this
      }
      addArcTo(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const WJ = this._points[this._points.length - 1],
          PJ = new nJ.n(JJ, ZJ),
          FJ = new nJ.n(cJ, eJ),
          iJ = new xJ(WJ, PJ, FJ);
        let hJ = iJ.angle.radians() / sJ;
        0 === iJ.orientation && (hJ *= -1);
        let SJ = iJ.startAngle.radians() + hJ;
        for (let nJ = 0; nJ < sJ; nJ++) {
          const JJ = Math.cos(SJ) * iJ.radius + iJ.centerPoint.x,
            ZJ = Math.sin(SJ) * iJ.radius + iJ.centerPoint.y;
          this.addLineTo(JJ, ZJ), SJ += hJ
        }
        return this
      }
      addQuadraticCurveTo(JJ, ZJ, cJ, eJ) {
        let sJ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const nJ = (JJ, ZJ, cJ, eJ) => (1 - JJ) * (1 - JJ) * ZJ + 2 * JJ * (1 - JJ) * cJ + JJ * JJ * eJ,
          WJ = this._points[this._points.length - 1];
        for (let PJ = 0; PJ <= sJ; PJ++) {
          const xJ = PJ / sJ,
            FJ = nJ(xJ, WJ.x, JJ, cJ),
            iJ = nJ(xJ, WJ.y, ZJ, eJ);
          this.addLineTo(FJ, iJ)
        }
        return this
      }
      addBezierCurveTo(JJ, ZJ, cJ, eJ, sJ, nJ) {
        let WJ = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const PJ = (JJ, ZJ, cJ, eJ, sJ) => (1 - JJ) * (1 - JJ) * (1 - JJ) * ZJ + 3 * JJ * (1 - JJ) * (1 - JJ) * cJ + 3 * JJ * JJ * (1 - JJ) * eJ + JJ * JJ * JJ * sJ,
          xJ = this._points[this._points.length - 1];
        for (let FJ = 0; FJ <= WJ; FJ++) {
          const iJ = FJ / WJ,
            hJ = PJ(iJ, xJ.x, JJ, cJ, sJ),
            SJ = PJ(iJ, xJ.y, ZJ, eJ, nJ);
          this.addLineTo(hJ, SJ)
        }
        return this
      }
      isPointInside(JJ) {
        let ZJ = !1;
        const cJ = this._points.length;
        for (let eJ = cJ - 1, sJ = 0; sJ < cJ; eJ = sJ++) {
          let cJ = this._points[eJ],
            nJ = this._points[sJ],
            WJ = nJ.x - cJ.x,
            PJ = nJ.y - cJ.y;
          if (Math.abs(PJ) > Number.EPSILON) {
            if (PJ < 0 && (cJ = this._points[sJ], WJ = -WJ, nJ = this._points[eJ], PJ = -PJ), JJ.y < cJ.y || JJ.y > nJ.y) continue;
            if (JJ.y === cJ.y && JJ.x === cJ.x) return !0;
            {
              const eJ = PJ * (JJ.x - cJ.x) - WJ * (JJ.y - cJ.y);
              if (0 === eJ) return !0;
              if (eJ < 0) continue;
              ZJ = !ZJ
            }
          } else {
            if (JJ.y !== cJ.y) continue;
            if (nJ.x <= JJ.x && JJ.x <= cJ.x || cJ.x <= JJ.x && JJ.x <= nJ.x) return !0
          }
        }
        return ZJ
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let JJ = this._length;
        if (this.closed) {
          const ZJ = this._points[this._points.length - 1];
          JJ += this._points[0].subtract(ZJ).length()
        }
        return JJ
      }
      area() {
        const JJ = this._points.length;
        let ZJ = 0;
        for (let cJ = JJ - 1, eJ = 0; eJ < JJ; cJ = eJ++) ZJ += this._points[cJ].x * this._points[eJ].y - this._points[eJ].x * this._points[cJ].y;
        return .5 * ZJ
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(JJ) {
        if (JJ < 0 || JJ > 1) return nJ.n.Zero();
        const ZJ = JJ * this.length();
        let cJ = 0;
        for (let eJ = 0; eJ < this._points.length; eJ++) {
          const JJ = (eJ + 1) % this._points.length,
            sJ = this._points[eJ],
            WJ = this._points[JJ].subtract(sJ),
            PJ = WJ.length() + cJ;
          if (ZJ >= cJ && ZJ <= PJ) {
            const JJ = WJ.normalize(),
              eJ = ZJ - cJ;
            return new nJ.n(sJ.x + JJ.x * eJ, sJ.y + JJ.y * eJ)
          }
          cJ = PJ
        }
        return nJ.n.Zero()
      }
      static StartingAt(JJ, ZJ) {
        return new FJ(JJ, ZJ)
      }
    }
    class iJ {
      static CreateQuadraticBezier(JJ, ZJ, cJ, eJ) {
        eJ = eJ > 2 ? eJ : 3;
        const sJ = [],
          WJ = (JJ, ZJ, cJ, eJ) => (1 - JJ) * (1 - JJ) * ZJ + 2 * JJ * (1 - JJ) * cJ + JJ * JJ * eJ;
        for (let PJ = 0; PJ <= eJ; PJ++) sJ.push(new nJ.o(WJ(PJ / eJ, JJ.x, ZJ.x, cJ.x), WJ(PJ / eJ, JJ.y, ZJ.y, cJ.y), WJ(PJ / eJ, JJ.z, ZJ.z, cJ.z)));
        return new iJ(sJ)
      }
      static CreateCubicBezier(JJ, ZJ, cJ, eJ, sJ) {
        sJ = sJ > 3 ? sJ : 4;
        const WJ = [],
          PJ = (JJ, ZJ, cJ, eJ, sJ) => (1 - JJ) * (1 - JJ) * (1 - JJ) * ZJ + 3 * JJ * (1 - JJ) * (1 - JJ) * cJ + 3 * JJ * JJ * (1 - JJ) * eJ + JJ * JJ * JJ * sJ;
        for (let xJ = 0; xJ <= sJ; xJ++) WJ.push(new nJ.o(PJ(xJ / sJ, JJ.x, ZJ.x, cJ.x, eJ.x), PJ(xJ / sJ, JJ.y, ZJ.y, cJ.y, eJ.y), PJ(xJ / sJ, JJ.z, ZJ.z, cJ.z, eJ.z)));
        return new iJ(WJ)
      }
      static CreateHermiteSpline(JJ, ZJ, cJ, eJ, sJ) {
        const WJ = [],
          PJ = 1 / sJ;
        for (let xJ = 0; xJ <= sJ; xJ++) WJ.push(nJ.o.Hermite(JJ, ZJ, cJ, eJ, xJ * PJ));
        return new iJ(WJ)
      }
      static CreateCatmullRomSpline(JJ, ZJ, cJ) {
        const eJ = [],
          sJ = 1 / ZJ;
        let WJ = 0;
        if (cJ) {
          const cJ = JJ.length;
          for (let PJ = 0; PJ < cJ; PJ++) {
            WJ = 0;
            for (let xJ = 0; xJ < ZJ; xJ++) eJ.push(nJ.o.CatmullRom(JJ[PJ % cJ], JJ[(PJ + 1) % cJ], JJ[(PJ + 2) % cJ], JJ[(PJ + 3) % cJ], WJ)), WJ += sJ
          }
          eJ.push(eJ[0])
        } else {
          const cJ = [];
          cJ.push(JJ[0].clone()), cJ.push(...JJ), cJ.push(JJ[JJ.length - 1].clone());
          let PJ = 0;
          for (; PJ < cJ.length - 3; PJ++) {
            WJ = 0;
            for (let JJ = 0; JJ < ZJ; JJ++) eJ.push(nJ.o.CatmullRom(cJ[PJ], cJ[PJ + 1], cJ[PJ + 2], cJ[PJ + 3], WJ)), WJ += sJ
          }
          PJ--, eJ.push(nJ.o.CatmullRom(cJ[PJ], cJ[PJ + 1], cJ[PJ + 2], cJ[PJ + 3], WJ))
        }
        return new iJ(eJ)
      }
      static ArcThru3Points(JJ, ZJ, cJ) {
        let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          sJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          WJ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const PJ = [],
          xJ = ZJ.subtract(JJ),
          FJ = cJ.subtract(ZJ),
          hJ = JJ.subtract(cJ),
          SJ = nJ.o.Cross(xJ, FJ),
          RJ = SJ.length();
        if (RJ < Math.pow(10, -8)) return new iJ(PJ);
        const CJ = xJ.lengthSquared(),
          tJ = FJ.lengthSquared(),
          gJ = hJ.lengthSquared(),
          pJ = SJ.lengthSquared(),
          qJ = .5 * xJ.length() * FJ.length() * hJ.length() / RJ,
          jJ = -.5 * tJ * nJ.o.Dot(xJ, hJ) / pJ,
          IJ = -.5 * gJ * nJ.o.Dot(xJ, FJ) / pJ,
          wJ = -.5 * CJ * nJ.o.Dot(FJ, hJ) / pJ,
          LJ = JJ.scale(jJ).add(ZJ.scale(IJ)).add(cJ.scale(wJ)),
          AJ = JJ.subtract(LJ).normalize(),
          bJ = nJ.o.Cross(SJ, AJ).normalize();
        if (WJ) {
          const ZJ = 2 * Math.PI / eJ;
          for (let JJ = 0; JJ <= 2 * Math.PI; JJ += ZJ) PJ.push(LJ.add(AJ.scale(qJ * Math.cos(JJ)).add(bJ.scale(qJ * Math.sin(JJ)))));
          PJ.push(JJ)
        } else {
          const ZJ = 1 / eJ;
          let nJ, WJ = 0;
          do {
            nJ = LJ.add(AJ.scale(qJ * Math.cos(WJ)).add(bJ.scale(qJ * Math.sin(WJ)))), PJ.push(nJ), WJ += ZJ
          } while (!nJ.equalsWithEpsilon(cJ, qJ * ZJ * 1.1));
          PJ.push(cJ), sJ && PJ.push(JJ)
        }
        return new iJ(PJ)
      }
      constructor(JJ) {
        this._length = 0, this._points = JJ, this._length = this._computeLength(JJ)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (JJ) {
        const ZJ = this._points[this._points.length - 1],
          cJ = this._points.slice(),
          eJ = JJ.getPoints();
        for (let sJ = 1; sJ < eJ.length; sJ++) cJ.push(eJ[sJ].subtract(eJ[0]).add(ZJ));
        return new iJ(cJ)
      }
      _computeLength(JJ) {
        let ZJ = 0;
        for (let cJ = 1; cJ < JJ.length; cJ++) ZJ += JJ[cJ].subtract(JJ[cJ - 1]).length();
        return ZJ
      }
    }
  },
  40249: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ
    });
    var eJ = cJ(40256);
    const sJ = (JJ, ZJ, cJ) => JJ ? JJ.getClassName && "Mesh" === JJ.getClassName() ? null : !JJ.getClassName || "SubMesh" !== JJ.getClassName() && "PhysicsBody" !== JJ.getClassName() ? JJ.clone ? JJ.clone() : Array.isArray(JJ) ? JJ.slice() : cJ && "object" === typeof JJ ? {
      ...JJ
    } : null : JJ.clone(ZJ) : null;
    class nJ {
      static DeepCopy(JJ, ZJ, cJ, nJ) {
        let WJ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const PJ = function(JJ) {
          const ZJ = [];
          do {
            const cJ = Object.getOwnPropertyNames(JJ);
            for (const JJ of cJ) - 1 === ZJ.indexOf(JJ) && ZJ.push(JJ)
          } while (JJ = Object.getPrototypeOf(JJ));
          return ZJ
        }(JJ);
        for (const FJ of PJ) {
          if ("_" === FJ[0] && (!nJ || -1 === nJ.indexOf(FJ))) continue;
          if (FJ.endsWith("Observable")) continue;
          if (cJ && -1 !== cJ.indexOf(FJ)) continue;
          const PJ = JJ[FJ],
            iJ = typeof PJ;
          if ("function" !== iJ) try {
            if ("object" === iJ)
              if (PJ instanceof Uint8Array) ZJ[FJ] = Uint8Array.from(PJ);
              else if (PJ instanceof Array) {
              if (ZJ[FJ] = [], PJ.length > 0)
                if ("object" == typeof PJ[0])
                  for (let JJ = 0; JJ < PJ.length; JJ++) {
                    const cJ = sJ(PJ[JJ], ZJ, WJ); - 1 === ZJ[FJ].indexOf(cJ) && ZJ[FJ].push(cJ)
                  } else ZJ[FJ] = PJ.slice(0)
            } else ZJ[FJ] = sJ(PJ, ZJ, WJ);
            else ZJ[FJ] = PJ
          } catch (xJ) {
            eJ.b.Warn(xJ.message)
          }
        }
      }
    }
  },
  40256: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      static _CheckLimit(JJ, ZJ) {
        let cJ = eJ._LogLimitOutputs[JJ];
        return cJ ? cJ.current++ : (cJ = {
          limit: ZJ,
          current: 1
        }, eJ._LogLimitOutputs[JJ] = cJ), cJ.current <= cJ.limit
      }
      static _GenerateLimitMessage(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const cJ = eJ._LogLimitOutputs[JJ];
        if (!cJ || !eJ.MessageLimitReached) return;
        const sJ = this._Levels[ZJ];
        cJ.current === cJ.limit && eJ[sJ.name](eJ.MessageLimitReached.replace(/%LIMIT%/g, "" + cJ.limit).replace(/%TYPE%/g, sJ.name ?? ""))
      }
      static _AddLogEntry(JJ) {
        eJ._LogCache = JJ + eJ._LogCache, eJ.OnNewCacheEntry && eJ.OnNewCacheEntry(JJ)
      }
      static _FormatMessage(JJ) {
        const ZJ = JJ => JJ < 10 ? "0" + JJ : "" + JJ,
          cJ = new Date;
        return "[" + ZJ(cJ.getHours()) + ":" + ZJ(cJ.getMinutes()) + ":" + ZJ(cJ.getSeconds()) + "]: " + JJ
      }
      static _LogDisabled(JJ, ZJ) {}
      static _LogEnabled() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ZJ = arguments.length > 1 ? arguments[1] : void 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        const sJ = Array.isArray(ZJ) ? ZJ[0] : ZJ;
        if (void 0 !== cJ && !eJ._CheckLimit(sJ, cJ)) return;
        const nJ = eJ._FormatMessage(sJ),
          WJ = this._Levels[JJ],
          PJ = Array.isArray(ZJ) ? ZJ.slice(1) : [];
        WJ.logFunc && WJ.logFunc("BJS - " + nJ, ...PJ);
        const xJ = `<div style='color:${WJ.color}'>${nJ}</div><br>`;
        eJ._AddLogEntry(xJ), eJ._GenerateLimitMessage(sJ, JJ)
      }
      static get LogCache() {
        return eJ._LogCache
      }
      static ClearLogCache() {
        eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ.errorsCount = 0
      }
      static set LogLevels(JJ) {
        eJ.Log = eJ._LogDisabled, eJ.Warn = eJ._LogDisabled, eJ.Error = eJ._LogDisabled;
        const ZJ = [eJ.MessageLogLevel, eJ.WarningLogLevel, eJ.ErrorLogLevel];
        for (const cJ of ZJ)
          if ((JJ & cJ) === cJ) {
            const JJ = this._Levels[cJ];
            eJ[JJ.name] = eJ._LogEnabled.bind(eJ, cJ)
          }
      }
    }
    eJ.NoneLogLevel = 0, eJ.MessageLogLevel = 1, eJ.WarningLogLevel = 2, eJ.ErrorLogLevel = 4, eJ.AllLogLevel = 7, eJ.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", eJ._LogCache = "", eJ._LogLimitOutputs = {}, eJ._Levels = [{}, {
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
    }], eJ.errorsCount = 0, eJ.Log = eJ._LogEnabled.bind(eJ, eJ.MessageLogLevel), eJ.Warn = eJ._LogEnabled.bind(eJ, eJ.WarningLogLevel), eJ.Error = eJ._LogEnabled.bind(eJ, eJ.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);