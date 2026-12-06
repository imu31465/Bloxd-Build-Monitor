export const id = 303;
export const ids = [303];
export const modules = {
  44624: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ps,
      g: () => ps,
      k: () => hs
    });
    var ks, os = ts(40206),
      Es = ts(40170);
    ! function(ss) {
      ss[ss.CW = 0] = "CW", ss[ss.CCW = 1] = "CCW"
    }(ks || (ks = {}));
    class Ps {
      static Interpolate(ss, Cs, ts, ks, os) {
        if (0 === ss) return 0;
        const Es = 1 - 3 * ks + 3 * Cs,
          Ps = 3 * ks - 6 * Cs,
          Os = 3 * Cs;
        let zs = ss;
        for (let hs = 0; hs < 5; hs++) {
          const Cs = zs * zs;
          zs -= (Es * (Cs * zs) + Ps * Cs + Os * zs - ss) * (1 / (3 * Es * Cs + 2 * Ps * zs + Os)), zs = Math.min(1, Math.max(0, zs))
        }
        return 3 * Math.pow(1 - zs, 2) * zs * ts + 3 * (1 - zs) * Math.pow(zs, 2) * os + Math.pow(zs, 3)
      }
    }
    class Os {
      constructor(ss) {
        this._radians = ss, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(ss, Cs) {
        const ts = Cs.subtract(ss),
          ks = Math.atan2(ts.y, ts.x);
        return new Os(ks)
      }
      static BetweenTwoVectors(ss, Cs) {
        let ts = ss.lengthSquared() * Cs.lengthSquared();
        if (0 === ts) return new Os(Math.PI / 2);
        ts = Math.sqrt(ts);
        let ks = ss.dot(Cs) / ts;
        ks = (0, os.Clamp)(ks, -1, 1);
        const Es = Math.acos(ks);
        return new Os(Es)
      }
      static FromRadians(ss) {
        return new Os(ss)
      }
      static FromDegrees(ss) {
        return new Os(ss * Math.PI / 180)
      }
    }
    class zs {
      constructor(ss, Cs, ts) {
        this.startPoint = ss, this.midPoint = Cs, this.endPoint = ts;
        const ks = Math.pow(Cs.x, 2) + Math.pow(Cs.y, 2),
          os = (Math.pow(ss.x, 2) + Math.pow(ss.y, 2) - ks) / 2,
          Ps = (ks - Math.pow(ts.x, 2) - Math.pow(ts.y, 2)) / 2,
          zs = (ss.x - Cs.x) * (Cs.y - ts.y) - (Cs.x - ts.x) * (ss.y - Cs.y);
        this.centerPoint = new Es.n((os * (Cs.y - ts.y) - Ps * (ss.y - Cs.y)) / zs, ((ss.x - Cs.x) * Ps - (Cs.x - ts.x) * os) / zs), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Os.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const hs = this.startAngle.degrees();
        let ps = Os.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          xs = Os.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        ps - hs > 180 && (ps -= 360), ps - hs < -180 && (ps += 360), xs - ps > 180 && (xs -= 360), xs - ps < -180 && (xs += 360), this.orientation = ps - hs < 0 ? 0 : 1, this.angle = Os.FromDegrees(0 === this.orientation ? hs - xs : xs - hs)
      }
    }
    class hs {
      constructor(ss, Cs) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Es.n(ss, Cs))
      }
      addLineTo(ss, Cs) {
        if (this.closed) return this;
        const ts = new Es.n(ss, Cs),
          ks = this._points[this._points.length - 1];
        return this._points.push(ts), this._length += ts.subtract(ks).length(), this
      }
      addArcTo(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Ps = this._points[this._points.length - 1],
          Os = new Es.n(ss, Cs),
          hs = new Es.n(ts, ks),
          ps = new zs(Ps, Os, hs);
        let xs = ps.angle.radians() / os;
        0 === ps.orientation && (xs *= -1);
        let Ds = ps.startAngle.radians() + xs;
        for (let Es = 0; Es < os; Es++) {
          const ss = Math.cos(Ds) * ps.radius + ps.centerPoint.x,
            Cs = Math.sin(Ds) * ps.radius + ps.centerPoint.y;
          this.addLineTo(ss, Cs), Ds += xs
        }
        return this
      }
      addQuadraticCurveTo(ss, Cs, ts, ks) {
        let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Es = (ss, Cs, ts, ks) => (1 - ss) * (1 - ss) * Cs + 2 * ss * (1 - ss) * ts + ss * ss * ks,
          Ps = this._points[this._points.length - 1];
        for (let Os = 0; Os <= os; Os++) {
          const zs = Os / os,
            hs = Es(zs, Ps.x, ss, ts),
            ps = Es(zs, Ps.y, Cs, ks);
          this.addLineTo(hs, ps)
        }
        return this
      }
      addBezierCurveTo(ss, Cs, ts, ks, os, Es) {
        let Ps = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const Os = (ss, Cs, ts, ks, os) => (1 - ss) * (1 - ss) * (1 - ss) * Cs + 3 * ss * (1 - ss) * (1 - ss) * ts + 3 * ss * ss * (1 - ss) * ks + ss * ss * ss * os,
          zs = this._points[this._points.length - 1];
        for (let hs = 0; hs <= Ps; hs++) {
          const ps = hs / Ps,
            xs = Os(ps, zs.x, ss, ts, os),
            Ds = Os(ps, zs.y, Cs, ks, Es);
          this.addLineTo(xs, Ds)
        }
        return this
      }
      isPointInside(ss) {
        let Cs = !1;
        const ts = this._points.length;
        for (let ks = ts - 1, os = 0; os < ts; ks = os++) {
          let ts = this._points[ks],
            Es = this._points[os],
            Ps = Es.x - ts.x,
            Os = Es.y - ts.y;
          if (Math.abs(Os) > Number.EPSILON) {
            if (Os < 0 && (ts = this._points[os], Ps = -Ps, Es = this._points[ks], Os = -Os), ss.y < ts.y || ss.y > Es.y) continue;
            if (ss.y === ts.y && ss.x === ts.x) return !0;
            {
              const ks = Os * (ss.x - ts.x) - Ps * (ss.y - ts.y);
              if (0 === ks) return !0;
              if (ks < 0) continue;
              Cs = !Cs
            }
          } else {
            if (ss.y !== ts.y) continue;
            if (Es.x <= ss.x && ss.x <= ts.x || ts.x <= ss.x && ss.x <= Es.x) return !0
          }
        }
        return Cs
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let ss = this._length;
        if (this.closed) {
          const Cs = this._points[this._points.length - 1];
          ss += this._points[0].subtract(Cs).length()
        }
        return ss
      }
      area() {
        const ss = this._points.length;
        let Cs = 0;
        for (let ts = ss - 1, ks = 0; ks < ss; ts = ks++) Cs += this._points[ts].x * this._points[ks].y - this._points[ks].x * this._points[ts].y;
        return .5 * Cs
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(ss) {
        if (ss < 0 || ss > 1) return Es.n.Zero();
        const Cs = ss * this.length();
        let ts = 0;
        for (let ks = 0; ks < this._points.length; ks++) {
          const ss = (ks + 1) % this._points.length,
            os = this._points[ks],
            Ps = this._points[ss].subtract(os),
            Os = Ps.length() + ts;
          if (Cs >= ts && Cs <= Os) {
            const ss = Ps.normalize(),
              ks = Cs - ts;
            return new Es.n(os.x + ss.x * ks, os.y + ss.y * ks)
          }
          ts = Os
        }
        return Es.n.Zero()
      }
      static StartingAt(ss, Cs) {
        return new hs(ss, Cs)
      }
    }
    class ps {
      static CreateQuadraticBezier(ss, Cs, ts, ks) {
        ks = ks > 2 ? ks : 3;
        const os = [],
          Ps = (ss, Cs, ts, ks) => (1 - ss) * (1 - ss) * Cs + 2 * ss * (1 - ss) * ts + ss * ss * ks;
        for (let Os = 0; Os <= ks; Os++) os.push(new Es.r(Ps(Os / ks, ss.x, Cs.x, ts.x), Ps(Os / ks, ss.y, Cs.y, ts.y), Ps(Os / ks, ss.z, Cs.z, ts.z)));
        return new ps(os)
      }
      static CreateCubicBezier(ss, Cs, ts, ks, os) {
        os = os > 3 ? os : 4;
        const Ps = [],
          Os = (ss, Cs, ts, ks, os) => (1 - ss) * (1 - ss) * (1 - ss) * Cs + 3 * ss * (1 - ss) * (1 - ss) * ts + 3 * ss * ss * (1 - ss) * ks + ss * ss * ss * os;
        for (let zs = 0; zs <= os; zs++) Ps.push(new Es.r(Os(zs / os, ss.x, Cs.x, ts.x, ks.x), Os(zs / os, ss.y, Cs.y, ts.y, ks.y), Os(zs / os, ss.z, Cs.z, ts.z, ks.z)));
        return new ps(Ps)
      }
      static CreateHermiteSpline(ss, Cs, ts, ks, os) {
        const Ps = [],
          Os = 1 / os;
        for (let zs = 0; zs <= os; zs++) Ps.push(Es.r.Hermite(ss, Cs, ts, ks, zs * Os));
        return new ps(Ps)
      }
      static CreateCatmullRomSpline(ss, Cs, ts) {
        const ks = [],
          os = 1 / Cs;
        let Ps = 0;
        if (ts) {
          const ts = ss.length;
          for (let Os = 0; Os < ts; Os++) {
            Ps = 0;
            for (let zs = 0; zs < Cs; zs++) ks.push(Es.r.CatmullRom(ss[Os % ts], ss[(Os + 1) % ts], ss[(Os + 2) % ts], ss[(Os + 3) % ts], Ps)), Ps += os
          }
          ks.push(ks[0])
        } else {
          const ts = [];
          ts.push(ss[0].clone()), ts.push(...ss), ts.push(ss[ss.length - 1].clone());
          let Os = 0;
          for (; Os < ts.length - 3; Os++) {
            Ps = 0;
            for (let ss = 0; ss < Cs; ss++) ks.push(Es.r.CatmullRom(ts[Os], ts[Os + 1], ts[Os + 2], ts[Os + 3], Ps)), Ps += os
          }
          Os--, ks.push(Es.r.CatmullRom(ts[Os], ts[Os + 1], ts[Os + 2], ts[Os + 3], Ps))
        }
        return new ps(ks)
      }
      static ArcThru3Points(ss, Cs, ts) {
        let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          os = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Os = [],
          zs = Cs.subtract(ss),
          hs = ts.subtract(Cs),
          xs = ss.subtract(ts),
          Ds = Es.r.Cross(zs, hs),
          qs = Ds.length();
        if (qs < Math.pow(10, -8)) return new ps(Os);
        const fs = zs.lengthSquared(),
          Hs = hs.lengthSquared(),
          Ts = xs.lengthSquared(),
          Ms = Ds.lengthSquared(),
          ws = .5 * zs.length() * hs.length() * xs.length() / qs,
          Xs = -.5 * Hs * Es.r.Dot(zs, xs) / Ms,
          As = -.5 * Ts * Es.r.Dot(zs, hs) / Ms,
          Ss = -.5 * fs * Es.r.Dot(hs, xs) / Ms,
          us = ss.scale(Xs).add(Cs.scale(As)).add(ts.scale(Ss)),
          ns = ss.subtract(us).normalize(),
          vs = Es.r.Cross(Ds, ns).normalize();
        if (Ps) {
          const Cs = 2 * Math.PI / ks;
          for (let ss = 0; ss <= 2 * Math.PI; ss += Cs) Os.push(us.add(ns.scale(ws * Math.cos(ss)).add(vs.scale(ws * Math.sin(ss)))));
          Os.push(ss)
        } else {
          const Cs = 1 / ks;
          let Es, Ps = 0;
          do {
            Es = us.add(ns.scale(ws * Math.cos(Ps)).add(vs.scale(ws * Math.sin(Ps)))), Os.push(Es), Ps += Cs
          } while (!Es.equalsWithEpsilon(ts, ws * Cs * 1.1));
          Os.push(ts), os && Os.push(ss)
        }
        return new ps(Os)
      }
      constructor(ss) {
        this._length = 0, this._points = ss, this._length = this._computeLength(ss)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (ss) {
        const Cs = this._points[this._points.length - 1],
          ts = this._points.slice(),
          ks = ss.getPoints();
        for (let os = 1; os < ks.length; os++) ts.push(ks[os].subtract(ks[0]).add(Cs));
        return new ps(ts)
      }
      _computeLength(ss) {
        let Cs = 0;
        for (let ts = 1; ts < ss.length; ts++) Cs += ss[ts].subtract(ss[ts - 1]).length();
        return Cs
      }
    }
  },
  41868: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es
    });
    var ks = ts(41872);
    const os = (ss, Cs, ts) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : ts && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Cs) : null;
    class Es {
      static DeepCopy(ss, Cs, ts, Es) {
        let Ps = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Os = function(ss) {
          const Cs = [];
          do {
            const ts = Object.getOwnPropertyNames(ss);
            for (const ss of ts) - 1 === Cs.indexOf(ss) && Cs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Cs
        }(ss);
        for (const hs of Os) {
          if ("_" === hs[0] && (!Es || -1 === Es.indexOf(hs))) continue;
          if (hs.endsWith("Observable")) continue;
          if (ts && -1 !== ts.indexOf(hs)) continue;
          const Os = ss[hs],
            ps = typeof Os;
          if ("function" !== ps) try {
            if ("object" === ps)
              if (Os instanceof Uint8Array) Cs[hs] = Uint8Array.from(Os);
              else if (Os instanceof Array) {
              if (Cs[hs] = [], Os.length > 0)
                if ("object" == typeof Os[0])
                  for (let ss = 0; ss < Os.length; ss++) {
                    const ts = os(Os[ss], Cs, Ps); - 1 === Cs[hs].indexOf(ts) && Cs[hs].push(ts)
                  } else Cs[hs] = Os.slice(0)
            } else Cs[hs] = os(Os, Cs, Ps);
            else Cs[hs] = Os
          } catch (zs) {
            ks.e.Warn(zs.message)
          }
        }
      }
    }
  },
  41872: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      static _CheckLimit(ss, Cs) {
        let ts = ks._LogLimitOutputs[ss];
        return ts ? ts.current++ : (ts = {
          limit: Cs,
          current: 1
        }, ks._LogLimitOutputs[ss] = ts), ts.current <= ts.limit
      }
      static _GenerateLimitMessage(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ts = ks._LogLimitOutputs[ss];
        if (!ts || !ks.MessageLimitReached) return;
        const os = this._Levels[Cs];
        ts.current === ts.limit && ks[os.name](ks.MessageLimitReached.replace(/%LIMIT%/g, "" + ts.limit).replace(/%TYPE%/g, os.name ?? ""))
      }
      static _AddLogEntry(ss) {
        ks._LogCache = ss + ks._LogCache, ks.OnNewCacheEntry && ks.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Cs = ss => ss < 10 ? "0" + ss : "" + ss,
          ts = new Date;
        return "[" + Cs(ts.getHours()) + ":" + Cs(ts.getMinutes()) + ":" + Cs(ts.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Cs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Cs = arguments.length > 1 ? arguments[1] : void 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        const os = Array.isArray(Cs) ? Cs[0] : Cs;
        if (void 0 !== ts && !ks._CheckLimit(os, ts)) return;
        const Es = ks._FormatMessage(os),
          Ps = this._Levels[ss],
          Os = Array.isArray(Cs) ? Cs.slice(1) : [];
        Ps.logFunc && Ps.logFunc("BJS - " + Es, ...Os);
        const zs = `<div style='color:${Ps.color}'>${Es}</div><br>`;
        ks._AddLogEntry(zs), ks._GenerateLimitMessage(os, ss)
      }
      static get LogCache() {
        return ks._LogCache
      }
      static ClearLogCache() {
        ks._LogCache = "", ks._LogLimitOutputs = {}, ks.errorsCount = 0
      }
      static set LogLevels(ss) {
        ks.Log = ks._LogDisabled, ks.Warn = ks._LogDisabled, ks.Error = ks._LogDisabled;
        const Cs = [ks.MessageLogLevel, ks.WarningLogLevel, ks.ErrorLogLevel];
        for (const ts of Cs)
          if ((ss & ts) === ts) {
            const ss = this._Levels[ts];
            ks[ss.name] = ks._LogEnabled.bind(ks, ts)
          }
      }
    }
    ks.NoneLogLevel = 0, ks.MessageLogLevel = 1, ks.WarningLogLevel = 2, ks.ErrorLogLevel = 4, ks.AllLogLevel = 7, ks.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", ks._LogCache = "", ks._LogLimitOutputs = {}, ks._Levels = [{}, {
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
    }], ks.errorsCount = 0, ks.Log = ks._LogEnabled.bind(ks, ks.MessageLogLevel), ks.Warn = ks._LogEnabled.bind(ks, ks.WarningLogLevel), ks.Error = ks._LogEnabled.bind(ks, ks.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);