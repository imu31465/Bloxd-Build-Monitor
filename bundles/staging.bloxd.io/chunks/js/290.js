export const id = 290;
export const ids = [290];
export const modules = {
  43894: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      e: () => Ue,
      h: () => ge
    });
    var Be, fe = Pe(39582),
      Ee = Pe(39549);
    ! function(ee) {
      ee[ee.CW = 0] = "CW", ee[ee.CCW = 1] = "CCW"
    }(Be || (Be = {}));
    class Ne {
      static Interpolate(ee, Me, Pe, Be, fe) {
        if (0 === ee) return 0;
        const Ee = 1 - 3 * Be + 3 * Me,
          Ne = 3 * Be - 6 * Me,
          Qe = 3 * Me;
        let Fe = ee;
        for (let ge = 0; ge < 5; ge++) {
          const Me = Fe * Fe;
          Fe -= (Ee * (Me * Fe) + Ne * Me + Qe * Fe - ee) * (1 / (3 * Ee * Me + 2 * Ne * Fe + Qe)), Fe = Math.min(1, Math.max(0, Fe))
        }
        return 3 * Math.pow(1 - Fe, 2) * Fe * Pe + 3 * (1 - Fe) * Math.pow(Fe, 2) * fe + Math.pow(Fe, 3)
      }
    }
    class Qe {
      constructor(ee) {
        this._radians = ee, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(ee, Me) {
        const Pe = Me.subtract(ee),
          Be = Math.atan2(Pe.y, Pe.x);
        return new Qe(Be)
      }
      static BetweenTwoVectors(ee, Me) {
        let Pe = ee.lengthSquared() * Me.lengthSquared();
        if (0 === Pe) return new Qe(Math.PI / 2);
        Pe = Math.sqrt(Pe);
        let Be = ee.dot(Me) / Pe;
        Be = (0, fe.Clamp)(Be, -1, 1);
        const Ee = Math.acos(Be);
        return new Qe(Ee)
      }
      static FromRadians(ee) {
        return new Qe(ee)
      }
      static FromDegrees(ee) {
        return new Qe(ee * Math.PI / 180)
      }
    }
    class Fe {
      constructor(ee, Me, Pe) {
        this.startPoint = ee, this.midPoint = Me, this.endPoint = Pe;
        const Be = Math.pow(Me.x, 2) + Math.pow(Me.y, 2),
          fe = (Math.pow(ee.x, 2) + Math.pow(ee.y, 2) - Be) / 2,
          Ne = (Be - Math.pow(Pe.x, 2) - Math.pow(Pe.y, 2)) / 2,
          Fe = (ee.x - Me.x) * (Me.y - Pe.y) - (Me.x - Pe.x) * (ee.y - Me.y);
        this.centerPoint = new Ee.s((fe * (Me.y - Pe.y) - Ne * (ee.y - Me.y)) / Fe, ((ee.x - Me.x) * Ne - (Me.x - Pe.x) * fe) / Fe), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Qe.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const ge = this.startAngle.degrees();
        let Ue = Qe.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          Ke = Qe.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        Ue - ge > 180 && (Ue -= 360), Ue - ge < -180 && (Ue += 360), Ke - Ue > 180 && (Ke -= 360), Ke - Ue < -180 && (Ke += 360), this.orientation = Ue - ge < 0 ? 0 : 1, this.angle = Qe.FromDegrees(0 === this.orientation ? ge - Ke : Ke - ge)
      }
    }
    class ge {
      constructor(ee, Me) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Ee.s(ee, Me))
      }
      addLineTo(ee, Me) {
        if (this.closed) return this;
        const Pe = new Ee.s(ee, Me),
          Be = this._points[this._points.length - 1];
        return this._points.push(Pe), this._length += Pe.subtract(Be).length(), this
      }
      addArcTo(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Ne = this._points[this._points.length - 1],
          Qe = new Ee.s(ee, Me),
          ge = new Ee.s(Pe, Be),
          Ue = new Fe(Ne, Qe, ge);
        let Ke = Ue.angle.radians() / fe;
        0 === Ue.orientation && (Ke *= -1);
        let ke = Ue.startAngle.radians() + Ke;
        for (let Ee = 0; Ee < fe; Ee++) {
          const ee = Math.cos(ke) * Ue.radius + Ue.centerPoint.x,
            Me = Math.sin(ke) * Ue.radius + Ue.centerPoint.y;
          this.addLineTo(ee, Me), ke += Ke
        }
        return this
      }
      addQuadraticCurveTo(ee, Me, Pe, Be) {
        let fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Ee = (ee, Me, Pe, Be) => (1 - ee) * (1 - ee) * Me + 2 * ee * (1 - ee) * Pe + ee * ee * Be,
          Ne = this._points[this._points.length - 1];
        for (let Qe = 0; Qe <= fe; Qe++) {
          const Fe = Qe / fe,
            ge = Ee(Fe, Ne.x, ee, Pe),
            Ue = Ee(Fe, Ne.y, Me, Be);
          this.addLineTo(ge, Ue)
        }
        return this
      }
      addBezierCurveTo(ee, Me, Pe, Be, fe, Ee) {
        let Ne = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const Qe = (ee, Me, Pe, Be, fe) => (1 - ee) * (1 - ee) * (1 - ee) * Me + 3 * ee * (1 - ee) * (1 - ee) * Pe + 3 * ee * ee * (1 - ee) * Be + ee * ee * ee * fe,
          Fe = this._points[this._points.length - 1];
        for (let ge = 0; ge <= Ne; ge++) {
          const Ue = ge / Ne,
            Ke = Qe(Ue, Fe.x, ee, Pe, fe),
            ke = Qe(Ue, Fe.y, Me, Be, Ee);
          this.addLineTo(Ke, ke)
        }
        return this
      }
      isPointInside(ee) {
        let Me = !1;
        const Pe = this._points.length;
        for (let Be = Pe - 1, fe = 0; fe < Pe; Be = fe++) {
          let Pe = this._points[Be],
            Ee = this._points[fe],
            Ne = Ee.x - Pe.x,
            Qe = Ee.y - Pe.y;
          if (Math.abs(Qe) > Number.EPSILON) {
            if (Qe < 0 && (Pe = this._points[fe], Ne = -Ne, Ee = this._points[Be], Qe = -Qe), ee.y < Pe.y || ee.y > Ee.y) continue;
            if (ee.y === Pe.y && ee.x === Pe.x) return !0;
            {
              const Be = Qe * (ee.x - Pe.x) - Ne * (ee.y - Pe.y);
              if (0 === Be) return !0;
              if (Be < 0) continue;
              Me = !Me
            }
          } else {
            if (ee.y !== Pe.y) continue;
            if (Ee.x <= ee.x && ee.x <= Pe.x || Pe.x <= ee.x && ee.x <= Ee.x) return !0
          }
        }
        return Me
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let ee = this._length;
        if (this.closed) {
          const Me = this._points[this._points.length - 1];
          ee += this._points[0].subtract(Me).length()
        }
        return ee
      }
      area() {
        const ee = this._points.length;
        let Me = 0;
        for (let Pe = ee - 1, Be = 0; Be < ee; Pe = Be++) Me += this._points[Pe].x * this._points[Be].y - this._points[Be].x * this._points[Pe].y;
        return .5 * Me
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(ee) {
        if (ee < 0 || ee > 1) return Ee.s.Zero();
        const Me = ee * this.length();
        let Pe = 0;
        for (let Be = 0; Be < this._points.length; Be++) {
          const ee = (Be + 1) % this._points.length,
            fe = this._points[Be],
            Ne = this._points[ee].subtract(fe),
            Qe = Ne.length() + Pe;
          if (Me >= Pe && Me <= Qe) {
            const ee = Ne.normalize(),
              Be = Me - Pe;
            return new Ee.s(fe.x + ee.x * Be, fe.y + ee.y * Be)
          }
          Pe = Qe
        }
        return Ee.s.Zero()
      }
      static StartingAt(ee, Me) {
        return new ge(ee, Me)
      }
    }
    class Ue {
      static CreateQuadraticBezier(ee, Me, Pe, Be) {
        Be = Be > 2 ? Be : 3;
        const fe = [],
          Ne = (ee, Me, Pe, Be) => (1 - ee) * (1 - ee) * Me + 2 * ee * (1 - ee) * Pe + ee * ee * Be;
        for (let Qe = 0; Qe <= Be; Qe++) fe.push(new Ee.v(Ne(Qe / Be, ee.x, Me.x, Pe.x), Ne(Qe / Be, ee.y, Me.y, Pe.y), Ne(Qe / Be, ee.z, Me.z, Pe.z)));
        return new Ue(fe)
      }
      static CreateCubicBezier(ee, Me, Pe, Be, fe) {
        fe = fe > 3 ? fe : 4;
        const Ne = [],
          Qe = (ee, Me, Pe, Be, fe) => (1 - ee) * (1 - ee) * (1 - ee) * Me + 3 * ee * (1 - ee) * (1 - ee) * Pe + 3 * ee * ee * (1 - ee) * Be + ee * ee * ee * fe;
        for (let Fe = 0; Fe <= fe; Fe++) Ne.push(new Ee.v(Qe(Fe / fe, ee.x, Me.x, Pe.x, Be.x), Qe(Fe / fe, ee.y, Me.y, Pe.y, Be.y), Qe(Fe / fe, ee.z, Me.z, Pe.z, Be.z)));
        return new Ue(Ne)
      }
      static CreateHermiteSpline(ee, Me, Pe, Be, fe) {
        const Ne = [],
          Qe = 1 / fe;
        for (let Fe = 0; Fe <= fe; Fe++) Ne.push(Ee.v.Hermite(ee, Me, Pe, Be, Fe * Qe));
        return new Ue(Ne)
      }
      static CreateCatmullRomSpline(ee, Me, Pe) {
        const Be = [],
          fe = 1 / Me;
        let Ne = 0;
        if (Pe) {
          const Pe = ee.length;
          for (let Qe = 0; Qe < Pe; Qe++) {
            Ne = 0;
            for (let Fe = 0; Fe < Me; Fe++) Be.push(Ee.v.CatmullRom(ee[Qe % Pe], ee[(Qe + 1) % Pe], ee[(Qe + 2) % Pe], ee[(Qe + 3) % Pe], Ne)), Ne += fe
          }
          Be.push(Be[0])
        } else {
          const Pe = [];
          Pe.push(ee[0].clone()), Pe.push(...ee), Pe.push(ee[ee.length - 1].clone());
          let Qe = 0;
          for (; Qe < Pe.length - 3; Qe++) {
            Ne = 0;
            for (let ee = 0; ee < Me; ee++) Be.push(Ee.v.CatmullRom(Pe[Qe], Pe[Qe + 1], Pe[Qe + 2], Pe[Qe + 3], Ne)), Ne += fe
          }
          Qe--, Be.push(Ee.v.CatmullRom(Pe[Qe], Pe[Qe + 1], Pe[Qe + 2], Pe[Qe + 3], Ne))
        }
        return new Ue(Be)
      }
      static ArcThru3Points(ee, Me, Pe) {
        let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ne = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Qe = [],
          Fe = Me.subtract(ee),
          ge = Pe.subtract(Me),
          Ke = ee.subtract(Pe),
          ke = Ee.v.Cross(Fe, ge),
          ie = ke.length();
        if (ie < Math.pow(10, -8)) return new Ue(Qe);
        const de = Fe.lengthSquared(),
          me = ge.lengthSquared(),
          Oe = Ke.lengthSquared(),
          Re = ke.lengthSquared(),
          ue = .5 * Fe.length() * ge.length() * Ke.length() / ie,
          Ze = -.5 * me * Ee.v.Dot(Fe, Ke) / Re,
          Se = -.5 * Oe * Ee.v.Dot(Fe, ge) / Re,
          re = -.5 * de * Ee.v.Dot(ge, Ke) / Re,
          Ie = ee.scale(Ze).add(Me.scale(Se)).add(Pe.scale(re)),
          De = ee.subtract(Ie).normalize(),
          be = Ee.v.Cross(ke, De).normalize();
        if (Ne) {
          const Me = 2 * Math.PI / Be;
          for (let ee = 0; ee <= 2 * Math.PI; ee += Me) Qe.push(Ie.add(De.scale(ue * Math.cos(ee)).add(be.scale(ue * Math.sin(ee)))));
          Qe.push(ee)
        } else {
          const Me = 1 / Be;
          let Ee, Ne = 0;
          do {
            Ee = Ie.add(De.scale(ue * Math.cos(Ne)).add(be.scale(ue * Math.sin(Ne)))), Qe.push(Ee), Ne += Me
          } while (!Ee.equalsWithEpsilon(Pe, ue * Me * 1.1));
          Qe.push(Pe), fe && Qe.push(ee)
        }
        return new Ue(Qe)
      }
      constructor(ee) {
        this._length = 0, this._points = ee, this._length = this._computeLength(ee)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (ee) {
        const Me = this._points[this._points.length - 1],
          Pe = this._points.slice(),
          Be = ee.getPoints();
        for (let fe = 1; fe < Be.length; fe++) Pe.push(Be[fe].subtract(Be[0]).add(Me));
        return new Ue(Pe)
      }
      _computeLength(ee) {
        let Me = 0;
        for (let Pe = 1; Pe < ee.length; Pe++) Me += ee[Pe].subtract(ee[Pe - 1]).length();
        return Me
      }
    }
  },
  41285: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee
    });
    var Be = Pe(41287);
    const fe = (ee, Me, Pe) => ee ? ee.getClassName && "Mesh" === ee.getClassName() ? null : !ee.getClassName || "SubMesh" !== ee.getClassName() && "PhysicsBody" !== ee.getClassName() ? ee.clone ? ee.clone() : Array.isArray(ee) ? ee.slice() : Pe && "object" === typeof ee ? {
      ...ee
    } : null : ee.clone(Me) : null;
    class Ee {
      static DeepCopy(ee, Me, Pe, Ee) {
        let Ne = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Qe = function(ee) {
          const Me = [];
          do {
            const Pe = Object.getOwnPropertyNames(ee);
            for (const ee of Pe) - 1 === Me.indexOf(ee) && Me.push(ee)
          } while (ee = Object.getPrototypeOf(ee));
          return Me
        }(ee);
        for (const ge of Qe) {
          if ("_" === ge[0] && (!Ee || -1 === Ee.indexOf(ge))) continue;
          if (ge.endsWith("Observable")) continue;
          if (Pe && -1 !== Pe.indexOf(ge)) continue;
          const Qe = ee[ge],
            Ue = typeof Qe;
          if ("function" !== Ue) try {
            if ("object" === Ue)
              if (Qe instanceof Uint8Array) Me[ge] = Uint8Array.from(Qe);
              else if (Qe instanceof Array) {
              if (Me[ge] = [], Qe.length > 0)
                if ("object" == typeof Qe[0])
                  for (let ee = 0; ee < Qe.length; ee++) {
                    const Pe = fe(Qe[ee], Me, Ne); - 1 === Me[ge].indexOf(Pe) && Me[ge].push(Pe)
                  } else Me[ge] = Qe.slice(0)
            } else Me[ge] = fe(Qe, Me, Ne);
            else Me[ge] = Qe
          } catch (Fe) {
            Be.d.Warn(Fe.message)
          }
        }
      }
    }
  },
  41287: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      static _CheckLimit(ee, Me) {
        let Pe = Be._LogLimitOutputs[ee];
        return Pe ? Pe.current++ : (Pe = {
          limit: Me,
          current: 1
        }, Be._LogLimitOutputs[ee] = Pe), Pe.current <= Pe.limit
      }
      static _GenerateLimitMessage(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Pe = Be._LogLimitOutputs[ee];
        if (!Pe || !Be.MessageLimitReached) return;
        const fe = this._Levels[Me];
        Pe.current === Pe.limit && Be[fe.name](Be.MessageLimitReached.replace(/%LIMIT%/g, "" + Pe.limit).replace(/%TYPE%/g, fe.name ?? ""))
      }
      static _AddLogEntry(ee) {
        Be._LogCache = ee + Be._LogCache, Be.OnNewCacheEntry && Be.OnNewCacheEntry(ee)
      }
      static _FormatMessage(ee) {
        const Me = ee => ee < 10 ? "0" + ee : "" + ee,
          Pe = new Date;
        return "[" + Me(Pe.getHours()) + ":" + Me(Pe.getMinutes()) + ":" + Me(Pe.getSeconds()) + "]: " + ee
      }
      static _LogDisabled(ee, Me) {}
      static _LogEnabled() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Me = arguments.length > 1 ? arguments[1] : void 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        const fe = Array.isArray(Me) ? Me[0] : Me;
        if (void 0 !== Pe && !Be._CheckLimit(fe, Pe)) return;
        const Ee = Be._FormatMessage(fe),
          Ne = this._Levels[ee],
          Qe = Array.isArray(Me) ? Me.slice(1) : [];
        Ne.logFunc && Ne.logFunc("BJS - " + Ee, ...Qe);
        const Fe = `<div style='color:${Ne.color}'>${Ee}</div><br>`;
        Be._AddLogEntry(Fe), Be._GenerateLimitMessage(fe, ee)
      }
      static get LogCache() {
        return Be._LogCache
      }
      static ClearLogCache() {
        Be._LogCache = "", Be._LogLimitOutputs = {}, Be.errorsCount = 0
      }
      static set LogLevels(ee) {
        Be.Log = Be._LogDisabled, Be.Warn = Be._LogDisabled, Be.Error = Be._LogDisabled;
        const Me = [Be.MessageLogLevel, Be.WarningLogLevel, Be.ErrorLogLevel];
        for (const Pe of Me)
          if ((ee & Pe) === Pe) {
            const ee = this._Levels[Pe];
            Be[ee.name] = Be._LogEnabled.bind(Be, Pe)
          }
      }
    }
    Be.NoneLogLevel = 0, Be.MessageLogLevel = 1, Be.WarningLogLevel = 2, Be.ErrorLogLevel = 4, Be.AllLogLevel = 7, Be.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Be._LogCache = "", Be._LogLimitOutputs = {}, Be._Levels = [{}, {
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
    }], Be.errorsCount = 0, Be.Log = Be._LogEnabled.bind(Be, Be.MessageLogLevel), Be.Warn = Be._LogEnabled.bind(Be, Be.WarningLogLevel), Be.Error = Be._LogEnabled.bind(Be, Be.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);