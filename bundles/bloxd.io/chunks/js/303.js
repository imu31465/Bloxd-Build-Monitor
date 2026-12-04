export const id = 303;
export const ids = [303];
export const modules = {
  44461: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      e: () => rF,
      g: () => oF
    });
    var KF, sF = IF(40104),
      AF = IF(40071);
    ! function(FF) {
      FF[FF.CW = 0] = "CW", FF[FF.CCW = 1] = "CCW"
    }(KF || (KF = {}));
    class uF {
      static Interpolate(FF, cF, IF, KF, sF) {
        if (0 === FF) return 0;
        const AF = 1 - 3 * KF + 3 * cF,
          uF = 3 * KF - 6 * cF,
          iF = 3 * cF;
        let bF = FF;
        for (let oF = 0; oF < 5; oF++) {
          const cF = bF * bF;
          bF -= (AF * (cF * bF) + uF * cF + iF * bF - FF) * (1 / (3 * AF * cF + 2 * uF * bF + iF)), bF = Math.min(1, Math.max(0, bF))
        }
        return 3 * Math.pow(1 - bF, 2) * bF * IF + 3 * (1 - bF) * Math.pow(bF, 2) * sF + Math.pow(bF, 3)
      }
    }
    class iF {
      constructor(FF) {
        this._radians = FF, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(FF, cF) {
        const IF = cF.subtract(FF),
          KF = Math.atan2(IF.y, IF.x);
        return new iF(KF)
      }
      static BetweenTwoVectors(FF, cF) {
        let IF = FF.lengthSquared() * cF.lengthSquared();
        if (0 === IF) return new iF(Math.PI / 2);
        IF = Math.sqrt(IF);
        let KF = FF.dot(cF) / IF;
        KF = (0, sF.Clamp)(KF, -1, 1);
        const AF = Math.acos(KF);
        return new iF(AF)
      }
      static FromRadians(FF) {
        return new iF(FF)
      }
      static FromDegrees(FF) {
        return new iF(FF * Math.PI / 180)
      }
    }
    class bF {
      constructor(FF, cF, IF) {
        this.startPoint = FF, this.midPoint = cF, this.endPoint = IF;
        const KF = Math.pow(cF.x, 2) + Math.pow(cF.y, 2),
          sF = (Math.pow(FF.x, 2) + Math.pow(FF.y, 2) - KF) / 2,
          uF = (KF - Math.pow(IF.x, 2) - Math.pow(IF.y, 2)) / 2,
          bF = (FF.x - cF.x) * (cF.y - IF.y) - (cF.x - IF.x) * (FF.y - cF.y);
        this.centerPoint = new AF.n((sF * (cF.y - IF.y) - uF * (FF.y - cF.y)) / bF, ((FF.x - cF.x) * uF - (cF.x - IF.x) * sF) / bF), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = iF.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const oF = this.startAngle.degrees();
        let rF = iF.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          GF = iF.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        rF - oF > 180 && (rF -= 360), rF - oF < -180 && (rF += 360), GF - rF > 180 && (GF -= 360), GF - rF < -180 && (GF += 360), this.orientation = rF - oF < 0 ? 0 : 1, this.angle = iF.FromDegrees(0 === this.orientation ? oF - GF : GF - oF)
      }
    }
    class oF {
      constructor(FF, cF) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new AF.n(FF, cF))
      }
      addLineTo(FF, cF) {
        if (this.closed) return this;
        const IF = new AF.n(FF, cF),
          KF = this._points[this._points.length - 1];
        return this._points.push(IF), this._length += IF.subtract(KF).length(), this
      }
      addArcTo(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const uF = this._points[this._points.length - 1],
          iF = new AF.n(FF, cF),
          oF = new AF.n(IF, KF),
          rF = new bF(uF, iF, oF);
        let GF = rF.angle.radians() / sF;
        0 === rF.orientation && (GF *= -1);
        let kF = rF.startAngle.radians() + GF;
        for (let AF = 0; AF < sF; AF++) {
          const FF = Math.cos(kF) * rF.radius + rF.centerPoint.x,
            cF = Math.sin(kF) * rF.radius + rF.centerPoint.y;
          this.addLineTo(FF, cF), kF += GF
        }
        return this
      }
      addQuadraticCurveTo(FF, cF, IF, KF) {
        let sF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const AF = (FF, cF, IF, KF) => (1 - FF) * (1 - FF) * cF + 2 * FF * (1 - FF) * IF + FF * FF * KF,
          uF = this._points[this._points.length - 1];
        for (let iF = 0; iF <= sF; iF++) {
          const bF = iF / sF,
            oF = AF(bF, uF.x, FF, IF),
            rF = AF(bF, uF.y, cF, KF);
          this.addLineTo(oF, rF)
        }
        return this
      }
      addBezierCurveTo(FF, cF, IF, KF, sF, AF) {
        let uF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const iF = (FF, cF, IF, KF, sF) => (1 - FF) * (1 - FF) * (1 - FF) * cF + 3 * FF * (1 - FF) * (1 - FF) * IF + 3 * FF * FF * (1 - FF) * KF + FF * FF * FF * sF,
          bF = this._points[this._points.length - 1];
        for (let oF = 0; oF <= uF; oF++) {
          const rF = oF / uF,
            GF = iF(rF, bF.x, FF, IF, sF),
            kF = iF(rF, bF.y, cF, KF, AF);
          this.addLineTo(GF, kF)
        }
        return this
      }
      isPointInside(FF) {
        let cF = !1;
        const IF = this._points.length;
        for (let KF = IF - 1, sF = 0; sF < IF; KF = sF++) {
          let IF = this._points[KF],
            AF = this._points[sF],
            uF = AF.x - IF.x,
            iF = AF.y - IF.y;
          if (Math.abs(iF) > Number.EPSILON) {
            if (iF < 0 && (IF = this._points[sF], uF = -uF, AF = this._points[KF], iF = -iF), FF.y < IF.y || FF.y > AF.y) continue;
            if (FF.y === IF.y && FF.x === IF.x) return !0;
            {
              const KF = iF * (FF.x - IF.x) - uF * (FF.y - IF.y);
              if (0 === KF) return !0;
              if (KF < 0) continue;
              cF = !cF
            }
          } else {
            if (FF.y !== IF.y) continue;
            if (AF.x <= FF.x && FF.x <= IF.x || IF.x <= FF.x && FF.x <= AF.x) return !0
          }
        }
        return cF
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let FF = this._length;
        if (this.closed) {
          const cF = this._points[this._points.length - 1];
          FF += this._points[0].subtract(cF).length()
        }
        return FF
      }
      area() {
        const FF = this._points.length;
        let cF = 0;
        for (let IF = FF - 1, KF = 0; KF < FF; IF = KF++) cF += this._points[IF].x * this._points[KF].y - this._points[KF].x * this._points[IF].y;
        return .5 * cF
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(FF) {
        if (FF < 0 || FF > 1) return AF.n.Zero();
        const cF = FF * this.length();
        let IF = 0;
        for (let KF = 0; KF < this._points.length; KF++) {
          const FF = (KF + 1) % this._points.length,
            sF = this._points[KF],
            uF = this._points[FF].subtract(sF),
            iF = uF.length() + IF;
          if (cF >= IF && cF <= iF) {
            const FF = uF.normalize(),
              KF = cF - IF;
            return new AF.n(sF.x + FF.x * KF, sF.y + FF.y * KF)
          }
          IF = iF
        }
        return AF.n.Zero()
      }
      static StartingAt(FF, cF) {
        return new oF(FF, cF)
      }
    }
    class rF {
      static CreateQuadraticBezier(FF, cF, IF, KF) {
        KF = KF > 2 ? KF : 3;
        const sF = [],
          uF = (FF, cF, IF, KF) => (1 - FF) * (1 - FF) * cF + 2 * FF * (1 - FF) * IF + FF * FF * KF;
        for (let iF = 0; iF <= KF; iF++) sF.push(new AF.o(uF(iF / KF, FF.x, cF.x, IF.x), uF(iF / KF, FF.y, cF.y, IF.y), uF(iF / KF, FF.z, cF.z, IF.z)));
        return new rF(sF)
      }
      static CreateCubicBezier(FF, cF, IF, KF, sF) {
        sF = sF > 3 ? sF : 4;
        const uF = [],
          iF = (FF, cF, IF, KF, sF) => (1 - FF) * (1 - FF) * (1 - FF) * cF + 3 * FF * (1 - FF) * (1 - FF) * IF + 3 * FF * FF * (1 - FF) * KF + FF * FF * FF * sF;
        for (let bF = 0; bF <= sF; bF++) uF.push(new AF.o(iF(bF / sF, FF.x, cF.x, IF.x, KF.x), iF(bF / sF, FF.y, cF.y, IF.y, KF.y), iF(bF / sF, FF.z, cF.z, IF.z, KF.z)));
        return new rF(uF)
      }
      static CreateHermiteSpline(FF, cF, IF, KF, sF) {
        const uF = [],
          iF = 1 / sF;
        for (let bF = 0; bF <= sF; bF++) uF.push(AF.o.Hermite(FF, cF, IF, KF, bF * iF));
        return new rF(uF)
      }
      static CreateCatmullRomSpline(FF, cF, IF) {
        const KF = [],
          sF = 1 / cF;
        let uF = 0;
        if (IF) {
          const IF = FF.length;
          for (let iF = 0; iF < IF; iF++) {
            uF = 0;
            for (let bF = 0; bF < cF; bF++) KF.push(AF.o.CatmullRom(FF[iF % IF], FF[(iF + 1) % IF], FF[(iF + 2) % IF], FF[(iF + 3) % IF], uF)), uF += sF
          }
          KF.push(KF[0])
        } else {
          const IF = [];
          IF.push(FF[0].clone()), IF.push(...FF), IF.push(FF[FF.length - 1].clone());
          let iF = 0;
          for (; iF < IF.length - 3; iF++) {
            uF = 0;
            for (let FF = 0; FF < cF; FF++) KF.push(AF.o.CatmullRom(IF[iF], IF[iF + 1], IF[iF + 2], IF[iF + 3], uF)), uF += sF
          }
          iF--, KF.push(AF.o.CatmullRom(IF[iF], IF[iF + 1], IF[iF + 2], IF[iF + 3], uF))
        }
        return new rF(KF)
      }
      static ArcThru3Points(FF, cF, IF) {
        let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          sF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          uF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const iF = [],
          bF = cF.subtract(FF),
          oF = IF.subtract(cF),
          GF = FF.subtract(IF),
          kF = AF.o.Cross(bF, oF),
          QF = kF.length();
        if (QF < Math.pow(10, -8)) return new rF(iF);
        const YF = bF.lengthSquared(),
          zF = oF.lengthSquared(),
          BF = GF.lengthSquared(),
          JF = kF.lengthSquared(),
          SF = .5 * bF.length() * oF.length() * GF.length() / QF,
          VF = -.5 * zF * AF.o.Dot(bF, GF) / JF,
          tF = -.5 * BF * AF.o.Dot(bF, oF) / JF,
          RF = -.5 * YF * AF.o.Dot(oF, GF) / JF,
          pF = FF.scale(VF).add(cF.scale(tF)).add(IF.scale(RF)),
          fF = FF.subtract(pF).normalize(),
          MF = AF.o.Cross(kF, fF).normalize();
        if (uF) {
          const cF = 2 * Math.PI / KF;
          for (let FF = 0; FF <= 2 * Math.PI; FF += cF) iF.push(pF.add(fF.scale(SF * Math.cos(FF)).add(MF.scale(SF * Math.sin(FF)))));
          iF.push(FF)
        } else {
          const cF = 1 / KF;
          let AF, uF = 0;
          do {
            AF = pF.add(fF.scale(SF * Math.cos(uF)).add(MF.scale(SF * Math.sin(uF)))), iF.push(AF), uF += cF
          } while (!AF.equalsWithEpsilon(IF, SF * cF * 1.1));
          iF.push(IF), sF && iF.push(FF)
        }
        return new rF(iF)
      }
      constructor(FF) {
        this._length = 0, this._points = FF, this._length = this._computeLength(FF)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (FF) {
        const cF = this._points[this._points.length - 1],
          IF = this._points.slice(),
          KF = FF.getPoints();
        for (let sF = 1; sF < KF.length; sF++) IF.push(KF[sF].subtract(KF[0]).add(cF));
        return new rF(IF)
      }
      _computeLength(FF) {
        let cF = 0;
        for (let IF = 1; IF < FF.length; IF++) cF += FF[IF].subtract(FF[IF - 1]).length();
        return cF
      }
    }
  },
  41713: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => AF
    });
    var KF = IF(41720);
    const sF = (FF, cF, IF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : IF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(cF) : null;
    class AF {
      static DeepCopy(FF, cF, IF, AF) {
        let uF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const iF = function(FF) {
          const cF = [];
          do {
            const IF = Object.getOwnPropertyNames(FF);
            for (const FF of IF) - 1 === cF.indexOf(FF) && cF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return cF
        }(FF);
        for (const oF of iF) {
          if ("_" === oF[0] && (!AF || -1 === AF.indexOf(oF))) continue;
          if (oF.endsWith("Observable")) continue;
          if (IF && -1 !== IF.indexOf(oF)) continue;
          const iF = FF[oF],
            rF = typeof iF;
          if ("function" !== rF) try {
            if ("object" === rF)
              if (iF instanceof Uint8Array) cF[oF] = Uint8Array.from(iF);
              else if (iF instanceof Array) {
              if (cF[oF] = [], iF.length > 0)
                if ("object" == typeof iF[0])
                  for (let FF = 0; FF < iF.length; FF++) {
                    const IF = sF(iF[FF], cF, uF); - 1 === cF[oF].indexOf(IF) && cF[oF].push(IF)
                  } else cF[oF] = iF.slice(0)
            } else cF[oF] = sF(iF, cF, uF);
            else cF[oF] = iF
          } catch (bF) {
            KF.e.Warn(bF.message)
          }
        }
      }
    }
  },
  41720: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => KF
    });
    class KF {
      static _CheckLimit(FF, cF) {
        let IF = KF._LogLimitOutputs[FF];
        return IF ? IF.current++ : (IF = {
          limit: cF,
          current: 1
        }, KF._LogLimitOutputs[FF] = IF), IF.current <= IF.limit
      }
      static _GenerateLimitMessage(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const IF = KF._LogLimitOutputs[FF];
        if (!IF || !KF.MessageLimitReached) return;
        const sF = this._Levels[cF];
        IF.current === IF.limit && KF[sF.name](KF.MessageLimitReached.replace(/%LIMIT%/g, "" + IF.limit).replace(/%TYPE%/g, sF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        KF._LogCache = FF + KF._LogCache, KF.OnNewCacheEntry && KF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const cF = FF => FF < 10 ? "0" + FF : "" + FF,
          IF = new Date;
        return "[" + cF(IF.getHours()) + ":" + cF(IF.getMinutes()) + ":" + cF(IF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, cF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          cF = arguments.length > 1 ? arguments[1] : void 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        const sF = Array.isArray(cF) ? cF[0] : cF;
        if (void 0 !== IF && !KF._CheckLimit(sF, IF)) return;
        const AF = KF._FormatMessage(sF),
          uF = this._Levels[FF],
          iF = Array.isArray(cF) ? cF.slice(1) : [];
        uF.logFunc && uF.logFunc("BJS - " + AF, ...iF);
        const bF = `<div style='color:${uF.color}'>${AF}</div><br>`;
        KF._AddLogEntry(bF), KF._GenerateLimitMessage(sF, FF)
      }
      static get LogCache() {
        return KF._LogCache
      }
      static ClearLogCache() {
        KF._LogCache = "", KF._LogLimitOutputs = {}, KF.errorsCount = 0
      }
      static set LogLevels(FF) {
        KF.Log = KF._LogDisabled, KF.Warn = KF._LogDisabled, KF.Error = KF._LogDisabled;
        const cF = [KF.MessageLogLevel, KF.WarningLogLevel, KF.ErrorLogLevel];
        for (const IF of cF)
          if ((FF & IF) === IF) {
            const FF = this._Levels[IF];
            KF[FF.name] = KF._LogEnabled.bind(KF, IF)
          }
      }
    }
    KF.NoneLogLevel = 0, KF.MessageLogLevel = 1, KF.WarningLogLevel = 2, KF.ErrorLogLevel = 4, KF.AllLogLevel = 7, KF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", KF._LogCache = "", KF._LogLimitOutputs = {}, KF._Levels = [{}, {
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
    }], KF.errorsCount = 0, KF.Log = KF._LogEnabled.bind(KF, KF.MessageLogLevel), KF.Warn = KF._LogEnabled.bind(KF, KF.WarningLogLevel), KF.Error = KF._LogEnabled.bind(KF, KF.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);