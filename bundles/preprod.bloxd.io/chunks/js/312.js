export const id = 312;
export const ids = [312];
export const modules = {
  45603: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      f: () => IP,
      g: () => wP
    });
    var AP, fP = RP(41003),
      sP = RP(40968);
    ! function(PP) {
      PP[PP.CW = 0] = "CW", PP[PP.CCW = 1] = "CCW"
    }(AP || (AP = {}));
    class SP {
      static Interpolate(PP, JP, RP, AP, fP) {
        if (0 === PP) return 0;
        const sP = 1 - 3 * AP + 3 * JP,
          SP = 3 * AP - 6 * JP,
          GP = 3 * JP;
        let lP = PP;
        for (let wP = 0; wP < 5; wP++) {
          const JP = lP * lP;
          lP -= (sP * (JP * lP) + SP * JP + GP * lP - PP) * (1 / (3 * sP * JP + 2 * SP * lP + GP)), lP = Math.min(1, Math.max(0, lP))
        }
        return 3 * Math.pow(1 - lP, 2) * lP * RP + 3 * (1 - lP) * Math.pow(lP, 2) * fP + Math.pow(lP, 3)
      }
    }
    class GP {
      constructor(PP) {
        this._radians = PP, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(PP, JP) {
        const RP = JP.subtract(PP),
          AP = Math.atan2(RP.y, RP.x);
        return new GP(AP)
      }
      static BetweenTwoVectors(PP, JP) {
        let RP = PP.lengthSquared() * JP.lengthSquared();
        if (0 === RP) return new GP(Math.PI / 2);
        RP = Math.sqrt(RP);
        let AP = PP.dot(JP) / RP;
        AP = (0, fP.Clamp)(AP, -1, 1);
        const sP = Math.acos(AP);
        return new GP(sP)
      }
      static FromRadians(PP) {
        return new GP(PP)
      }
      static FromDegrees(PP) {
        return new GP(PP * Math.PI / 180)
      }
    }
    class lP {
      constructor(PP, JP, RP) {
        this.startPoint = PP, this.midPoint = JP, this.endPoint = RP;
        const AP = Math.pow(JP.x, 2) + Math.pow(JP.y, 2),
          fP = (Math.pow(PP.x, 2) + Math.pow(PP.y, 2) - AP) / 2,
          SP = (AP - Math.pow(RP.x, 2) - Math.pow(RP.y, 2)) / 2,
          lP = (PP.x - JP.x) * (JP.y - RP.y) - (JP.x - RP.x) * (PP.y - JP.y);
        this.centerPoint = new sP.o((fP * (JP.y - RP.y) - SP * (PP.y - JP.y)) / lP, ((PP.x - JP.x) * SP - (JP.x - RP.x) * fP) / lP), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = GP.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const wP = this.startAngle.degrees();
        let IP = GP.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          gP = GP.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        IP - wP > 180 && (IP -= 360), IP - wP < -180 && (IP += 360), gP - IP > 180 && (gP -= 360), gP - IP < -180 && (gP += 360), this.orientation = IP - wP < 0 ? 0 : 1, this.angle = GP.FromDegrees(0 === this.orientation ? wP - gP : gP - wP)
      }
    }
    class wP {
      constructor(PP, JP) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new sP.o(PP, JP))
      }
      addLineTo(PP, JP) {
        if (this.closed) return this;
        const RP = new sP.o(PP, JP),
          AP = this._points[this._points.length - 1];
        return this._points.push(RP), this._length += RP.subtract(AP).length(), this
      }
      addArcTo(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const SP = this._points[this._points.length - 1],
          GP = new sP.o(PP, JP),
          wP = new sP.o(RP, AP),
          IP = new lP(SP, GP, wP);
        let gP = IP.angle.radians() / fP;
        0 === IP.orientation && (gP *= -1);
        let jP = IP.startAngle.radians() + gP;
        for (let sP = 0; sP < fP; sP++) {
          const PP = Math.cos(jP) * IP.radius + IP.centerPoint.x,
            JP = Math.sin(jP) * IP.radius + IP.centerPoint.y;
          this.addLineTo(PP, JP), jP += gP
        }
        return this
      }
      addQuadraticCurveTo(PP, JP, RP, AP) {
        let fP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const sP = (PP, JP, RP, AP) => (1 - PP) * (1 - PP) * JP + 2 * PP * (1 - PP) * RP + PP * PP * AP,
          SP = this._points[this._points.length - 1];
        for (let GP = 0; GP <= fP; GP++) {
          const lP = GP / fP,
            wP = sP(lP, SP.x, PP, RP),
            IP = sP(lP, SP.y, JP, AP);
          this.addLineTo(wP, IP)
        }
        return this
      }
      addBezierCurveTo(PP, JP, RP, AP, fP, sP) {
        let SP = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const GP = (PP, JP, RP, AP, fP) => (1 - PP) * (1 - PP) * (1 - PP) * JP + 3 * PP * (1 - PP) * (1 - PP) * RP + 3 * PP * PP * (1 - PP) * AP + PP * PP * PP * fP,
          lP = this._points[this._points.length - 1];
        for (let wP = 0; wP <= SP; wP++) {
          const IP = wP / SP,
            gP = GP(IP, lP.x, PP, RP, fP),
            jP = GP(IP, lP.y, JP, AP, sP);
          this.addLineTo(gP, jP)
        }
        return this
      }
      isPointInside(PP) {
        let JP = !1;
        const RP = this._points.length;
        for (let AP = RP - 1, fP = 0; fP < RP; AP = fP++) {
          let RP = this._points[AP],
            sP = this._points[fP],
            SP = sP.x - RP.x,
            GP = sP.y - RP.y;
          if (Math.abs(GP) > Number.EPSILON) {
            if (GP < 0 && (RP = this._points[fP], SP = -SP, sP = this._points[AP], GP = -GP), PP.y < RP.y || PP.y > sP.y) continue;
            if (PP.y === RP.y && PP.x === RP.x) return !0;
            {
              const AP = GP * (PP.x - RP.x) - SP * (PP.y - RP.y);
              if (0 === AP) return !0;
              if (AP < 0) continue;
              JP = !JP
            }
          } else {
            if (PP.y !== RP.y) continue;
            if (sP.x <= PP.x && PP.x <= RP.x || RP.x <= PP.x && PP.x <= sP.x) return !0
          }
        }
        return JP
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let PP = this._length;
        if (this.closed) {
          const JP = this._points[this._points.length - 1];
          PP += this._points[0].subtract(JP).length()
        }
        return PP
      }
      area() {
        const PP = this._points.length;
        let JP = 0;
        for (let RP = PP - 1, AP = 0; AP < PP; RP = AP++) JP += this._points[RP].x * this._points[AP].y - this._points[AP].x * this._points[RP].y;
        return .5 * JP
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(PP) {
        if (PP < 0 || PP > 1) return sP.o.Zero();
        const JP = PP * this.length();
        let RP = 0;
        for (let AP = 0; AP < this._points.length; AP++) {
          const PP = (AP + 1) % this._points.length,
            fP = this._points[AP],
            SP = this._points[PP].subtract(fP),
            GP = SP.length() + RP;
          if (JP >= RP && JP <= GP) {
            const PP = SP.normalize(),
              AP = JP - RP;
            return new sP.o(fP.x + PP.x * AP, fP.y + PP.y * AP)
          }
          RP = GP
        }
        return sP.o.Zero()
      }
      static StartingAt(PP, JP) {
        return new wP(PP, JP)
      }
    }
    class IP {
      static CreateQuadraticBezier(PP, JP, RP, AP) {
        AP = AP > 2 ? AP : 3;
        const fP = [],
          SP = (PP, JP, RP, AP) => (1 - PP) * (1 - PP) * JP + 2 * PP * (1 - PP) * RP + PP * PP * AP;
        for (let GP = 0; GP <= AP; GP++) fP.push(new sP.s(SP(GP / AP, PP.x, JP.x, RP.x), SP(GP / AP, PP.y, JP.y, RP.y), SP(GP / AP, PP.z, JP.z, RP.z)));
        return new IP(fP)
      }
      static CreateCubicBezier(PP, JP, RP, AP, fP) {
        fP = fP > 3 ? fP : 4;
        const SP = [],
          GP = (PP, JP, RP, AP, fP) => (1 - PP) * (1 - PP) * (1 - PP) * JP + 3 * PP * (1 - PP) * (1 - PP) * RP + 3 * PP * PP * (1 - PP) * AP + PP * PP * PP * fP;
        for (let lP = 0; lP <= fP; lP++) SP.push(new sP.s(GP(lP / fP, PP.x, JP.x, RP.x, AP.x), GP(lP / fP, PP.y, JP.y, RP.y, AP.y), GP(lP / fP, PP.z, JP.z, RP.z, AP.z)));
        return new IP(SP)
      }
      static CreateHermiteSpline(PP, JP, RP, AP, fP) {
        const SP = [],
          GP = 1 / fP;
        for (let lP = 0; lP <= fP; lP++) SP.push(sP.s.Hermite(PP, JP, RP, AP, lP * GP));
        return new IP(SP)
      }
      static CreateCatmullRomSpline(PP, JP, RP) {
        const AP = [],
          fP = 1 / JP;
        let SP = 0;
        if (RP) {
          const RP = PP.length;
          for (let GP = 0; GP < RP; GP++) {
            SP = 0;
            for (let lP = 0; lP < JP; lP++) AP.push(sP.s.CatmullRom(PP[GP % RP], PP[(GP + 1) % RP], PP[(GP + 2) % RP], PP[(GP + 3) % RP], SP)), SP += fP
          }
          AP.push(AP[0])
        } else {
          const RP = [];
          RP.push(PP[0].clone()), RP.push(...PP), RP.push(PP[PP.length - 1].clone());
          let GP = 0;
          for (; GP < RP.length - 3; GP++) {
            SP = 0;
            for (let PP = 0; PP < JP; PP++) AP.push(sP.s.CatmullRom(RP[GP], RP[GP + 1], RP[GP + 2], RP[GP + 3], SP)), SP += fP
          }
          GP--, AP.push(sP.s.CatmullRom(RP[GP], RP[GP + 1], RP[GP + 2], RP[GP + 3], SP))
        }
        return new IP(AP)
      }
      static ArcThru3Points(PP, JP, RP) {
        let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          SP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const GP = [],
          lP = JP.subtract(PP),
          wP = RP.subtract(JP),
          gP = PP.subtract(RP),
          jP = sP.s.Cross(lP, wP),
          vP = jP.length();
        if (vP < Math.pow(10, -8)) return new IP(GP);
        const yP = lP.lengthSquared(),
          zP = wP.lengthSquared(),
          pP = gP.lengthSquared(),
          xP = jP.lengthSquared(),
          LP = .5 * lP.length() * wP.length() * gP.length() / vP,
          HP = -.5 * zP * sP.s.Dot(lP, gP) / xP,
          ZP = -.5 * pP * sP.s.Dot(lP, wP) / xP,
          nP = -.5 * yP * sP.s.Dot(wP, gP) / xP,
          DP = PP.scale(HP).add(JP.scale(ZP)).add(RP.scale(nP)),
          TP = PP.subtract(DP).normalize(),
          hP = sP.s.Cross(jP, TP).normalize();
        if (SP) {
          const JP = 2 * Math.PI / AP;
          for (let PP = 0; PP <= 2 * Math.PI; PP += JP) GP.push(DP.add(TP.scale(LP * Math.cos(PP)).add(hP.scale(LP * Math.sin(PP)))));
          GP.push(PP)
        } else {
          const JP = 1 / AP;
          let sP, SP = 0;
          do {
            sP = DP.add(TP.scale(LP * Math.cos(SP)).add(hP.scale(LP * Math.sin(SP)))), GP.push(sP), SP += JP
          } while (!sP.equalsWithEpsilon(RP, LP * JP * 1.1));
          GP.push(RP), fP && GP.push(PP)
        }
        return new IP(GP)
      }
      constructor(PP) {
        this._length = 0, this._points = PP, this._length = this._computeLength(PP)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (PP) {
        const JP = this._points[this._points.length - 1],
          RP = this._points.slice(),
          AP = PP.getPoints();
        for (let fP = 1; fP < AP.length; fP++) RP.push(AP[fP].subtract(AP[0]).add(JP));
        return new IP(RP)
      }
      _computeLength(PP) {
        let JP = 0;
        for (let RP = 1; RP < PP.length; RP++) JP += PP[RP].subtract(PP[RP - 1]).length();
        return JP
      }
    }
  },
  42694: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP
    });
    var AP = RP(42702);
    const fP = (PP, JP, RP) => PP ? PP.getClassName && "Mesh" === PP.getClassName() ? null : !PP.getClassName || "SubMesh" !== PP.getClassName() && "PhysicsBody" !== PP.getClassName() ? PP.clone ? PP.clone() : Array.isArray(PP) ? PP.slice() : RP && "object" === typeof PP ? {
      ...PP
    } : null : PP.clone(JP) : null;
    class sP {
      static DeepCopy(PP, JP, RP, sP) {
        let SP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const GP = function(PP) {
          const JP = [];
          do {
            const RP = Object.getOwnPropertyNames(PP);
            for (const PP of RP) - 1 === JP.indexOf(PP) && JP.push(PP)
          } while (PP = Object.getPrototypeOf(PP));
          return JP
        }(PP);
        for (const wP of GP) {
          if ("_" === wP[0] && (!sP || -1 === sP.indexOf(wP))) continue;
          if (wP.endsWith("Observable")) continue;
          if (RP && -1 !== RP.indexOf(wP)) continue;
          const GP = PP[wP],
            IP = typeof GP;
          if ("function" !== IP) try {
            if ("object" === IP)
              if (GP instanceof Uint8Array) JP[wP] = Uint8Array.from(GP);
              else if (GP instanceof Array) {
              if (JP[wP] = [], GP.length > 0)
                if ("object" == typeof GP[0])
                  for (let PP = 0; PP < GP.length; PP++) {
                    const RP = fP(GP[PP], JP, SP); - 1 === JP[wP].indexOf(RP) && JP[wP].push(RP)
                  } else JP[wP] = GP.slice(0)
            } else JP[wP] = fP(GP, JP, SP);
            else JP[wP] = GP
          } catch (lP) {
            AP.e.Warn(lP.message)
          }
        }
      }
    }
  },
  42702: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => AP
    });
    class AP {
      static _CheckLimit(PP, JP) {
        let RP = AP._LogLimitOutputs[PP];
        return RP ? RP.current++ : (RP = {
          limit: JP,
          current: 1
        }, AP._LogLimitOutputs[PP] = RP), RP.current <= RP.limit
      }
      static _GenerateLimitMessage(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const RP = AP._LogLimitOutputs[PP];
        if (!RP || !AP.MessageLimitReached) return;
        const fP = this._Levels[JP];
        RP.current === RP.limit && AP[fP.name](AP.MessageLimitReached.replace(/%LIMIT%/g, "" + RP.limit).replace(/%TYPE%/g, fP.name ?? ""))
      }
      static _AddLogEntry(PP) {
        AP._LogCache = PP + AP._LogCache, AP.OnNewCacheEntry && AP.OnNewCacheEntry(PP)
      }
      static _FormatMessage(PP) {
        const JP = PP => PP < 10 ? "0" + PP : "" + PP,
          RP = new Date;
        return "[" + JP(RP.getHours()) + ":" + JP(RP.getMinutes()) + ":" + JP(RP.getSeconds()) + "]: " + PP
      }
      static _LogDisabled(PP, JP) {}
      static _LogEnabled() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          JP = arguments.length > 1 ? arguments[1] : void 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        const fP = Array.isArray(JP) ? JP[0] : JP;
        if (void 0 !== RP && !AP._CheckLimit(fP, RP)) return;
        const sP = AP._FormatMessage(fP),
          SP = this._Levels[PP],
          GP = Array.isArray(JP) ? JP.slice(1) : [];
        SP.logFunc && SP.logFunc("BJS - " + sP, ...GP);
        const lP = `<div style='color:${SP.color}'>${sP}</div><br>`;
        AP._AddLogEntry(lP), AP._GenerateLimitMessage(fP, PP)
      }
      static get LogCache() {
        return AP._LogCache
      }
      static ClearLogCache() {
        AP._LogCache = "", AP._LogLimitOutputs = {}, AP.errorsCount = 0
      }
      static set LogLevels(PP) {
        AP.Log = AP._LogDisabled, AP.Warn = AP._LogDisabled, AP.Error = AP._LogDisabled;
        const JP = [AP.MessageLogLevel, AP.WarningLogLevel, AP.ErrorLogLevel];
        for (const RP of JP)
          if ((PP & RP) === RP) {
            const PP = this._Levels[RP];
            AP[PP.name] = AP._LogEnabled.bind(AP, RP)
          }
      }
    }
    AP.NoneLogLevel = 0, AP.MessageLogLevel = 1, AP.WarningLogLevel = 2, AP.ErrorLogLevel = 4, AP.AllLogLevel = 7, AP.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", AP._LogCache = "", AP._LogLimitOutputs = {}, AP._Levels = [{}, {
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
    }], AP.errorsCount = 0, AP.Log = AP._LogEnabled.bind(AP, AP.MessageLogLevel), AP.Warn = AP._LogEnabled.bind(AP, AP.WarningLogLevel), AP.Error = AP._LogEnabled.bind(AP, AP.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);