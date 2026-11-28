export const id = 279;
export const ids = [279];
export const modules = {
  42921: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Wt,
      i: () => Jt,
      k: () => Ct
    });
    var dt, qt = bt(38584),
      Kt = bt(38548);
    ! function(tt) {
      tt[tt.CW = 0] = "CW", tt[tt.CCW = 1] = "CCW"
    }(dt || (dt = {}));
    class Wt {
      static Interpolate(tt, jt, bt, dt, qt) {
        if (0 === tt) return 0;
        const Kt = 1 - 3 * dt + 3 * jt,
          Wt = 3 * dt - 6 * jt,
          Dt = 3 * jt;
        let Qt = tt;
        for (let Ct = 0; Ct < 5; Ct++) {
          const jt = Qt * Qt;
          Qt -= (Kt * (jt * Qt) + Wt * jt + Dt * Qt - tt) * (1 / (3 * Kt * jt + 2 * Wt * Qt + Dt)), Qt = Math.min(1, Math.max(0, Qt))
        }
        return 3 * Math.pow(1 - Qt, 2) * Qt * bt + 3 * (1 - Qt) * Math.pow(Qt, 2) * qt + Math.pow(Qt, 3)
      }
    }
    class Dt {
      constructor(tt) {
        this._radians = tt, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(tt, jt) {
        const bt = jt.subtract(tt),
          dt = Math.atan2(bt.y, bt.x);
        return new Dt(dt)
      }
      static BetweenTwoVectors(tt, jt) {
        let bt = tt.lengthSquared() * jt.lengthSquared();
        if (0 === bt) return new Dt(Math.PI / 2);
        bt = Math.sqrt(bt);
        let dt = tt.dot(jt) / bt;
        dt = (0, qt.Clamp)(dt, -1, 1);
        const Kt = Math.acos(dt);
        return new Dt(Kt)
      }
      static FromRadians(tt) {
        return new Dt(tt)
      }
      static FromDegrees(tt) {
        return new Dt(tt * Math.PI / 180)
      }
    }
    class Qt {
      constructor(tt, jt, bt) {
        this.startPoint = tt, this.midPoint = jt, this.endPoint = bt;
        const dt = Math.pow(jt.x, 2) + Math.pow(jt.y, 2),
          qt = (Math.pow(tt.x, 2) + Math.pow(tt.y, 2) - dt) / 2,
          Wt = (dt - Math.pow(bt.x, 2) - Math.pow(bt.y, 2)) / 2,
          Qt = (tt.x - jt.x) * (jt.y - bt.y) - (jt.x - bt.x) * (tt.y - jt.y);
        this.centerPoint = new Kt.n((qt * (jt.y - bt.y) - Wt * (tt.y - jt.y)) / Qt, ((tt.x - jt.x) * Wt - (jt.x - bt.x) * qt) / Qt), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Dt.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const Ct = this.startAngle.degrees();
        let Jt = Dt.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          Vt = Dt.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        Jt - Ct > 180 && (Jt -= 360), Jt - Ct < -180 && (Jt += 360), Vt - Jt > 180 && (Vt -= 360), Vt - Jt < -180 && (Vt += 360), this.orientation = Jt - Ct < 0 ? 0 : 1, this.angle = Dt.FromDegrees(0 === this.orientation ? Ct - Vt : Vt - Ct)
      }
    }
    class Ct {
      constructor(tt, jt) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Kt.n(tt, jt))
      }
      addLineTo(tt, jt) {
        if (this.closed) return this;
        const bt = new Kt.n(tt, jt),
          dt = this._points[this._points.length - 1];
        return this._points.push(bt), this._length += bt.subtract(dt).length(), this
      }
      addArcTo(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Wt = this._points[this._points.length - 1],
          Dt = new Kt.n(tt, jt),
          Ct = new Kt.n(bt, dt),
          Jt = new Qt(Wt, Dt, Ct);
        let Vt = Jt.angle.radians() / qt;
        0 === Jt.orientation && (Vt *= -1);
        let pt = Jt.startAngle.radians() + Vt;
        for (let Kt = 0; Kt < qt; Kt++) {
          const tt = Math.cos(pt) * Jt.radius + Jt.centerPoint.x,
            jt = Math.sin(pt) * Jt.radius + Jt.centerPoint.y;
          this.addLineTo(tt, jt), pt += Vt
        }
        return this
      }
      addQuadraticCurveTo(tt, jt, bt, dt) {
        let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Kt = (tt, jt, bt, dt) => (1 - tt) * (1 - tt) * jt + 2 * tt * (1 - tt) * bt + tt * tt * dt,
          Wt = this._points[this._points.length - 1];
        for (let Dt = 0; Dt <= qt; Dt++) {
          const Qt = Dt / qt,
            Ct = Kt(Qt, Wt.x, tt, bt),
            Jt = Kt(Qt, Wt.y, jt, dt);
          this.addLineTo(Ct, Jt)
        }
        return this
      }
      addBezierCurveTo(tt, jt, bt, dt, qt, Kt) {
        let Wt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const Dt = (tt, jt, bt, dt, qt) => (1 - tt) * (1 - tt) * (1 - tt) * jt + 3 * tt * (1 - tt) * (1 - tt) * bt + 3 * tt * tt * (1 - tt) * dt + tt * tt * tt * qt,
          Qt = this._points[this._points.length - 1];
        for (let Ct = 0; Ct <= Wt; Ct++) {
          const Jt = Ct / Wt,
            Vt = Dt(Jt, Qt.x, tt, bt, qt),
            pt = Dt(Jt, Qt.y, jt, dt, Kt);
          this.addLineTo(Vt, pt)
        }
        return this
      }
      isPointInside(tt) {
        let jt = !1;
        const bt = this._points.length;
        for (let dt = bt - 1, qt = 0; qt < bt; dt = qt++) {
          let bt = this._points[dt],
            Kt = this._points[qt],
            Wt = Kt.x - bt.x,
            Dt = Kt.y - bt.y;
          if (Math.abs(Dt) > Number.EPSILON) {
            if (Dt < 0 && (bt = this._points[qt], Wt = -Wt, Kt = this._points[dt], Dt = -Dt), tt.y < bt.y || tt.y > Kt.y) continue;
            if (tt.y === bt.y && tt.x === bt.x) return !0;
            {
              const dt = Dt * (tt.x - bt.x) - Wt * (tt.y - bt.y);
              if (0 === dt) return !0;
              if (dt < 0) continue;
              jt = !jt
            }
          } else {
            if (tt.y !== bt.y) continue;
            if (Kt.x <= tt.x && tt.x <= bt.x || bt.x <= tt.x && tt.x <= Kt.x) return !0
          }
        }
        return jt
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let tt = this._length;
        if (this.closed) {
          const jt = this._points[this._points.length - 1];
          tt += this._points[0].subtract(jt).length()
        }
        return tt
      }
      area() {
        const tt = this._points.length;
        let jt = 0;
        for (let bt = tt - 1, dt = 0; dt < tt; bt = dt++) jt += this._points[bt].x * this._points[dt].y - this._points[dt].x * this._points[bt].y;
        return .5 * jt
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(tt) {
        if (tt < 0 || tt > 1) return Kt.n.Zero();
        const jt = tt * this.length();
        let bt = 0;
        for (let dt = 0; dt < this._points.length; dt++) {
          const tt = (dt + 1) % this._points.length,
            qt = this._points[dt],
            Wt = this._points[tt].subtract(qt),
            Dt = Wt.length() + bt;
          if (jt >= bt && jt <= Dt) {
            const tt = Wt.normalize(),
              dt = jt - bt;
            return new Kt.n(qt.x + tt.x * dt, qt.y + tt.y * dt)
          }
          bt = Dt
        }
        return Kt.n.Zero()
      }
      static StartingAt(tt, jt) {
        return new Ct(tt, jt)
      }
    }
    class Jt {
      static CreateQuadraticBezier(tt, jt, bt, dt) {
        dt = dt > 2 ? dt : 3;
        const qt = [],
          Wt = (tt, jt, bt, dt) => (1 - tt) * (1 - tt) * jt + 2 * tt * (1 - tt) * bt + tt * tt * dt;
        for (let Dt = 0; Dt <= dt; Dt++) qt.push(new Kt.o(Wt(Dt / dt, tt.x, jt.x, bt.x), Wt(Dt / dt, tt.y, jt.y, bt.y), Wt(Dt / dt, tt.z, jt.z, bt.z)));
        return new Jt(qt)
      }
      static CreateCubicBezier(tt, jt, bt, dt, qt) {
        qt = qt > 3 ? qt : 4;
        const Wt = [],
          Dt = (tt, jt, bt, dt, qt) => (1 - tt) * (1 - tt) * (1 - tt) * jt + 3 * tt * (1 - tt) * (1 - tt) * bt + 3 * tt * tt * (1 - tt) * dt + tt * tt * tt * qt;
        for (let Qt = 0; Qt <= qt; Qt++) Wt.push(new Kt.o(Dt(Qt / qt, tt.x, jt.x, bt.x, dt.x), Dt(Qt / qt, tt.y, jt.y, bt.y, dt.y), Dt(Qt / qt, tt.z, jt.z, bt.z, dt.z)));
        return new Jt(Wt)
      }
      static CreateHermiteSpline(tt, jt, bt, dt, qt) {
        const Wt = [],
          Dt = 1 / qt;
        for (let Qt = 0; Qt <= qt; Qt++) Wt.push(Kt.o.Hermite(tt, jt, bt, dt, Qt * Dt));
        return new Jt(Wt)
      }
      static CreateCatmullRomSpline(tt, jt, bt) {
        const dt = [],
          qt = 1 / jt;
        let Wt = 0;
        if (bt) {
          const bt = tt.length;
          for (let Dt = 0; Dt < bt; Dt++) {
            Wt = 0;
            for (let Qt = 0; Qt < jt; Qt++) dt.push(Kt.o.CatmullRom(tt[Dt % bt], tt[(Dt + 1) % bt], tt[(Dt + 2) % bt], tt[(Dt + 3) % bt], Wt)), Wt += qt
          }
          dt.push(dt[0])
        } else {
          const bt = [];
          bt.push(tt[0].clone()), bt.push(...tt), bt.push(tt[tt.length - 1].clone());
          let Dt = 0;
          for (; Dt < bt.length - 3; Dt++) {
            Wt = 0;
            for (let tt = 0; tt < jt; tt++) dt.push(Kt.o.CatmullRom(bt[Dt], bt[Dt + 1], bt[Dt + 2], bt[Dt + 3], Wt)), Wt += qt
          }
          Dt--, dt.push(Kt.o.CatmullRom(bt[Dt], bt[Dt + 1], bt[Dt + 2], bt[Dt + 3], Wt))
        }
        return new Jt(dt)
      }
      static ArcThru3Points(tt, jt, bt) {
        let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          qt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Wt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Dt = [],
          Qt = jt.subtract(tt),
          Ct = bt.subtract(jt),
          Vt = tt.subtract(bt),
          pt = Kt.o.Cross(Qt, Ct),
          It = pt.length();
        if (It < Math.pow(10, -8)) return new Jt(Dt);
        const Tt = Qt.lengthSquared(),
          nt = Ct.lengthSquared(),
          ot = Vt.lengthSquared(),
          rt = pt.lengthSquared(),
          it = .5 * Qt.length() * Ct.length() * Vt.length() / It,
          Rt = -.5 * nt * Kt.o.Dot(Qt, Vt) / rt,
          zt = -.5 * ot * Kt.o.Dot(Qt, Ct) / rt,
          lt = -.5 * Tt * Kt.o.Dot(Ct, Vt) / rt,
          Bt = tt.scale(Rt).add(jt.scale(zt)).add(bt.scale(lt)),
          Yt = tt.subtract(Bt).normalize(),
          Nt = Kt.o.Cross(pt, Yt).normalize();
        if (Wt) {
          const jt = 2 * Math.PI / dt;
          for (let tt = 0; tt <= 2 * Math.PI; tt += jt) Dt.push(Bt.add(Yt.scale(it * Math.cos(tt)).add(Nt.scale(it * Math.sin(tt)))));
          Dt.push(tt)
        } else {
          const jt = 1 / dt;
          let Kt, Wt = 0;
          do {
            Kt = Bt.add(Yt.scale(it * Math.cos(Wt)).add(Nt.scale(it * Math.sin(Wt)))), Dt.push(Kt), Wt += jt
          } while (!Kt.equalsWithEpsilon(bt, it * jt * 1.1));
          Dt.push(bt), qt && Dt.push(tt)
        }
        return new Jt(Dt)
      }
      constructor(tt) {
        this._length = 0, this._points = tt, this._length = this._computeLength(tt)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (tt) {
        const jt = this._points[this._points.length - 1],
          bt = this._points.slice(),
          dt = tt.getPoints();
        for (let qt = 1; qt < dt.length; qt++) bt.push(dt[qt].subtract(dt[0]).add(jt));
        return new Jt(bt)
      }
      _computeLength(tt) {
        let jt = 0;
        for (let bt = 1; bt < tt.length; bt++) jt += tt[bt].subtract(tt[bt - 1]).length();
        return jt
      }
    }
  },
  40185: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt
    });
    var dt = bt(40187);
    const qt = (tt, jt, bt) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : bt && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(jt) : null;
    class Kt {
      static DeepCopy(tt, jt, bt, Kt) {
        let Wt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Dt = function(tt) {
          const jt = [];
          do {
            const bt = Object.getOwnPropertyNames(tt);
            for (const tt of bt) - 1 === jt.indexOf(tt) && jt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return jt
        }(tt);
        for (const Ct of Dt) {
          if ("_" === Ct[0] && (!Kt || -1 === Kt.indexOf(Ct))) continue;
          if (Ct.endsWith("Observable")) continue;
          if (bt && -1 !== bt.indexOf(Ct)) continue;
          const Dt = tt[Ct],
            Jt = typeof Dt;
          if ("function" !== Jt) try {
            if ("object" === Jt)
              if (Dt instanceof Uint8Array) jt[Ct] = Uint8Array.from(Dt);
              else if (Dt instanceof Array) {
              if (jt[Ct] = [], Dt.length > 0)
                if ("object" == typeof Dt[0])
                  for (let tt = 0; tt < Dt.length; tt++) {
                    const bt = qt(Dt[tt], jt, Wt); - 1 === jt[Ct].indexOf(bt) && jt[Ct].push(bt)
                  } else jt[Ct] = Dt.slice(0)
            } else jt[Ct] = qt(Dt, jt, Wt);
            else jt[Ct] = Dt
          } catch (Qt) {
            dt.d.Warn(Qt.message)
          }
        }
      }
    }
  },
  40187: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    class dt {
      static _CheckLimit(tt, jt) {
        let bt = dt._LogLimitOutputs[tt];
        return bt ? bt.current++ : (bt = {
          limit: jt,
          current: 1
        }, dt._LogLimitOutputs[tt] = bt), bt.current <= bt.limit
      }
      static _GenerateLimitMessage(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const bt = dt._LogLimitOutputs[tt];
        if (!bt || !dt.MessageLimitReached) return;
        const qt = this._Levels[jt];
        bt.current === bt.limit && dt[qt.name](dt.MessageLimitReached.replace(/%LIMIT%/g, "" + bt.limit).replace(/%TYPE%/g, qt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        dt._LogCache = tt + dt._LogCache, dt.OnNewCacheEntry && dt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const jt = tt => tt < 10 ? "0" + tt : "" + tt,
          bt = new Date;
        return "[" + jt(bt.getHours()) + ":" + jt(bt.getMinutes()) + ":" + jt(bt.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, jt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          jt = arguments.length > 1 ? arguments[1] : void 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        const qt = Array.isArray(jt) ? jt[0] : jt;
        if (void 0 !== bt && !dt._CheckLimit(qt, bt)) return;
        const Kt = dt._FormatMessage(qt),
          Wt = this._Levels[tt],
          Dt = Array.isArray(jt) ? jt.slice(1) : [];
        Wt.logFunc && Wt.logFunc("BJS - " + Kt, ...Dt);
        const Qt = `<div style='color:${Wt.color}'>${Kt}</div><br>`;
        dt._AddLogEntry(Qt), dt._GenerateLimitMessage(qt, tt)
      }
      static get LogCache() {
        return dt._LogCache
      }
      static ClearLogCache() {
        dt._LogCache = "", dt._LogLimitOutputs = {}, dt.errorsCount = 0
      }
      static set LogLevels(tt) {
        dt.Log = dt._LogDisabled, dt.Warn = dt._LogDisabled, dt.Error = dt._LogDisabled;
        const jt = [dt.MessageLogLevel, dt.WarningLogLevel, dt.ErrorLogLevel];
        for (const bt of jt)
          if ((tt & bt) === bt) {
            const tt = this._Levels[bt];
            dt[tt.name] = dt._LogEnabled.bind(dt, bt)
          }
      }
    }
    dt.NoneLogLevel = 0, dt.MessageLogLevel = 1, dt.WarningLogLevel = 2, dt.ErrorLogLevel = 4, dt.AllLogLevel = 7, dt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", dt._LogCache = "", dt._LogLimitOutputs = {}, dt._Levels = [{}, {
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
    }], dt.errorsCount = 0, dt.Log = dt._LogEnabled.bind(dt, dt.MessageLogLevel), dt.Warn = dt._LogEnabled.bind(dt, dt.WarningLogLevel), dt.Error = dt._LogEnabled.bind(dt, dt.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);