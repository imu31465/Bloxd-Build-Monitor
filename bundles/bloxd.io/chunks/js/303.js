export const id = 303;
export const ids = [303];
export const modules = {
  44570: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      c: () => zs,
      g: () => Fs
    });
    var Ps, as = qs(40101),
      Ys = qs(40067);
    ! function(ss) {
      ss[ss.CW = 0] = "CW", ss[ss.CCW = 1] = "CCW"
    }(Ps || (Ps = {}));
    class bs {
      static Interpolate(ss, Ms, qs, Ps, as) {
        if (0 === ss) return 0;
        const Ys = 1 - 3 * Ps + 3 * Ms,
          bs = 3 * Ps - 6 * Ms,
          gs = 3 * Ms;
        let vs = ss;
        for (let Fs = 0; Fs < 5; Fs++) {
          const Ms = vs * vs;
          vs -= (Ys * (Ms * vs) + bs * Ms + gs * vs - ss) * (1 / (3 * Ys * Ms + 2 * bs * vs + gs)), vs = Math.min(1, Math.max(0, vs))
        }
        return 3 * Math.pow(1 - vs, 2) * vs * qs + 3 * (1 - vs) * Math.pow(vs, 2) * as + Math.pow(vs, 3)
      }
    }
    class gs {
      constructor(ss) {
        this._radians = ss, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(ss, Ms) {
        const qs = Ms.subtract(ss),
          Ps = Math.atan2(qs.y, qs.x);
        return new gs(Ps)
      }
      static BetweenTwoVectors(ss, Ms) {
        let qs = ss.lengthSquared() * Ms.lengthSquared();
        if (0 === qs) return new gs(Math.PI / 2);
        qs = Math.sqrt(qs);
        let Ps = ss.dot(Ms) / qs;
        Ps = (0, as.Clamp)(Ps, -1, 1);
        const Ys = Math.acos(Ps);
        return new gs(Ys)
      }
      static FromRadians(ss) {
        return new gs(ss)
      }
      static FromDegrees(ss) {
        return new gs(ss * Math.PI / 180)
      }
    }
    class vs {
      constructor(ss, Ms, qs) {
        this.startPoint = ss, this.midPoint = Ms, this.endPoint = qs;
        const Ps = Math.pow(Ms.x, 2) + Math.pow(Ms.y, 2),
          as = (Math.pow(ss.x, 2) + Math.pow(ss.y, 2) - Ps) / 2,
          bs = (Ps - Math.pow(qs.x, 2) - Math.pow(qs.y, 2)) / 2,
          vs = (ss.x - Ms.x) * (Ms.y - qs.y) - (Ms.x - qs.x) * (ss.y - Ms.y);
        this.centerPoint = new Ys.k((as * (Ms.y - qs.y) - bs * (ss.y - Ms.y)) / vs, ((ss.x - Ms.x) * bs - (Ms.x - qs.x) * as) / vs), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = gs.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const Fs = this.startAngle.degrees();
        let zs = gs.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          Xs = gs.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        zs - Fs > 180 && (zs -= 360), zs - Fs < -180 && (zs += 360), Xs - zs > 180 && (Xs -= 360), Xs - zs < -180 && (Xs += 360), this.orientation = zs - Fs < 0 ? 0 : 1, this.angle = gs.FromDegrees(0 === this.orientation ? Fs - Xs : Xs - Fs)
      }
    }
    class Fs {
      constructor(ss, Ms) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Ys.k(ss, Ms))
      }
      addLineTo(ss, Ms) {
        if (this.closed) return this;
        const qs = new Ys.k(ss, Ms),
          Ps = this._points[this._points.length - 1];
        return this._points.push(qs), this._length += qs.subtract(Ps).length(), this
      }
      addArcTo(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const bs = this._points[this._points.length - 1],
          gs = new Ys.k(ss, Ms),
          Fs = new Ys.k(qs, Ps),
          zs = new vs(bs, gs, Fs);
        let Xs = zs.angle.radians() / as;
        0 === zs.orientation && (Xs *= -1);
        let ds = zs.startAngle.radians() + Xs;
        for (let Ys = 0; Ys < as; Ys++) {
          const ss = Math.cos(ds) * zs.radius + zs.centerPoint.x,
            Ms = Math.sin(ds) * zs.radius + zs.centerPoint.y;
          this.addLineTo(ss, Ms), ds += Xs
        }
        return this
      }
      addQuadraticCurveTo(ss, Ms, qs, Ps) {
        let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Ys = (ss, Ms, qs, Ps) => (1 - ss) * (1 - ss) * Ms + 2 * ss * (1 - ss) * qs + ss * ss * Ps,
          bs = this._points[this._points.length - 1];
        for (let gs = 0; gs <= as; gs++) {
          const vs = gs / as,
            Fs = Ys(vs, bs.x, ss, qs),
            zs = Ys(vs, bs.y, Ms, Ps);
          this.addLineTo(Fs, zs)
        }
        return this
      }
      addBezierCurveTo(ss, Ms, qs, Ps, as, Ys) {
        let bs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const gs = (ss, Ms, qs, Ps, as) => (1 - ss) * (1 - ss) * (1 - ss) * Ms + 3 * ss * (1 - ss) * (1 - ss) * qs + 3 * ss * ss * (1 - ss) * Ps + ss * ss * ss * as,
          vs = this._points[this._points.length - 1];
        for (let Fs = 0; Fs <= bs; Fs++) {
          const zs = Fs / bs,
            Xs = gs(zs, vs.x, ss, qs, as),
            ds = gs(zs, vs.y, Ms, Ps, Ys);
          this.addLineTo(Xs, ds)
        }
        return this
      }
      isPointInside(ss) {
        let Ms = !1;
        const qs = this._points.length;
        for (let Ps = qs - 1, as = 0; as < qs; Ps = as++) {
          let qs = this._points[Ps],
            Ys = this._points[as],
            bs = Ys.x - qs.x,
            gs = Ys.y - qs.y;
          if (Math.abs(gs) > Number.EPSILON) {
            if (gs < 0 && (qs = this._points[as], bs = -bs, Ys = this._points[Ps], gs = -gs), ss.y < qs.y || ss.y > Ys.y) continue;
            if (ss.y === qs.y && ss.x === qs.x) return !0;
            {
              const Ps = gs * (ss.x - qs.x) - bs * (ss.y - qs.y);
              if (0 === Ps) return !0;
              if (Ps < 0) continue;
              Ms = !Ms
            }
          } else {
            if (ss.y !== qs.y) continue;
            if (Ys.x <= ss.x && ss.x <= qs.x || qs.x <= ss.x && ss.x <= Ys.x) return !0
          }
        }
        return Ms
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let ss = this._length;
        if (this.closed) {
          const Ms = this._points[this._points.length - 1];
          ss += this._points[0].subtract(Ms).length()
        }
        return ss
      }
      area() {
        const ss = this._points.length;
        let Ms = 0;
        for (let qs = ss - 1, Ps = 0; Ps < ss; qs = Ps++) Ms += this._points[qs].x * this._points[Ps].y - this._points[Ps].x * this._points[qs].y;
        return .5 * Ms
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(ss) {
        if (ss < 0 || ss > 1) return Ys.k.Zero();
        const Ms = ss * this.length();
        let qs = 0;
        for (let Ps = 0; Ps < this._points.length; Ps++) {
          const ss = (Ps + 1) % this._points.length,
            as = this._points[Ps],
            bs = this._points[ss].subtract(as),
            gs = bs.length() + qs;
          if (Ms >= qs && Ms <= gs) {
            const ss = bs.normalize(),
              Ps = Ms - qs;
            return new Ys.k(as.x + ss.x * Ps, as.y + ss.y * Ps)
          }
          qs = gs
        }
        return Ys.k.Zero()
      }
      static StartingAt(ss, Ms) {
        return new Fs(ss, Ms)
      }
    }
    class zs {
      static CreateQuadraticBezier(ss, Ms, qs, Ps) {
        Ps = Ps > 2 ? Ps : 3;
        const as = [],
          bs = (ss, Ms, qs, Ps) => (1 - ss) * (1 - ss) * Ms + 2 * ss * (1 - ss) * qs + ss * ss * Ps;
        for (let gs = 0; gs <= Ps; gs++) as.push(new Ys.l(bs(gs / Ps, ss.x, Ms.x, qs.x), bs(gs / Ps, ss.y, Ms.y, qs.y), bs(gs / Ps, ss.z, Ms.z, qs.z)));
        return new zs(as)
      }
      static CreateCubicBezier(ss, Ms, qs, Ps, as) {
        as = as > 3 ? as : 4;
        const bs = [],
          gs = (ss, Ms, qs, Ps, as) => (1 - ss) * (1 - ss) * (1 - ss) * Ms + 3 * ss * (1 - ss) * (1 - ss) * qs + 3 * ss * ss * (1 - ss) * Ps + ss * ss * ss * as;
        for (let vs = 0; vs <= as; vs++) bs.push(new Ys.l(gs(vs / as, ss.x, Ms.x, qs.x, Ps.x), gs(vs / as, ss.y, Ms.y, qs.y, Ps.y), gs(vs / as, ss.z, Ms.z, qs.z, Ps.z)));
        return new zs(bs)
      }
      static CreateHermiteSpline(ss, Ms, qs, Ps, as) {
        const bs = [],
          gs = 1 / as;
        for (let vs = 0; vs <= as; vs++) bs.push(Ys.l.Hermite(ss, Ms, qs, Ps, vs * gs));
        return new zs(bs)
      }
      static CreateCatmullRomSpline(ss, Ms, qs) {
        const Ps = [],
          as = 1 / Ms;
        let bs = 0;
        if (qs) {
          const qs = ss.length;
          for (let gs = 0; gs < qs; gs++) {
            bs = 0;
            for (let vs = 0; vs < Ms; vs++) Ps.push(Ys.l.CatmullRom(ss[gs % qs], ss[(gs + 1) % qs], ss[(gs + 2) % qs], ss[(gs + 3) % qs], bs)), bs += as
          }
          Ps.push(Ps[0])
        } else {
          const qs = [];
          qs.push(ss[0].clone()), qs.push(...ss), qs.push(ss[ss.length - 1].clone());
          let gs = 0;
          for (; gs < qs.length - 3; gs++) {
            bs = 0;
            for (let ss = 0; ss < Ms; ss++) Ps.push(Ys.l.CatmullRom(qs[gs], qs[gs + 1], qs[gs + 2], qs[gs + 3], bs)), bs += as
          }
          gs--, Ps.push(Ys.l.CatmullRom(qs[gs], qs[gs + 1], qs[gs + 2], qs[gs + 3], bs))
        }
        return new zs(Ps)
      }
      static ArcThru3Points(ss, Ms, qs) {
        let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          as = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          bs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const gs = [],
          vs = Ms.subtract(ss),
          Fs = qs.subtract(Ms),
          Xs = ss.subtract(qs),
          ds = Ys.l.Cross(vs, Fs),
          os = ds.length();
        if (os < Math.pow(10, -8)) return new zs(gs);
        const Bs = vs.lengthSquared(),
          Os = Fs.lengthSquared(),
          is = Xs.lengthSquared(),
          Ds = ds.lengthSquared(),
          ts = .5 * vs.length() * Fs.length() * Xs.length() / os,
          Gs = -.5 * Os * Ys.l.Dot(vs, Xs) / Ds,
          Zs = -.5 * is * Ys.l.Dot(vs, Fs) / Ds,
          Us = -.5 * Bs * Ys.l.Dot(Fs, Xs) / Ds,
          Qs = ss.scale(Gs).add(Ms.scale(Zs)).add(qs.scale(Us)),
          Ws = ss.subtract(Qs).normalize(),
          Es = Ys.l.Cross(ds, Ws).normalize();
        if (bs) {
          const Ms = 2 * Math.PI / Ps;
          for (let ss = 0; ss <= 2 * Math.PI; ss += Ms) gs.push(Qs.add(Ws.scale(ts * Math.cos(ss)).add(Es.scale(ts * Math.sin(ss)))));
          gs.push(ss)
        } else {
          const Ms = 1 / Ps;
          let Ys, bs = 0;
          do {
            Ys = Qs.add(Ws.scale(ts * Math.cos(bs)).add(Es.scale(ts * Math.sin(bs)))), gs.push(Ys), bs += Ms
          } while (!Ys.equalsWithEpsilon(qs, ts * Ms * 1.1));
          gs.push(qs), as && gs.push(ss)
        }
        return new zs(gs)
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
        const Ms = this._points[this._points.length - 1],
          qs = this._points.slice(),
          Ps = ss.getPoints();
        for (let as = 1; as < Ps.length; as++) qs.push(Ps[as].subtract(Ps[0]).add(Ms));
        return new zs(qs)
      }
      _computeLength(ss) {
        let Ms = 0;
        for (let qs = 1; qs < ss.length; qs++) Ms += ss[qs].subtract(ss[qs - 1]).length();
        return Ms
      }
    }
  },
  41785: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys
    });
    var Ps = qs(41789);
    const as = (ss, Ms, qs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : qs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Ms) : null;
    class Ys {
      static DeepCopy(ss, Ms, qs, Ys) {
        let bs = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const gs = function(ss) {
          const Ms = [];
          do {
            const qs = Object.getOwnPropertyNames(ss);
            for (const ss of qs) - 1 === Ms.indexOf(ss) && Ms.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Ms
        }(ss);
        for (const Fs of gs) {
          if ("_" === Fs[0] && (!Ys || -1 === Ys.indexOf(Fs))) continue;
          if (Fs.endsWith("Observable")) continue;
          if (qs && -1 !== qs.indexOf(Fs)) continue;
          const gs = ss[Fs],
            zs = typeof gs;
          if ("function" !== zs) try {
            if ("object" === zs)
              if (gs instanceof Uint8Array) Ms[Fs] = Uint8Array.from(gs);
              else if (gs instanceof Array) {
              if (Ms[Fs] = [], gs.length > 0)
                if ("object" == typeof gs[0])
                  for (let ss = 0; ss < gs.length; ss++) {
                    const qs = as(gs[ss], Ms, bs); - 1 === Ms[Fs].indexOf(qs) && Ms[Fs].push(qs)
                  } else Ms[Fs] = gs.slice(0)
            } else Ms[Fs] = as(gs, Ms, bs);
            else Ms[Fs] = gs
          } catch (vs) {
            Ps.e.Warn(vs.message)
          }
        }
      }
    }
  },
  41789: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ps
    });
    class Ps {
      static _CheckLimit(ss, Ms) {
        let qs = Ps._LogLimitOutputs[ss];
        return qs ? qs.current++ : (qs = {
          limit: Ms,
          current: 1
        }, Ps._LogLimitOutputs[ss] = qs), qs.current <= qs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const qs = Ps._LogLimitOutputs[ss];
        if (!qs || !Ps.MessageLimitReached) return;
        const as = this._Levels[Ms];
        qs.current === qs.limit && Ps[as.name](Ps.MessageLimitReached.replace(/%LIMIT%/g, "" + qs.limit).replace(/%TYPE%/g, as.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ps._LogCache = ss + Ps._LogCache, Ps.OnNewCacheEntry && Ps.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Ms = ss => ss < 10 ? "0" + ss : "" + ss,
          qs = new Date;
        return "[" + Ms(qs.getHours()) + ":" + Ms(qs.getMinutes()) + ":" + Ms(qs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Ms) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Ms = arguments.length > 1 ? arguments[1] : void 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        const as = Array.isArray(Ms) ? Ms[0] : Ms;
        if (void 0 !== qs && !Ps._CheckLimit(as, qs)) return;
        const Ys = Ps._FormatMessage(as),
          bs = this._Levels[ss],
          gs = Array.isArray(Ms) ? Ms.slice(1) : [];
        bs.logFunc && bs.logFunc("BJS - " + Ys, ...gs);
        const vs = `<div style='color:${bs.color}'>${Ys}</div><br>`;
        Ps._AddLogEntry(vs), Ps._GenerateLimitMessage(as, ss)
      }
      static get LogCache() {
        return Ps._LogCache
      }
      static ClearLogCache() {
        Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ps.Log = Ps._LogDisabled, Ps.Warn = Ps._LogDisabled, Ps.Error = Ps._LogDisabled;
        const Ms = [Ps.MessageLogLevel, Ps.WarningLogLevel, Ps.ErrorLogLevel];
        for (const qs of Ms)
          if ((ss & qs) === qs) {
            const ss = this._Levels[qs];
            Ps[ss.name] = Ps._LogEnabled.bind(Ps, qs)
          }
      }
    }
    Ps.NoneLogLevel = 0, Ps.MessageLogLevel = 1, Ps.WarningLogLevel = 2, Ps.ErrorLogLevel = 4, Ps.AllLogLevel = 7, Ps.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ps._LogCache = "", Ps._LogLimitOutputs = {}, Ps._Levels = [{}, {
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
    }], Ps.errorsCount = 0, Ps.Log = Ps._LogEnabled.bind(Ps, Ps.MessageLogLevel), Ps.Warn = Ps._LogEnabled.bind(Ps, Ps.WarningLogLevel), Ps.Error = Ps._LogEnabled.bind(Ps, Ps.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);