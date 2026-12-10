export const id = 316;
export const ids = [316];
export const modules = {
  45813: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      h: () => fN,
      j: () => FN
    });
    var tN, ON = eN(41289),
      VN = eN(41256);
    ! function(NN) {
      NN[NN.CW = 0] = "CW", NN[NN.CCW = 1] = "CCW"
    }(tN || (tN = {}));
    class uN {
      static Interpolate(NN, nN, eN, tN, ON) {
        if (0 === NN) return 0;
        const VN = 1 - 3 * tN + 3 * nN,
          uN = 3 * tN - 6 * nN,
          KN = 3 * nN;
        let HN = NN;
        for (let FN = 0; FN < 5; FN++) {
          const nN = HN * HN;
          HN -= (VN * (nN * HN) + uN * nN + KN * HN - NN) * (1 / (3 * VN * nN + 2 * uN * HN + KN)), HN = Math.min(1, Math.max(0, HN))
        }
        return 3 * Math.pow(1 - HN, 2) * HN * eN + 3 * (1 - HN) * Math.pow(HN, 2) * ON + Math.pow(HN, 3)
      }
    }
    class KN {
      constructor(NN) {
        this._radians = NN, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(NN, nN) {
        const eN = nN.subtract(NN),
          tN = Math.atan2(eN.y, eN.x);
        return new KN(tN)
      }
      static BetweenTwoVectors(NN, nN) {
        let eN = NN.lengthSquared() * nN.lengthSquared();
        if (0 === eN) return new KN(Math.PI / 2);
        eN = Math.sqrt(eN);
        let tN = NN.dot(nN) / eN;
        tN = (0, ON.Clamp)(tN, -1, 1);
        const VN = Math.acos(tN);
        return new KN(VN)
      }
      static FromRadians(NN) {
        return new KN(NN)
      }
      static FromDegrees(NN) {
        return new KN(NN * Math.PI / 180)
      }
    }
    class HN {
      constructor(NN, nN, eN) {
        this.startPoint = NN, this.midPoint = nN, this.endPoint = eN;
        const tN = Math.pow(nN.x, 2) + Math.pow(nN.y, 2),
          ON = (Math.pow(NN.x, 2) + Math.pow(NN.y, 2) - tN) / 2,
          uN = (tN - Math.pow(eN.x, 2) - Math.pow(eN.y, 2)) / 2,
          HN = (NN.x - nN.x) * (nN.y - eN.y) - (nN.x - eN.x) * (NN.y - nN.y);
        this.centerPoint = new VN.p((ON * (nN.y - eN.y) - uN * (NN.y - nN.y)) / HN, ((NN.x - nN.x) * uN - (nN.x - eN.x) * ON) / HN), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = KN.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const FN = this.startAngle.degrees();
        let fN = KN.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          rN = KN.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        fN - FN > 180 && (fN -= 360), fN - FN < -180 && (fN += 360), rN - fN > 180 && (rN -= 360), rN - fN < -180 && (rN += 360), this.orientation = fN - FN < 0 ? 0 : 1, this.angle = KN.FromDegrees(0 === this.orientation ? FN - rN : rN - FN)
      }
    }
    class FN {
      constructor(NN, nN) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new VN.p(NN, nN))
      }
      addLineTo(NN, nN) {
        if (this.closed) return this;
        const eN = new VN.p(NN, nN),
          tN = this._points[this._points.length - 1];
        return this._points.push(eN), this._length += eN.subtract(tN).length(), this
      }
      addArcTo(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const uN = this._points[this._points.length - 1],
          KN = new VN.p(NN, nN),
          FN = new VN.p(eN, tN),
          fN = new HN(uN, KN, FN);
        let rN = fN.angle.radians() / ON;
        0 === fN.orientation && (rN *= -1);
        let dN = fN.startAngle.radians() + rN;
        for (let VN = 0; VN < ON; VN++) {
          const NN = Math.cos(dN) * fN.radius + fN.centerPoint.x,
            nN = Math.sin(dN) * fN.radius + fN.centerPoint.y;
          this.addLineTo(NN, nN), dN += rN
        }
        return this
      }
      addQuadraticCurveTo(NN, nN, eN, tN) {
        let ON = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const VN = (NN, nN, eN, tN) => (1 - NN) * (1 - NN) * nN + 2 * NN * (1 - NN) * eN + NN * NN * tN,
          uN = this._points[this._points.length - 1];
        for (let KN = 0; KN <= ON; KN++) {
          const HN = KN / ON,
            FN = VN(HN, uN.x, NN, eN),
            fN = VN(HN, uN.y, nN, tN);
          this.addLineTo(FN, fN)
        }
        return this
      }
      addBezierCurveTo(NN, nN, eN, tN, ON, VN) {
        let uN = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const KN = (NN, nN, eN, tN, ON) => (1 - NN) * (1 - NN) * (1 - NN) * nN + 3 * NN * (1 - NN) * (1 - NN) * eN + 3 * NN * NN * (1 - NN) * tN + NN * NN * NN * ON,
          HN = this._points[this._points.length - 1];
        for (let FN = 0; FN <= uN; FN++) {
          const fN = FN / uN,
            rN = KN(fN, HN.x, NN, eN, ON),
            dN = KN(fN, HN.y, nN, tN, VN);
          this.addLineTo(rN, dN)
        }
        return this
      }
      isPointInside(NN) {
        let nN = !1;
        const eN = this._points.length;
        for (let tN = eN - 1, ON = 0; ON < eN; tN = ON++) {
          let eN = this._points[tN],
            VN = this._points[ON],
            uN = VN.x - eN.x,
            KN = VN.y - eN.y;
          if (Math.abs(KN) > Number.EPSILON) {
            if (KN < 0 && (eN = this._points[ON], uN = -uN, VN = this._points[tN], KN = -KN), NN.y < eN.y || NN.y > VN.y) continue;
            if (NN.y === eN.y && NN.x === eN.x) return !0;
            {
              const tN = KN * (NN.x - eN.x) - uN * (NN.y - eN.y);
              if (0 === tN) return !0;
              if (tN < 0) continue;
              nN = !nN
            }
          } else {
            if (NN.y !== eN.y) continue;
            if (VN.x <= NN.x && NN.x <= eN.x || eN.x <= NN.x && NN.x <= VN.x) return !0
          }
        }
        return nN
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let NN = this._length;
        if (this.closed) {
          const nN = this._points[this._points.length - 1];
          NN += this._points[0].subtract(nN).length()
        }
        return NN
      }
      area() {
        const NN = this._points.length;
        let nN = 0;
        for (let eN = NN - 1, tN = 0; tN < NN; eN = tN++) nN += this._points[eN].x * this._points[tN].y - this._points[tN].x * this._points[eN].y;
        return .5 * nN
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(NN) {
        if (NN < 0 || NN > 1) return VN.p.Zero();
        const nN = NN * this.length();
        let eN = 0;
        for (let tN = 0; tN < this._points.length; tN++) {
          const NN = (tN + 1) % this._points.length,
            ON = this._points[tN],
            uN = this._points[NN].subtract(ON),
            KN = uN.length() + eN;
          if (nN >= eN && nN <= KN) {
            const NN = uN.normalize(),
              tN = nN - eN;
            return new VN.p(ON.x + NN.x * tN, ON.y + NN.y * tN)
          }
          eN = KN
        }
        return VN.p.Zero()
      }
      static StartingAt(NN, nN) {
        return new FN(NN, nN)
      }
    }
    class fN {
      static CreateQuadraticBezier(NN, nN, eN, tN) {
        tN = tN > 2 ? tN : 3;
        const ON = [],
          uN = (NN, nN, eN, tN) => (1 - NN) * (1 - NN) * nN + 2 * NN * (1 - NN) * eN + NN * NN * tN;
        for (let KN = 0; KN <= tN; KN++) ON.push(new VN.q(uN(KN / tN, NN.x, nN.x, eN.x), uN(KN / tN, NN.y, nN.y, eN.y), uN(KN / tN, NN.z, nN.z, eN.z)));
        return new fN(ON)
      }
      static CreateCubicBezier(NN, nN, eN, tN, ON) {
        ON = ON > 3 ? ON : 4;
        const uN = [],
          KN = (NN, nN, eN, tN, ON) => (1 - NN) * (1 - NN) * (1 - NN) * nN + 3 * NN * (1 - NN) * (1 - NN) * eN + 3 * NN * NN * (1 - NN) * tN + NN * NN * NN * ON;
        for (let HN = 0; HN <= ON; HN++) uN.push(new VN.q(KN(HN / ON, NN.x, nN.x, eN.x, tN.x), KN(HN / ON, NN.y, nN.y, eN.y, tN.y), KN(HN / ON, NN.z, nN.z, eN.z, tN.z)));
        return new fN(uN)
      }
      static CreateHermiteSpline(NN, nN, eN, tN, ON) {
        const uN = [],
          KN = 1 / ON;
        for (let HN = 0; HN <= ON; HN++) uN.push(VN.q.Hermite(NN, nN, eN, tN, HN * KN));
        return new fN(uN)
      }
      static CreateCatmullRomSpline(NN, nN, eN) {
        const tN = [],
          ON = 1 / nN;
        let uN = 0;
        if (eN) {
          const eN = NN.length;
          for (let KN = 0; KN < eN; KN++) {
            uN = 0;
            for (let HN = 0; HN < nN; HN++) tN.push(VN.q.CatmullRom(NN[KN % eN], NN[(KN + 1) % eN], NN[(KN + 2) % eN], NN[(KN + 3) % eN], uN)), uN += ON
          }
          tN.push(tN[0])
        } else {
          const eN = [];
          eN.push(NN[0].clone()), eN.push(...NN), eN.push(NN[NN.length - 1].clone());
          let KN = 0;
          for (; KN < eN.length - 3; KN++) {
            uN = 0;
            for (let NN = 0; NN < nN; NN++) tN.push(VN.q.CatmullRom(eN[KN], eN[KN + 1], eN[KN + 2], eN[KN + 3], uN)), uN += ON
          }
          KN--, tN.push(VN.q.CatmullRom(eN[KN], eN[KN + 1], eN[KN + 2], eN[KN + 3], uN))
        }
        return new fN(tN)
      }
      static ArcThru3Points(NN, nN, eN) {
        let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          ON = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          uN = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const KN = [],
          HN = nN.subtract(NN),
          FN = eN.subtract(nN),
          rN = NN.subtract(eN),
          dN = VN.q.Cross(HN, FN),
          LN = dN.length();
        if (LN < Math.pow(10, -8)) return new fN(KN);
        const BN = HN.lengthSquared(),
          jN = FN.lengthSquared(),
          TN = rN.lengthSquared(),
          hN = dN.lengthSquared(),
          RN = .5 * HN.length() * FN.length() * rN.length() / LN,
          XN = -.5 * jN * VN.q.Dot(HN, rN) / hN,
          YN = -.5 * TN * VN.q.Dot(HN, FN) / hN,
          gN = -.5 * BN * VN.q.Dot(FN, rN) / hN,
          JN = NN.scale(XN).add(nN.scale(YN)).add(eN.scale(gN)),
          iN = NN.subtract(JN).normalize(),
          wN = VN.q.Cross(dN, iN).normalize();
        if (uN) {
          const nN = 2 * Math.PI / tN;
          for (let NN = 0; NN <= 2 * Math.PI; NN += nN) KN.push(JN.add(iN.scale(RN * Math.cos(NN)).add(wN.scale(RN * Math.sin(NN)))));
          KN.push(NN)
        } else {
          const nN = 1 / tN;
          let VN, uN = 0;
          do {
            VN = JN.add(iN.scale(RN * Math.cos(uN)).add(wN.scale(RN * Math.sin(uN)))), KN.push(VN), uN += nN
          } while (!VN.equalsWithEpsilon(eN, RN * nN * 1.1));
          KN.push(eN), ON && KN.push(NN)
        }
        return new fN(KN)
      }
      constructor(NN) {
        this._length = 0, this._points = NN, this._length = this._computeLength(NN)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (NN) {
        const nN = this._points[this._points.length - 1],
          eN = this._points.slice(),
          tN = NN.getPoints();
        for (let ON = 1; ON < tN.length; ON++) eN.push(tN[ON].subtract(tN[0]).add(nN));
        return new fN(eN)
      }
      _computeLength(NN) {
        let nN = 0;
        for (let eN = 1; eN < NN.length; eN++) nN += NN[eN].subtract(NN[eN - 1]).length();
        return nN
      }
    }
  },
  42986: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN
    });
    var tN = eN(42991);
    const ON = (NN, nN, eN) => NN ? NN.getClassName && "Mesh" === NN.getClassName() ? null : !NN.getClassName || "SubMesh" !== NN.getClassName() && "PhysicsBody" !== NN.getClassName() ? NN.clone ? NN.clone() : Array.isArray(NN) ? NN.slice() : eN && "object" === typeof NN ? {
      ...NN
    } : null : NN.clone(nN) : null;
    class VN {
      static DeepCopy(NN, nN, eN, VN) {
        let uN = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const KN = function(NN) {
          const nN = [];
          do {
            const eN = Object.getOwnPropertyNames(NN);
            for (const NN of eN) - 1 === nN.indexOf(NN) && nN.push(NN)
          } while (NN = Object.getPrototypeOf(NN));
          return nN
        }(NN);
        for (const FN of KN) {
          if ("_" === FN[0] && (!VN || -1 === VN.indexOf(FN))) continue;
          if (FN.endsWith("Observable")) continue;
          if (eN && -1 !== eN.indexOf(FN)) continue;
          const KN = NN[FN],
            fN = typeof KN;
          if ("function" !== fN) try {
            if ("object" === fN)
              if (KN instanceof Uint8Array) nN[FN] = Uint8Array.from(KN);
              else if (KN instanceof Array) {
              if (nN[FN] = [], KN.length > 0)
                if ("object" == typeof KN[0])
                  for (let NN = 0; NN < KN.length; NN++) {
                    const eN = ON(KN[NN], nN, uN); - 1 === nN[FN].indexOf(eN) && nN[FN].push(eN)
                  } else nN[FN] = KN.slice(0)
            } else nN[FN] = ON(KN, nN, uN);
            else nN[FN] = KN
          } catch (HN) {
            tN.c.Warn(HN.message)
          }
        }
      }
    }
  },
  42991: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => tN
    });
    class tN {
      static _CheckLimit(NN, nN) {
        let eN = tN._LogLimitOutputs[NN];
        return eN ? eN.current++ : (eN = {
          limit: nN,
          current: 1
        }, tN._LogLimitOutputs[NN] = eN), eN.current <= eN.limit
      }
      static _GenerateLimitMessage(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const eN = tN._LogLimitOutputs[NN];
        if (!eN || !tN.MessageLimitReached) return;
        const ON = this._Levels[nN];
        eN.current === eN.limit && tN[ON.name](tN.MessageLimitReached.replace(/%LIMIT%/g, "" + eN.limit).replace(/%TYPE%/g, ON.name ?? ""))
      }
      static _AddLogEntry(NN) {
        tN._LogCache = NN + tN._LogCache, tN.OnNewCacheEntry && tN.OnNewCacheEntry(NN)
      }
      static _FormatMessage(NN) {
        const nN = NN => NN < 10 ? "0" + NN : "" + NN,
          eN = new Date;
        return "[" + nN(eN.getHours()) + ":" + nN(eN.getMinutes()) + ":" + nN(eN.getSeconds()) + "]: " + NN
      }
      static _LogDisabled(NN, nN) {}
      static _LogEnabled() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          nN = arguments.length > 1 ? arguments[1] : void 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        const ON = Array.isArray(nN) ? nN[0] : nN;
        if (void 0 !== eN && !tN._CheckLimit(ON, eN)) return;
        const VN = tN._FormatMessage(ON),
          uN = this._Levels[NN],
          KN = Array.isArray(nN) ? nN.slice(1) : [];
        uN.logFunc && uN.logFunc("BJS - " + VN, ...KN);
        const HN = `<div style='color:${uN.color}'>${VN}</div><br>`;
        tN._AddLogEntry(HN), tN._GenerateLimitMessage(ON, NN)
      }
      static get LogCache() {
        return tN._LogCache
      }
      static ClearLogCache() {
        tN._LogCache = "", tN._LogLimitOutputs = {}, tN.errorsCount = 0
      }
      static set LogLevels(NN) {
        tN.Log = tN._LogDisabled, tN.Warn = tN._LogDisabled, tN.Error = tN._LogDisabled;
        const nN = [tN.MessageLogLevel, tN.WarningLogLevel, tN.ErrorLogLevel];
        for (const eN of nN)
          if ((NN & eN) === eN) {
            const NN = this._Levels[eN];
            tN[NN.name] = tN._LogEnabled.bind(tN, eN)
          }
      }
    }
    tN.NoneLogLevel = 0, tN.MessageLogLevel = 1, tN.WarningLogLevel = 2, tN.ErrorLogLevel = 4, tN.AllLogLevel = 7, tN.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", tN._LogCache = "", tN._LogLimitOutputs = {}, tN._Levels = [{}, {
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
    }], tN.errorsCount = 0, tN.Log = tN._LogEnabled.bind(tN, tN.MessageLogLevel), tN.Warn = tN._LogEnabled.bind(tN, tN.WarningLogLevel), tN.Error = tN._LogEnabled.bind(tN, tN.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);