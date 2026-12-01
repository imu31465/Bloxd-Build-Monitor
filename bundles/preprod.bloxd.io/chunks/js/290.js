export const id = 290;
export const ids = [290];
export const modules = {
  43698: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      g: () => CF,
      k: () => zF
    });
    var HF, oF = pF(39433),
      vF = pF(39410);
    ! function(FF) {
      FF[FF.CW = 0] = "CW", FF[FF.CCW = 1] = "CCW"
    }(HF || (HF = {}));
    class WF {
      static Interpolate(FF, jF, pF, HF, oF) {
        if (0 === FF) return 0;
        const vF = 1 - 3 * HF + 3 * jF,
          WF = 3 * HF - 6 * jF,
          tF = 3 * jF;
        let KF = FF;
        for (let zF = 0; zF < 5; zF++) {
          const jF = KF * KF;
          KF -= (vF * (jF * KF) + WF * jF + tF * KF - FF) * (1 / (3 * vF * jF + 2 * WF * KF + tF)), KF = Math.min(1, Math.max(0, KF))
        }
        return 3 * Math.pow(1 - KF, 2) * KF * pF + 3 * (1 - KF) * Math.pow(KF, 2) * oF + Math.pow(KF, 3)
      }
    }
    class tF {
      constructor(FF) {
        this._radians = FF, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(FF, jF) {
        const pF = jF.subtract(FF),
          HF = Math.atan2(pF.y, pF.x);
        return new tF(HF)
      }
      static BetweenTwoVectors(FF, jF) {
        let pF = FF.lengthSquared() * jF.lengthSquared();
        if (0 === pF) return new tF(Math.PI / 2);
        pF = Math.sqrt(pF);
        let HF = FF.dot(jF) / pF;
        HF = (0, oF.Clamp)(HF, -1, 1);
        const vF = Math.acos(HF);
        return new tF(vF)
      }
      static FromRadians(FF) {
        return new tF(FF)
      }
      static FromDegrees(FF) {
        return new tF(FF * Math.PI / 180)
      }
    }
    class KF {
      constructor(FF, jF, pF) {
        this.startPoint = FF, this.midPoint = jF, this.endPoint = pF;
        const HF = Math.pow(jF.x, 2) + Math.pow(jF.y, 2),
          oF = (Math.pow(FF.x, 2) + Math.pow(FF.y, 2) - HF) / 2,
          WF = (HF - Math.pow(pF.x, 2) - Math.pow(pF.y, 2)) / 2,
          KF = (FF.x - jF.x) * (jF.y - pF.y) - (jF.x - pF.x) * (FF.y - jF.y);
        this.centerPoint = new vF.o((oF * (jF.y - pF.y) - WF * (FF.y - jF.y)) / KF, ((FF.x - jF.x) * WF - (jF.x - pF.x) * oF) / KF), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = tF.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const zF = this.startAngle.degrees();
        let CF = tF.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          qF = tF.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        CF - zF > 180 && (CF -= 360), CF - zF < -180 && (CF += 360), qF - CF > 180 && (qF -= 360), qF - CF < -180 && (qF += 360), this.orientation = CF - zF < 0 ? 0 : 1, this.angle = tF.FromDegrees(0 === this.orientation ? zF - qF : qF - zF)
      }
    }
    class zF {
      constructor(FF, jF) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new vF.o(FF, jF))
      }
      addLineTo(FF, jF) {
        if (this.closed) return this;
        const pF = new vF.o(FF, jF),
          HF = this._points[this._points.length - 1];
        return this._points.push(pF), this._length += pF.subtract(HF).length(), this
      }
      addArcTo(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const WF = this._points[this._points.length - 1],
          tF = new vF.o(FF, jF),
          zF = new vF.o(pF, HF),
          CF = new KF(WF, tF, zF);
        let qF = CF.angle.radians() / oF;
        0 === CF.orientation && (qF *= -1);
        let gF = CF.startAngle.radians() + qF;
        for (let vF = 0; vF < oF; vF++) {
          const FF = Math.cos(gF) * CF.radius + CF.centerPoint.x,
            jF = Math.sin(gF) * CF.radius + CF.centerPoint.y;
          this.addLineTo(FF, jF), gF += qF
        }
        return this
      }
      addQuadraticCurveTo(FF, jF, pF, HF) {
        let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const vF = (FF, jF, pF, HF) => (1 - FF) * (1 - FF) * jF + 2 * FF * (1 - FF) * pF + FF * FF * HF,
          WF = this._points[this._points.length - 1];
        for (let tF = 0; tF <= oF; tF++) {
          const KF = tF / oF,
            zF = vF(KF, WF.x, FF, pF),
            CF = vF(KF, WF.y, jF, HF);
          this.addLineTo(zF, CF)
        }
        return this
      }
      addBezierCurveTo(FF, jF, pF, HF, oF, vF) {
        let WF = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const tF = (FF, jF, pF, HF, oF) => (1 - FF) * (1 - FF) * (1 - FF) * jF + 3 * FF * (1 - FF) * (1 - FF) * pF + 3 * FF * FF * (1 - FF) * HF + FF * FF * FF * oF,
          KF = this._points[this._points.length - 1];
        for (let zF = 0; zF <= WF; zF++) {
          const CF = zF / WF,
            qF = tF(CF, KF.x, FF, pF, oF),
            gF = tF(CF, KF.y, jF, HF, vF);
          this.addLineTo(qF, gF)
        }
        return this
      }
      isPointInside(FF) {
        let jF = !1;
        const pF = this._points.length;
        for (let HF = pF - 1, oF = 0; oF < pF; HF = oF++) {
          let pF = this._points[HF],
            vF = this._points[oF],
            WF = vF.x - pF.x,
            tF = vF.y - pF.y;
          if (Math.abs(tF) > Number.EPSILON) {
            if (tF < 0 && (pF = this._points[oF], WF = -WF, vF = this._points[HF], tF = -tF), FF.y < pF.y || FF.y > vF.y) continue;
            if (FF.y === pF.y && FF.x === pF.x) return !0;
            {
              const HF = tF * (FF.x - pF.x) - WF * (FF.y - pF.y);
              if (0 === HF) return !0;
              if (HF < 0) continue;
              jF = !jF
            }
          } else {
            if (FF.y !== pF.y) continue;
            if (vF.x <= FF.x && FF.x <= pF.x || pF.x <= FF.x && FF.x <= vF.x) return !0
          }
        }
        return jF
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let FF = this._length;
        if (this.closed) {
          const jF = this._points[this._points.length - 1];
          FF += this._points[0].subtract(jF).length()
        }
        return FF
      }
      area() {
        const FF = this._points.length;
        let jF = 0;
        for (let pF = FF - 1, HF = 0; HF < FF; pF = HF++) jF += this._points[pF].x * this._points[HF].y - this._points[HF].x * this._points[pF].y;
        return .5 * jF
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(FF) {
        if (FF < 0 || FF > 1) return vF.o.Zero();
        const jF = FF * this.length();
        let pF = 0;
        for (let HF = 0; HF < this._points.length; HF++) {
          const FF = (HF + 1) % this._points.length,
            oF = this._points[HF],
            WF = this._points[FF].subtract(oF),
            tF = WF.length() + pF;
          if (jF >= pF && jF <= tF) {
            const FF = WF.normalize(),
              HF = jF - pF;
            return new vF.o(oF.x + FF.x * HF, oF.y + FF.y * HF)
          }
          pF = tF
        }
        return vF.o.Zero()
      }
      static StartingAt(FF, jF) {
        return new zF(FF, jF)
      }
    }
    class CF {
      static CreateQuadraticBezier(FF, jF, pF, HF) {
        HF = HF > 2 ? HF : 3;
        const oF = [],
          WF = (FF, jF, pF, HF) => (1 - FF) * (1 - FF) * jF + 2 * FF * (1 - FF) * pF + FF * FF * HF;
        for (let tF = 0; tF <= HF; tF++) oF.push(new vF.q(WF(tF / HF, FF.x, jF.x, pF.x), WF(tF / HF, FF.y, jF.y, pF.y), WF(tF / HF, FF.z, jF.z, pF.z)));
        return new CF(oF)
      }
      static CreateCubicBezier(FF, jF, pF, HF, oF) {
        oF = oF > 3 ? oF : 4;
        const WF = [],
          tF = (FF, jF, pF, HF, oF) => (1 - FF) * (1 - FF) * (1 - FF) * jF + 3 * FF * (1 - FF) * (1 - FF) * pF + 3 * FF * FF * (1 - FF) * HF + FF * FF * FF * oF;
        for (let KF = 0; KF <= oF; KF++) WF.push(new vF.q(tF(KF / oF, FF.x, jF.x, pF.x, HF.x), tF(KF / oF, FF.y, jF.y, pF.y, HF.y), tF(KF / oF, FF.z, jF.z, pF.z, HF.z)));
        return new CF(WF)
      }
      static CreateHermiteSpline(FF, jF, pF, HF, oF) {
        const WF = [],
          tF = 1 / oF;
        for (let KF = 0; KF <= oF; KF++) WF.push(vF.q.Hermite(FF, jF, pF, HF, KF * tF));
        return new CF(WF)
      }
      static CreateCatmullRomSpline(FF, jF, pF) {
        const HF = [],
          oF = 1 / jF;
        let WF = 0;
        if (pF) {
          const pF = FF.length;
          for (let tF = 0; tF < pF; tF++) {
            WF = 0;
            for (let KF = 0; KF < jF; KF++) HF.push(vF.q.CatmullRom(FF[tF % pF], FF[(tF + 1) % pF], FF[(tF + 2) % pF], FF[(tF + 3) % pF], WF)), WF += oF
          }
          HF.push(HF[0])
        } else {
          const pF = [];
          pF.push(FF[0].clone()), pF.push(...FF), pF.push(FF[FF.length - 1].clone());
          let tF = 0;
          for (; tF < pF.length - 3; tF++) {
            WF = 0;
            for (let FF = 0; FF < jF; FF++) HF.push(vF.q.CatmullRom(pF[tF], pF[tF + 1], pF[tF + 2], pF[tF + 3], WF)), WF += oF
          }
          tF--, HF.push(vF.q.CatmullRom(pF[tF], pF[tF + 1], pF[tF + 2], pF[tF + 3], WF))
        }
        return new CF(HF)
      }
      static ArcThru3Points(FF, jF, pF) {
        let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          WF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const tF = [],
          KF = jF.subtract(FF),
          zF = pF.subtract(jF),
          qF = FF.subtract(pF),
          gF = vF.q.Cross(KF, zF),
          iF = gF.length();
        if (iF < Math.pow(10, -8)) return new CF(tF);
        const lF = KF.lengthSquared(),
          sF = zF.lengthSquared(),
          ZF = qF.lengthSquared(),
          yF = gF.lengthSquared(),
          JF = .5 * KF.length() * zF.length() * qF.length() / iF,
          RF = -.5 * sF * vF.q.Dot(KF, qF) / yF,
          DF = -.5 * ZF * vF.q.Dot(KF, zF) / yF,
          hF = -.5 * lF * vF.q.Dot(zF, qF) / yF,
          bF = FF.scale(RF).add(jF.scale(DF)).add(pF.scale(hF)),
          OF = FF.subtract(bF).normalize(),
          YF = vF.q.Cross(gF, OF).normalize();
        if (WF) {
          const jF = 2 * Math.PI / HF;
          for (let FF = 0; FF <= 2 * Math.PI; FF += jF) tF.push(bF.add(OF.scale(JF * Math.cos(FF)).add(YF.scale(JF * Math.sin(FF)))));
          tF.push(FF)
        } else {
          const jF = 1 / HF;
          let vF, WF = 0;
          do {
            vF = bF.add(OF.scale(JF * Math.cos(WF)).add(YF.scale(JF * Math.sin(WF)))), tF.push(vF), WF += jF
          } while (!vF.equalsWithEpsilon(pF, JF * jF * 1.1));
          tF.push(pF), oF && tF.push(FF)
        }
        return new CF(tF)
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
        const jF = this._points[this._points.length - 1],
          pF = this._points.slice(),
          HF = FF.getPoints();
        for (let oF = 1; oF < HF.length; oF++) pF.push(HF[oF].subtract(HF[0]).add(jF));
        return new CF(pF)
      }
      _computeLength(FF) {
        let jF = 0;
        for (let pF = 1; pF < FF.length; pF++) jF += FF[pF].subtract(FF[pF - 1]).length();
        return jF
      }
    }
  },
  41087: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(41093);
    const oF = (FF, jF, pF) => FF ? FF.getClassName && "Mesh" === FF.getClassName() ? null : !FF.getClassName || "SubMesh" !== FF.getClassName() && "PhysicsBody" !== FF.getClassName() ? FF.clone ? FF.clone() : Array.isArray(FF) ? FF.slice() : pF && "object" === typeof FF ? {
      ...FF
    } : null : FF.clone(jF) : null;
    class vF {
      static DeepCopy(FF, jF, pF, vF) {
        let WF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const tF = function(FF) {
          const jF = [];
          do {
            const pF = Object.getOwnPropertyNames(FF);
            for (const FF of pF) - 1 === jF.indexOf(FF) && jF.push(FF)
          } while (FF = Object.getPrototypeOf(FF));
          return jF
        }(FF);
        for (const zF of tF) {
          if ("_" === zF[0] && (!vF || -1 === vF.indexOf(zF))) continue;
          if (zF.endsWith("Observable")) continue;
          if (pF && -1 !== pF.indexOf(zF)) continue;
          const tF = FF[zF],
            CF = typeof tF;
          if ("function" !== CF) try {
            if ("object" === CF)
              if (tF instanceof Uint8Array) jF[zF] = Uint8Array.from(tF);
              else if (tF instanceof Array) {
              if (jF[zF] = [], tF.length > 0)
                if ("object" == typeof tF[0])
                  for (let FF = 0; FF < tF.length; FF++) {
                    const pF = oF(tF[FF], jF, WF); - 1 === jF[zF].indexOf(pF) && jF[zF].push(pF)
                  } else jF[zF] = tF.slice(0)
            } else jF[zF] = oF(tF, jF, WF);
            else jF[zF] = tF
          } catch (KF) {
            HF.e.Warn(KF.message)
          }
        }
      }
    }
  },
  41093: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => HF
    });
    class HF {
      static _CheckLimit(FF, jF) {
        let pF = HF._LogLimitOutputs[FF];
        return pF ? pF.current++ : (pF = {
          limit: jF,
          current: 1
        }, HF._LogLimitOutputs[FF] = pF), pF.current <= pF.limit
      }
      static _GenerateLimitMessage(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const pF = HF._LogLimitOutputs[FF];
        if (!pF || !HF.MessageLimitReached) return;
        const oF = this._Levels[jF];
        pF.current === pF.limit && HF[oF.name](HF.MessageLimitReached.replace(/%LIMIT%/g, "" + pF.limit).replace(/%TYPE%/g, oF.name ?? ""))
      }
      static _AddLogEntry(FF) {
        HF._LogCache = FF + HF._LogCache, HF.OnNewCacheEntry && HF.OnNewCacheEntry(FF)
      }
      static _FormatMessage(FF) {
        const jF = FF => FF < 10 ? "0" + FF : "" + FF,
          pF = new Date;
        return "[" + jF(pF.getHours()) + ":" + jF(pF.getMinutes()) + ":" + jF(pF.getSeconds()) + "]: " + FF
      }
      static _LogDisabled(FF, jF) {}
      static _LogEnabled() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jF = arguments.length > 1 ? arguments[1] : void 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        const oF = Array.isArray(jF) ? jF[0] : jF;
        if (void 0 !== pF && !HF._CheckLimit(oF, pF)) return;
        const vF = HF._FormatMessage(oF),
          WF = this._Levels[FF],
          tF = Array.isArray(jF) ? jF.slice(1) : [];
        WF.logFunc && WF.logFunc("BJS - " + vF, ...tF);
        const KF = `<div style='color:${WF.color}'>${vF}</div><br>`;
        HF._AddLogEntry(KF), HF._GenerateLimitMessage(oF, FF)
      }
      static get LogCache() {
        return HF._LogCache
      }
      static ClearLogCache() {
        HF._LogCache = "", HF._LogLimitOutputs = {}, HF.errorsCount = 0
      }
      static set LogLevels(FF) {
        HF.Log = HF._LogDisabled, HF.Warn = HF._LogDisabled, HF.Error = HF._LogDisabled;
        const jF = [HF.MessageLogLevel, HF.WarningLogLevel, HF.ErrorLogLevel];
        for (const pF of jF)
          if ((FF & pF) === pF) {
            const FF = this._Levels[pF];
            HF[FF.name] = HF._LogEnabled.bind(HF, pF)
          }
      }
    }
    HF.NoneLogLevel = 0, HF.MessageLogLevel = 1, HF.WarningLogLevel = 2, HF.ErrorLogLevel = 4, HF.AllLogLevel = 7, HF.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", HF._LogCache = "", HF._LogLimitOutputs = {}, HF._Levels = [{}, {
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
    }], HF.errorsCount = 0, HF.Log = HF._LogEnabled.bind(HF, HF.MessageLogLevel), HF.Warn = HF._LogEnabled.bind(HF, HF.WarningLogLevel), HF.Error = HF._LogEnabled.bind(HF, HF.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);