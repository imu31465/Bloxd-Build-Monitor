export const id = 304;
export const ids = [304];
export const modules = {
  44811: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ys,
      f: () => qs,
      j: () => Es
    });
    var fs, Bs = xs(40301),
      Gs = xs(40273);
    ! function(ss) {
      ss[ss.CW = 0] = "CW", ss[ss.CCW = 1] = "CCW"
    }(fs || (fs = {}));
    class Ys {
      static Interpolate(ss, ds, xs, fs, Bs) {
        if (0 === ss) return 0;
        const Gs = 1 - 3 * fs + 3 * ds,
          Ys = 3 * fs - 6 * ds,
          Xs = 3 * ds;
        let rs = ss;
        for (let Es = 0; Es < 5; Es++) {
          const ds = rs * rs;
          rs -= (Gs * (ds * rs) + Ys * ds + Xs * rs - ss) * (1 / (3 * Gs * ds + 2 * Ys * rs + Xs)), rs = Math.min(1, Math.max(0, rs))
        }
        return 3 * Math.pow(1 - rs, 2) * rs * xs + 3 * (1 - rs) * Math.pow(rs, 2) * Bs + Math.pow(rs, 3)
      }
    }
    class Xs {
      constructor(ss) {
        this._radians = ss, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(ss, ds) {
        const xs = ds.subtract(ss),
          fs = Math.atan2(xs.y, xs.x);
        return new Xs(fs)
      }
      static BetweenTwoVectors(ss, ds) {
        let xs = ss.lengthSquared() * ds.lengthSquared();
        if (0 === xs) return new Xs(Math.PI / 2);
        xs = Math.sqrt(xs);
        let fs = ss.dot(ds) / xs;
        fs = (0, Bs.Clamp)(fs, -1, 1);
        const Gs = Math.acos(fs);
        return new Xs(Gs)
      }
      static FromRadians(ss) {
        return new Xs(ss)
      }
      static FromDegrees(ss) {
        return new Xs(ss * Math.PI / 180)
      }
    }
    class rs {
      constructor(ss, ds, xs) {
        this.startPoint = ss, this.midPoint = ds, this.endPoint = xs;
        const fs = Math.pow(ds.x, 2) + Math.pow(ds.y, 2),
          Bs = (Math.pow(ss.x, 2) + Math.pow(ss.y, 2) - fs) / 2,
          Ys = (fs - Math.pow(xs.x, 2) - Math.pow(xs.y, 2)) / 2,
          rs = (ss.x - ds.x) * (ds.y - xs.y) - (ds.x - xs.x) * (ss.y - ds.y);
        this.centerPoint = new Gs.m((Bs * (ds.y - xs.y) - Ys * (ss.y - ds.y)) / rs, ((ss.x - ds.x) * Ys - (ds.x - xs.x) * Bs) / rs), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Xs.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const Es = this.startAngle.degrees();
        let qs = Xs.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          Ns = Xs.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        qs - Es > 180 && (qs -= 360), qs - Es < -180 && (qs += 360), Ns - qs > 180 && (Ns -= 360), Ns - qs < -180 && (Ns += 360), this.orientation = qs - Es < 0 ? 0 : 1, this.angle = Xs.FromDegrees(0 === this.orientation ? Es - Ns : Ns - Es)
      }
    }
    class Es {
      constructor(ss, ds) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Gs.m(ss, ds))
      }
      addLineTo(ss, ds) {
        if (this.closed) return this;
        const xs = new Gs.m(ss, ds),
          fs = this._points[this._points.length - 1];
        return this._points.push(xs), this._length += xs.subtract(fs).length(), this
      }
      addArcTo(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Ys = this._points[this._points.length - 1],
          Xs = new Gs.m(ss, ds),
          Es = new Gs.m(xs, fs),
          qs = new rs(Ys, Xs, Es);
        let Ns = qs.angle.radians() / Bs;
        0 === qs.orientation && (Ns *= -1);
        let Ks = qs.startAngle.radians() + Ns;
        for (let Gs = 0; Gs < Bs; Gs++) {
          const ss = Math.cos(Ks) * qs.radius + qs.centerPoint.x,
            ds = Math.sin(Ks) * qs.radius + qs.centerPoint.y;
          this.addLineTo(ss, ds), Ks += Ns
        }
        return this
      }
      addQuadraticCurveTo(ss, ds, xs, fs) {
        let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Gs = (ss, ds, xs, fs) => (1 - ss) * (1 - ss) * ds + 2 * ss * (1 - ss) * xs + ss * ss * fs,
          Ys = this._points[this._points.length - 1];
        for (let Xs = 0; Xs <= Bs; Xs++) {
          const rs = Xs / Bs,
            Es = Gs(rs, Ys.x, ss, xs),
            qs = Gs(rs, Ys.y, ds, fs);
          this.addLineTo(Es, qs)
        }
        return this
      }
      addBezierCurveTo(ss, ds, xs, fs, Bs, Gs) {
        let Ys = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const Xs = (ss, ds, xs, fs, Bs) => (1 - ss) * (1 - ss) * (1 - ss) * ds + 3 * ss * (1 - ss) * (1 - ss) * xs + 3 * ss * ss * (1 - ss) * fs + ss * ss * ss * Bs,
          rs = this._points[this._points.length - 1];
        for (let Es = 0; Es <= Ys; Es++) {
          const qs = Es / Ys,
            Ns = Xs(qs, rs.x, ss, xs, Bs),
            Ks = Xs(qs, rs.y, ds, fs, Gs);
          this.addLineTo(Ns, Ks)
        }
        return this
      }
      isPointInside(ss) {
        let ds = !1;
        const xs = this._points.length;
        for (let fs = xs - 1, Bs = 0; Bs < xs; fs = Bs++) {
          let xs = this._points[fs],
            Gs = this._points[Bs],
            Ys = Gs.x - xs.x,
            Xs = Gs.y - xs.y;
          if (Math.abs(Xs) > Number.EPSILON) {
            if (Xs < 0 && (xs = this._points[Bs], Ys = -Ys, Gs = this._points[fs], Xs = -Xs), ss.y < xs.y || ss.y > Gs.y) continue;
            if (ss.y === xs.y && ss.x === xs.x) return !0;
            {
              const fs = Xs * (ss.x - xs.x) - Ys * (ss.y - xs.y);
              if (0 === fs) return !0;
              if (fs < 0) continue;
              ds = !ds
            }
          } else {
            if (ss.y !== xs.y) continue;
            if (Gs.x <= ss.x && ss.x <= xs.x || xs.x <= ss.x && ss.x <= Gs.x) return !0
          }
        }
        return ds
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let ss = this._length;
        if (this.closed) {
          const ds = this._points[this._points.length - 1];
          ss += this._points[0].subtract(ds).length()
        }
        return ss
      }
      area() {
        const ss = this._points.length;
        let ds = 0;
        for (let xs = ss - 1, fs = 0; fs < ss; xs = fs++) ds += this._points[xs].x * this._points[fs].y - this._points[fs].x * this._points[xs].y;
        return .5 * ds
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(ss) {
        if (ss < 0 || ss > 1) return Gs.m.Zero();
        const ds = ss * this.length();
        let xs = 0;
        for (let fs = 0; fs < this._points.length; fs++) {
          const ss = (fs + 1) % this._points.length,
            Bs = this._points[fs],
            Ys = this._points[ss].subtract(Bs),
            Xs = Ys.length() + xs;
          if (ds >= xs && ds <= Xs) {
            const ss = Ys.normalize(),
              fs = ds - xs;
            return new Gs.m(Bs.x + ss.x * fs, Bs.y + ss.y * fs)
          }
          xs = Xs
        }
        return Gs.m.Zero()
      }
      static StartingAt(ss, ds) {
        return new Es(ss, ds)
      }
    }
    class qs {
      static CreateQuadraticBezier(ss, ds, xs, fs) {
        fs = fs > 2 ? fs : 3;
        const Bs = [],
          Ys = (ss, ds, xs, fs) => (1 - ss) * (1 - ss) * ds + 2 * ss * (1 - ss) * xs + ss * ss * fs;
        for (let Xs = 0; Xs <= fs; Xs++) Bs.push(new Gs.o(Ys(Xs / fs, ss.x, ds.x, xs.x), Ys(Xs / fs, ss.y, ds.y, xs.y), Ys(Xs / fs, ss.z, ds.z, xs.z)));
        return new qs(Bs)
      }
      static CreateCubicBezier(ss, ds, xs, fs, Bs) {
        Bs = Bs > 3 ? Bs : 4;
        const Ys = [],
          Xs = (ss, ds, xs, fs, Bs) => (1 - ss) * (1 - ss) * (1 - ss) * ds + 3 * ss * (1 - ss) * (1 - ss) * xs + 3 * ss * ss * (1 - ss) * fs + ss * ss * ss * Bs;
        for (let rs = 0; rs <= Bs; rs++) Ys.push(new Gs.o(Xs(rs / Bs, ss.x, ds.x, xs.x, fs.x), Xs(rs / Bs, ss.y, ds.y, xs.y, fs.y), Xs(rs / Bs, ss.z, ds.z, xs.z, fs.z)));
        return new qs(Ys)
      }
      static CreateHermiteSpline(ss, ds, xs, fs, Bs) {
        const Ys = [],
          Xs = 1 / Bs;
        for (let rs = 0; rs <= Bs; rs++) Ys.push(Gs.o.Hermite(ss, ds, xs, fs, rs * Xs));
        return new qs(Ys)
      }
      static CreateCatmullRomSpline(ss, ds, xs) {
        const fs = [],
          Bs = 1 / ds;
        let Ys = 0;
        if (xs) {
          const xs = ss.length;
          for (let Xs = 0; Xs < xs; Xs++) {
            Ys = 0;
            for (let rs = 0; rs < ds; rs++) fs.push(Gs.o.CatmullRom(ss[Xs % xs], ss[(Xs + 1) % xs], ss[(Xs + 2) % xs], ss[(Xs + 3) % xs], Ys)), Ys += Bs
          }
          fs.push(fs[0])
        } else {
          const xs = [];
          xs.push(ss[0].clone()), xs.push(...ss), xs.push(ss[ss.length - 1].clone());
          let Xs = 0;
          for (; Xs < xs.length - 3; Xs++) {
            Ys = 0;
            for (let ss = 0; ss < ds; ss++) fs.push(Gs.o.CatmullRom(xs[Xs], xs[Xs + 1], xs[Xs + 2], xs[Xs + 3], Ys)), Ys += Bs
          }
          Xs--, fs.push(Gs.o.CatmullRom(xs[Xs], xs[Xs + 1], xs[Xs + 2], xs[Xs + 3], Ys))
        }
        return new qs(fs)
      }
      static ArcThru3Points(ss, ds, xs) {
        let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          Bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Xs = [],
          rs = ds.subtract(ss),
          Es = xs.subtract(ds),
          Ns = ss.subtract(xs),
          Ks = Gs.o.Cross(rs, Es),
          ws = Ks.length();
        if (ws < Math.pow(10, -8)) return new qs(Xs);
        const Ls = rs.lengthSquared(),
          Vs = Es.lengthSquared(),
          Fs = Ns.lengthSquared(),
          is = Ks.lengthSquared(),
          Os = .5 * rs.length() * Es.length() * Ns.length() / ws,
          ps = -.5 * Vs * Gs.o.Dot(rs, Ns) / is,
          us = -.5 * Fs * Gs.o.Dot(rs, Es) / is,
          gs = -.5 * Ls * Gs.o.Dot(Es, Ns) / is,
          es = ss.scale(ps).add(ds.scale(us)).add(xs.scale(gs)),
          Rs = ss.subtract(es).normalize(),
          Ss = Gs.o.Cross(Ks, Rs).normalize();
        if (Ys) {
          const ds = 2 * Math.PI / fs;
          for (let ss = 0; ss <= 2 * Math.PI; ss += ds) Xs.push(es.add(Rs.scale(Os * Math.cos(ss)).add(Ss.scale(Os * Math.sin(ss)))));
          Xs.push(ss)
        } else {
          const ds = 1 / fs;
          let Gs, Ys = 0;
          do {
            Gs = es.add(Rs.scale(Os * Math.cos(Ys)).add(Ss.scale(Os * Math.sin(Ys)))), Xs.push(Gs), Ys += ds
          } while (!Gs.equalsWithEpsilon(xs, Os * ds * 1.1));
          Xs.push(xs), Bs && Xs.push(ss)
        }
        return new qs(Xs)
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
        const ds = this._points[this._points.length - 1],
          xs = this._points.slice(),
          fs = ss.getPoints();
        for (let Bs = 1; Bs < fs.length; Bs++) xs.push(fs[Bs].subtract(fs[0]).add(ds));
        return new qs(xs)
      }
      _computeLength(ss) {
        let ds = 0;
        for (let xs = 1; xs < ss.length; xs++) ds += ss[xs].subtract(ss[xs - 1]).length();
        return ds
      }
    }
  },
  42002: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs
    });
    var fs = xs(42004);
    const Bs = (ss, ds, xs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : xs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ds) : null;
    class Gs {
      static DeepCopy(ss, ds, xs, Gs) {
        let Ys = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Xs = function(ss) {
          const ds = [];
          do {
            const xs = Object.getOwnPropertyNames(ss);
            for (const ss of xs) - 1 === ds.indexOf(ss) && ds.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ds
        }(ss);
        for (const Es of Xs) {
          if ("_" === Es[0] && (!Gs || -1 === Gs.indexOf(Es))) continue;
          if (Es.endsWith("Observable")) continue;
          if (xs && -1 !== xs.indexOf(Es)) continue;
          const Xs = ss[Es],
            qs = typeof Xs;
          if ("function" !== qs) try {
            if ("object" === qs)
              if (Xs instanceof Uint8Array) ds[Es] = Uint8Array.from(Xs);
              else if (Xs instanceof Array) {
              if (ds[Es] = [], Xs.length > 0)
                if ("object" == typeof Xs[0])
                  for (let ss = 0; ss < Xs.length; ss++) {
                    const xs = Bs(Xs[ss], ds, Ys); - 1 === ds[Es].indexOf(xs) && ds[Es].push(xs)
                  } else ds[Es] = Xs.slice(0)
            } else ds[Es] = Bs(Xs, ds, Ys);
            else ds[Es] = Xs
          } catch (rs) {
            fs.d.Warn(rs.message)
          }
        }
      }
    }
  },
  42004: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs
    });
    class fs {
      static _CheckLimit(ss, ds) {
        let xs = fs._LogLimitOutputs[ss];
        return xs ? xs.current++ : (xs = {
          limit: ds,
          current: 1
        }, fs._LogLimitOutputs[ss] = xs), xs.current <= xs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const xs = fs._LogLimitOutputs[ss];
        if (!xs || !fs.MessageLimitReached) return;
        const Bs = this._Levels[ds];
        xs.current === xs.limit && fs[Bs.name](fs.MessageLimitReached.replace(/%LIMIT%/g, "" + xs.limit).replace(/%TYPE%/g, Bs.name ?? ""))
      }
      static _AddLogEntry(ss) {
        fs._LogCache = ss + fs._LogCache, fs.OnNewCacheEntry && fs.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ds = ss => ss < 10 ? "0" + ss : "" + ss,
          xs = new Date;
        return "[" + ds(xs.getHours()) + ":" + ds(xs.getMinutes()) + ":" + ds(xs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ds) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ds = arguments.length > 1 ? arguments[1] : void 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        const Bs = Array.isArray(ds) ? ds[0] : ds;
        if (void 0 !== xs && !fs._CheckLimit(Bs, xs)) return;
        const Gs = fs._FormatMessage(Bs),
          Ys = this._Levels[ss],
          Xs = Array.isArray(ds) ? ds.slice(1) : [];
        Ys.logFunc && Ys.logFunc("BJS - " + Gs, ...Xs);
        const rs = `<div style='color:${Ys.color}'>${Gs}</div><br>`;
        fs._AddLogEntry(rs), fs._GenerateLimitMessage(Bs, ss)
      }
      static get LogCache() {
        return fs._LogCache
      }
      static ClearLogCache() {
        fs._LogCache = "", fs._LogLimitOutputs = {}, fs.errorsCount = 0
      }
      static set LogLevels(ss) {
        fs.Log = fs._LogDisabled, fs.Warn = fs._LogDisabled, fs.Error = fs._LogDisabled;
        const ds = [fs.MessageLogLevel, fs.WarningLogLevel, fs.ErrorLogLevel];
        for (const xs of ds)
          if ((ss & xs) === xs) {
            const ss = this._Levels[xs];
            fs[ss.name] = fs._LogEnabled.bind(fs, xs)
          }
      }
    }
    fs.NoneLogLevel = 0, fs.MessageLogLevel = 1, fs.WarningLogLevel = 2, fs.ErrorLogLevel = 4, fs.AllLogLevel = 7, fs.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", fs._LogCache = "", fs._LogLimitOutputs = {}, fs._Levels = [{}, {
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
    }], fs.errorsCount = 0, fs.Log = fs._LogEnabled.bind(fs, fs.MessageLogLevel), fs.Warn = fs._LogEnabled.bind(fs, fs.WarningLogLevel), fs.Error = fs._LogEnabled.bind(fs, fs.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);