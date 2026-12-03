export const id = 304;
export const ids = [304];
export const modules = {
  44695: (II, RI, sI) => {
    sI.d(RI, {
      e: () => eI,
      g: () => lI,
      k: () => OI
    });
    var WI, QI = sI(40271),
      TI = sI(40244);
    ! function(II) {
      II[II.CW = 0] = "CW", II[II.CCW = 1] = "CCW"
    }(WI || (WI = {}));
    class eI {
      static Interpolate(II, RI, sI, WI, QI) {
        if (0 === II) return 0;
        const TI = 1 - 3 * WI + 3 * RI,
          eI = 3 * WI - 6 * RI,
          gI = 3 * RI;
        let MI = II;
        for (let OI = 0; OI < 5; OI++) {
          const RI = MI * MI;
          MI -= (TI * (RI * MI) + eI * RI + gI * MI - II) * (1 / (3 * TI * RI + 2 * eI * MI + gI)), MI = Math.min(1, Math.max(0, MI))
        }
        return 3 * Math.pow(1 - MI, 2) * MI * sI + 3 * (1 - MI) * Math.pow(MI, 2) * QI + Math.pow(MI, 3)
      }
    }
    class gI {
      constructor(II) {
        this._radians = II, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(II, RI) {
        const sI = RI.subtract(II),
          WI = Math.atan2(sI.y, sI.x);
        return new gI(WI)
      }
      static BetweenTwoVectors(II, RI) {
        let sI = II.lengthSquared() * RI.lengthSquared();
        if (0 === sI) return new gI(Math.PI / 2);
        sI = Math.sqrt(sI);
        let WI = II.dot(RI) / sI;
        WI = (0, QI.Clamp)(WI, -1, 1);
        const TI = Math.acos(WI);
        return new gI(TI)
      }
      static FromRadians(II) {
        return new gI(II)
      }
      static FromDegrees(II) {
        return new gI(II * Math.PI / 180)
      }
    }
    class MI {
      constructor(II, RI, sI) {
        this.startPoint = II, this.midPoint = RI, this.endPoint = sI;
        const WI = Math.pow(RI.x, 2) + Math.pow(RI.y, 2),
          QI = (Math.pow(II.x, 2) + Math.pow(II.y, 2) - WI) / 2,
          eI = (WI - Math.pow(sI.x, 2) - Math.pow(sI.y, 2)) / 2,
          MI = (II.x - RI.x) * (RI.y - sI.y) - (RI.x - sI.x) * (II.y - RI.y);
        this.centerPoint = new TI.j((QI * (RI.y - sI.y) - eI * (II.y - RI.y)) / MI, ((II.x - RI.x) * eI - (RI.x - sI.x) * QI) / MI), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = gI.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const OI = this.startAngle.degrees();
        let lI = gI.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          AI = gI.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        lI - OI > 180 && (lI -= 360), lI - OI < -180 && (lI += 360), AI - lI > 180 && (AI -= 360), AI - lI < -180 && (AI += 360), this.orientation = lI - OI < 0 ? 0 : 1, this.angle = gI.FromDegrees(0 === this.orientation ? OI - AI : AI - OI)
      }
    }
    class OI {
      constructor(II, RI) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new TI.j(II, RI))
      }
      addLineTo(II, RI) {
        if (this.closed) return this;
        const sI = new TI.j(II, RI),
          WI = this._points[this._points.length - 1];
        return this._points.push(sI), this._length += sI.subtract(WI).length(), this
      }
      addArcTo(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const eI = this._points[this._points.length - 1],
          gI = new TI.j(II, RI),
          OI = new TI.j(sI, WI),
          lI = new MI(eI, gI, OI);
        let AI = lI.angle.radians() / QI;
        0 === lI.orientation && (AI *= -1);
        let cI = lI.startAngle.radians() + AI;
        for (let TI = 0; TI < QI; TI++) {
          const II = Math.cos(cI) * lI.radius + lI.centerPoint.x,
            RI = Math.sin(cI) * lI.radius + lI.centerPoint.y;
          this.addLineTo(II, RI), cI += AI
        }
        return this
      }
      addQuadraticCurveTo(II, RI, sI, WI) {
        let QI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const TI = (II, RI, sI, WI) => (1 - II) * (1 - II) * RI + 2 * II * (1 - II) * sI + II * II * WI,
          eI = this._points[this._points.length - 1];
        for (let gI = 0; gI <= QI; gI++) {
          const MI = gI / QI,
            OI = TI(MI, eI.x, II, sI),
            lI = TI(MI, eI.y, RI, WI);
          this.addLineTo(OI, lI)
        }
        return this
      }
      addBezierCurveTo(II, RI, sI, WI, QI, TI) {
        let eI = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const gI = (II, RI, sI, WI, QI) => (1 - II) * (1 - II) * (1 - II) * RI + 3 * II * (1 - II) * (1 - II) * sI + 3 * II * II * (1 - II) * WI + II * II * II * QI,
          MI = this._points[this._points.length - 1];
        for (let OI = 0; OI <= eI; OI++) {
          const lI = OI / eI,
            AI = gI(lI, MI.x, II, sI, QI),
            cI = gI(lI, MI.y, RI, WI, TI);
          this.addLineTo(AI, cI)
        }
        return this
      }
      isPointInside(II) {
        let RI = !1;
        const sI = this._points.length;
        for (let WI = sI - 1, QI = 0; QI < sI; WI = QI++) {
          let sI = this._points[WI],
            TI = this._points[QI],
            eI = TI.x - sI.x,
            gI = TI.y - sI.y;
          if (Math.abs(gI) > Number.EPSILON) {
            if (gI < 0 && (sI = this._points[QI], eI = -eI, TI = this._points[WI], gI = -gI), II.y < sI.y || II.y > TI.y) continue;
            if (II.y === sI.y && II.x === sI.x) return !0;
            {
              const WI = gI * (II.x - sI.x) - eI * (II.y - sI.y);
              if (0 === WI) return !0;
              if (WI < 0) continue;
              RI = !RI
            }
          } else {
            if (II.y !== sI.y) continue;
            if (TI.x <= II.x && II.x <= sI.x || sI.x <= II.x && II.x <= TI.x) return !0
          }
        }
        return RI
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let II = this._length;
        if (this.closed) {
          const RI = this._points[this._points.length - 1];
          II += this._points[0].subtract(RI).length()
        }
        return II
      }
      area() {
        const II = this._points.length;
        let RI = 0;
        for (let sI = II - 1, WI = 0; WI < II; sI = WI++) RI += this._points[sI].x * this._points[WI].y - this._points[WI].x * this._points[sI].y;
        return .5 * RI
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(II) {
        if (II < 0 || II > 1) return TI.j.Zero();
        const RI = II * this.length();
        let sI = 0;
        for (let WI = 0; WI < this._points.length; WI++) {
          const II = (WI + 1) % this._points.length,
            QI = this._points[WI],
            eI = this._points[II].subtract(QI),
            gI = eI.length() + sI;
          if (RI >= sI && RI <= gI) {
            const II = eI.normalize(),
              WI = RI - sI;
            return new TI.j(QI.x + II.x * WI, QI.y + II.y * WI)
          }
          sI = gI
        }
        return TI.j.Zero()
      }
      static StartingAt(II, RI) {
        return new OI(II, RI)
      }
    }
    class lI {
      static CreateQuadraticBezier(II, RI, sI, WI) {
        WI = WI > 2 ? WI : 3;
        const QI = [],
          eI = (II, RI, sI, WI) => (1 - II) * (1 - II) * RI + 2 * II * (1 - II) * sI + II * II * WI;
        for (let gI = 0; gI <= WI; gI++) QI.push(new TI.n(eI(gI / WI, II.x, RI.x, sI.x), eI(gI / WI, II.y, RI.y, sI.y), eI(gI / WI, II.z, RI.z, sI.z)));
        return new lI(QI)
      }
      static CreateCubicBezier(II, RI, sI, WI, QI) {
        QI = QI > 3 ? QI : 4;
        const eI = [],
          gI = (II, RI, sI, WI, QI) => (1 - II) * (1 - II) * (1 - II) * RI + 3 * II * (1 - II) * (1 - II) * sI + 3 * II * II * (1 - II) * WI + II * II * II * QI;
        for (let MI = 0; MI <= QI; MI++) eI.push(new TI.n(gI(MI / QI, II.x, RI.x, sI.x, WI.x), gI(MI / QI, II.y, RI.y, sI.y, WI.y), gI(MI / QI, II.z, RI.z, sI.z, WI.z)));
        return new lI(eI)
      }
      static CreateHermiteSpline(II, RI, sI, WI, QI) {
        const eI = [],
          gI = 1 / QI;
        for (let MI = 0; MI <= QI; MI++) eI.push(TI.n.Hermite(II, RI, sI, WI, MI * gI));
        return new lI(eI)
      }
      static CreateCatmullRomSpline(II, RI, sI) {
        const WI = [],
          QI = 1 / RI;
        let eI = 0;
        if (sI) {
          const sI = II.length;
          for (let gI = 0; gI < sI; gI++) {
            eI = 0;
            for (let MI = 0; MI < RI; MI++) WI.push(TI.n.CatmullRom(II[gI % sI], II[(gI + 1) % sI], II[(gI + 2) % sI], II[(gI + 3) % sI], eI)), eI += QI
          }
          WI.push(WI[0])
        } else {
          const sI = [];
          sI.push(II[0].clone()), sI.push(...II), sI.push(II[II.length - 1].clone());
          let gI = 0;
          for (; gI < sI.length - 3; gI++) {
            eI = 0;
            for (let II = 0; II < RI; II++) WI.push(TI.n.CatmullRom(sI[gI], sI[gI + 1], sI[gI + 2], sI[gI + 3], eI)), eI += QI
          }
          gI--, WI.push(TI.n.CatmullRom(sI[gI], sI[gI + 1], sI[gI + 2], sI[gI + 3], eI))
        }
        return new lI(WI)
      }
      static ArcThru3Points(II, RI, sI) {
        let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          QI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          eI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const gI = [],
          MI = RI.subtract(II),
          OI = sI.subtract(RI),
          AI = II.subtract(sI),
          cI = TI.n.Cross(MI, OI),
          zI = cI.length();
        if (zI < Math.pow(10, -8)) return new lI(gI);
        const JI = MI.lengthSquared(),
          qI = OI.lengthSquared(),
          XI = AI.lengthSquared(),
          wI = cI.lengthSquared(),
          EI = .5 * MI.length() * OI.length() * AI.length() / zI,
          kI = -.5 * qI * TI.n.Dot(MI, AI) / wI,
          bI = -.5 * XI * TI.n.Dot(MI, OI) / wI,
          xI = -.5 * JI * TI.n.Dot(OI, AI) / wI,
          SI = II.scale(kI).add(RI.scale(bI)).add(sI.scale(xI)),
          HI = II.subtract(SI).normalize(),
          pI = TI.n.Cross(cI, HI).normalize();
        if (eI) {
          const RI = 2 * Math.PI / WI;
          for (let II = 0; II <= 2 * Math.PI; II += RI) gI.push(SI.add(HI.scale(EI * Math.cos(II)).add(pI.scale(EI * Math.sin(II)))));
          gI.push(II)
        } else {
          const RI = 1 / WI;
          let TI, eI = 0;
          do {
            TI = SI.add(HI.scale(EI * Math.cos(eI)).add(pI.scale(EI * Math.sin(eI)))), gI.push(TI), eI += RI
          } while (!TI.equalsWithEpsilon(sI, EI * RI * 1.1));
          gI.push(sI), QI && gI.push(II)
        }
        return new lI(gI)
      }
      constructor(II) {
        this._length = 0, this._points = II, this._length = this._computeLength(II)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (II) {
        const RI = this._points[this._points.length - 1],
          sI = this._points.slice(),
          WI = II.getPoints();
        for (let QI = 1; QI < WI.length; QI++) sI.push(WI[QI].subtract(WI[0]).add(RI));
        return new lI(sI)
      }
      _computeLength(II) {
        let RI = 0;
        for (let sI = 1; sI < II.length; sI++) RI += II[sI].subtract(II[sI - 1]).length();
        return RI
      }
    }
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