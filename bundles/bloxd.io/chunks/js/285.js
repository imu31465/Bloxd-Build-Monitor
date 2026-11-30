export const id = 285;
export const ids = [285];
export const modules = {
  43314: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      c: () => Us,
      f: () => vs
    });
    var Ts, ws = fs(39085),
      Ds = fs(39049);
    ! function(ss) {
      ss[ss.CW = 0] = "CW", ss[ss.CCW = 1] = "CCW"
    }(Ts || (Ts = {}));
    class Ks {
      static Interpolate(ss, Qs, fs, Ts, ws) {
        if (0 === ss) return 0;
        const Ds = 1 - 3 * Ts + 3 * Qs,
          Ks = 3 * Ts - 6 * Qs,
          ls = 3 * Qs;
        let Fs = ss;
        for (let vs = 0; vs < 5; vs++) {
          const Qs = Fs * Fs;
          Fs -= (Ds * (Qs * Fs) + Ks * Qs + ls * Fs - ss) * (1 / (3 * Ds * Qs + 2 * Ks * Fs + ls)), Fs = Math.min(1, Math.max(0, Fs))
        }
        return 3 * Math.pow(1 - Fs, 2) * Fs * fs + 3 * (1 - Fs) * Math.pow(Fs, 2) * ws + Math.pow(Fs, 3)
      }
    }
    class ls {
      constructor(ss) {
        this._radians = ss, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(ss, Qs) {
        const fs = Qs.subtract(ss),
          Ts = Math.atan2(fs.y, fs.x);
        return new ls(Ts)
      }
      static BetweenTwoVectors(ss, Qs) {
        let fs = ss.lengthSquared() * Qs.lengthSquared();
        if (0 === fs) return new ls(Math.PI / 2);
        fs = Math.sqrt(fs);
        let Ts = ss.dot(Qs) / fs;
        Ts = (0, ws.Clamp)(Ts, -1, 1);
        const Ds = Math.acos(Ts);
        return new ls(Ds)
      }
      static FromRadians(ss) {
        return new ls(ss)
      }
      static FromDegrees(ss) {
        return new ls(ss * Math.PI / 180)
      }
    }
    class Fs {
      constructor(ss, Qs, fs) {
        this.startPoint = ss, this.midPoint = Qs, this.endPoint = fs;
        const Ts = Math.pow(Qs.x, 2) + Math.pow(Qs.y, 2),
          ws = (Math.pow(ss.x, 2) + Math.pow(ss.y, 2) - Ts) / 2,
          Ks = (Ts - Math.pow(fs.x, 2) - Math.pow(fs.y, 2)) / 2,
          Fs = (ss.x - Qs.x) * (Qs.y - fs.y) - (Qs.x - fs.x) * (ss.y - Qs.y);
        this.centerPoint = new Ds.k((ws * (Qs.y - fs.y) - Ks * (ss.y - Qs.y)) / Fs, ((ss.x - Qs.x) * Ks - (Qs.x - fs.x) * ws) / Fs), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = ls.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const vs = this.startAngle.degrees();
        let Us = ls.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          Hs = ls.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        Us - vs > 180 && (Us -= 360), Us - vs < -180 && (Us += 360), Hs - Us > 180 && (Hs -= 360), Hs - Us < -180 && (Hs += 360), this.orientation = Us - vs < 0 ? 0 : 1, this.angle = ls.FromDegrees(0 === this.orientation ? vs - Hs : Hs - vs)
      }
    }
    class vs {
      constructor(ss, Qs) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Ds.k(ss, Qs))
      }
      addLineTo(ss, Qs) {
        if (this.closed) return this;
        const fs = new Ds.k(ss, Qs),
          Ts = this._points[this._points.length - 1];
        return this._points.push(fs), this._length += fs.subtract(Ts).length(), this
      }
      addArcTo(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Ks = this._points[this._points.length - 1],
          ls = new Ds.k(ss, Qs),
          vs = new Ds.k(fs, Ts),
          Us = new Fs(Ks, ls, vs);
        let Hs = Us.angle.radians() / ws;
        0 === Us.orientation && (Hs *= -1);
        let as = Us.startAngle.radians() + Hs;
        for (let Ds = 0; Ds < ws; Ds++) {
          const ss = Math.cos(as) * Us.radius + Us.centerPoint.x,
            Qs = Math.sin(as) * Us.radius + Us.centerPoint.y;
          this.addLineTo(ss, Qs), as += Hs
        }
        return this
      }
      addQuadraticCurveTo(ss, Qs, fs, Ts) {
        let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Ds = (ss, Qs, fs, Ts) => (1 - ss) * (1 - ss) * Qs + 2 * ss * (1 - ss) * fs + ss * ss * Ts,
          Ks = this._points[this._points.length - 1];
        for (let ls = 0; ls <= ws; ls++) {
          const Fs = ls / ws,
            vs = Ds(Fs, Ks.x, ss, fs),
            Us = Ds(Fs, Ks.y, Qs, Ts);
          this.addLineTo(vs, Us)
        }
        return this
      }
      addBezierCurveTo(ss, Qs, fs, Ts, ws, Ds) {
        let Ks = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const ls = (ss, Qs, fs, Ts, ws) => (1 - ss) * (1 - ss) * (1 - ss) * Qs + 3 * ss * (1 - ss) * (1 - ss) * fs + 3 * ss * ss * (1 - ss) * Ts + ss * ss * ss * ws,
          Fs = this._points[this._points.length - 1];
        for (let vs = 0; vs <= Ks; vs++) {
          const Us = vs / Ks,
            Hs = ls(Us, Fs.x, ss, fs, ws),
            as = ls(Us, Fs.y, Qs, Ts, Ds);
          this.addLineTo(Hs, as)
        }
        return this
      }
      isPointInside(ss) {
        let Qs = !1;
        const fs = this._points.length;
        for (let Ts = fs - 1, ws = 0; ws < fs; Ts = ws++) {
          let fs = this._points[Ts],
            Ds = this._points[ws],
            Ks = Ds.x - fs.x,
            ls = Ds.y - fs.y;
          if (Math.abs(ls) > Number.EPSILON) {
            if (ls < 0 && (fs = this._points[ws], Ks = -Ks, Ds = this._points[Ts], ls = -ls), ss.y < fs.y || ss.y > Ds.y) continue;
            if (ss.y === fs.y && ss.x === fs.x) return !0;
            {
              const Ts = ls * (ss.x - fs.x) - Ks * (ss.y - fs.y);
              if (0 === Ts) return !0;
              if (Ts < 0) continue;
              Qs = !Qs
            }
          } else {
            if (ss.y !== fs.y) continue;
            if (Ds.x <= ss.x && ss.x <= fs.x || fs.x <= ss.x && ss.x <= Ds.x) return !0
          }
        }
        return Qs
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let ss = this._length;
        if (this.closed) {
          const Qs = this._points[this._points.length - 1];
          ss += this._points[0].subtract(Qs).length()
        }
        return ss
      }
      area() {
        const ss = this._points.length;
        let Qs = 0;
        for (let fs = ss - 1, Ts = 0; Ts < ss; fs = Ts++) Qs += this._points[fs].x * this._points[Ts].y - this._points[Ts].x * this._points[fs].y;
        return .5 * Qs
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(ss) {
        if (ss < 0 || ss > 1) return Ds.k.Zero();
        const Qs = ss * this.length();
        let fs = 0;
        for (let Ts = 0; Ts < this._points.length; Ts++) {
          const ss = (Ts + 1) % this._points.length,
            ws = this._points[Ts],
            Ks = this._points[ss].subtract(ws),
            ls = Ks.length() + fs;
          if (Qs >= fs && Qs <= ls) {
            const ss = Ks.normalize(),
              Ts = Qs - fs;
            return new Ds.k(ws.x + ss.x * Ts, ws.y + ss.y * Ts)
          }
          fs = ls
        }
        return Ds.k.Zero()
      }
      static StartingAt(ss, Qs) {
        return new vs(ss, Qs)
      }
    }
    class Us {
      static CreateQuadraticBezier(ss, Qs, fs, Ts) {
        Ts = Ts > 2 ? Ts : 3;
        const ws = [],
          Ks = (ss, Qs, fs, Ts) => (1 - ss) * (1 - ss) * Qs + 2 * ss * (1 - ss) * fs + ss * ss * Ts;
        for (let ls = 0; ls <= Ts; ls++) ws.push(new Ds.m(Ks(ls / Ts, ss.x, Qs.x, fs.x), Ks(ls / Ts, ss.y, Qs.y, fs.y), Ks(ls / Ts, ss.z, Qs.z, fs.z)));
        return new Us(ws)
      }
      static CreateCubicBezier(ss, Qs, fs, Ts, ws) {
        ws = ws > 3 ? ws : 4;
        const Ks = [],
          ls = (ss, Qs, fs, Ts, ws) => (1 - ss) * (1 - ss) * (1 - ss) * Qs + 3 * ss * (1 - ss) * (1 - ss) * fs + 3 * ss * ss * (1 - ss) * Ts + ss * ss * ss * ws;
        for (let Fs = 0; Fs <= ws; Fs++) Ks.push(new Ds.m(ls(Fs / ws, ss.x, Qs.x, fs.x, Ts.x), ls(Fs / ws, ss.y, Qs.y, fs.y, Ts.y), ls(Fs / ws, ss.z, Qs.z, fs.z, Ts.z)));
        return new Us(Ks)
      }
      static CreateHermiteSpline(ss, Qs, fs, Ts, ws) {
        const Ks = [],
          ls = 1 / ws;
        for (let Fs = 0; Fs <= ws; Fs++) Ks.push(Ds.m.Hermite(ss, Qs, fs, Ts, Fs * ls));
        return new Us(Ks)
      }
      static CreateCatmullRomSpline(ss, Qs, fs) {
        const Ts = [],
          ws = 1 / Qs;
        let Ks = 0;
        if (fs) {
          const fs = ss.length;
          for (let ls = 0; ls < fs; ls++) {
            Ks = 0;
            for (let Fs = 0; Fs < Qs; Fs++) Ts.push(Ds.m.CatmullRom(ss[ls % fs], ss[(ls + 1) % fs], ss[(ls + 2) % fs], ss[(ls + 3) % fs], Ks)), Ks += ws
          }
          Ts.push(Ts[0])
        } else {
          const fs = [];
          fs.push(ss[0].clone()), fs.push(...ss), fs.push(ss[ss.length - 1].clone());
          let ls = 0;
          for (; ls < fs.length - 3; ls++) {
            Ks = 0;
            for (let ss = 0; ss < Qs; ss++) Ts.push(Ds.m.CatmullRom(fs[ls], fs[ls + 1], fs[ls + 2], fs[ls + 3], Ks)), Ks += ws
          }
          ls--, Ts.push(Ds.m.CatmullRom(fs[ls], fs[ls + 1], fs[ls + 2], fs[ls + 3], Ks))
        }
        return new Us(Ts)
      }
      static ArcThru3Points(ss, Qs, fs) {
        let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          ws = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ks = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const ls = [],
          Fs = Qs.subtract(ss),
          vs = fs.subtract(Qs),
          Hs = ss.subtract(fs),
          as = Ds.m.Cross(Fs, vs),
          Bs = as.length();
        if (Bs < Math.pow(10, -8)) return new Us(ls);
        const Os = Fs.lengthSquared(),
          As = vs.lengthSquared(),
          Ms = Hs.lengthSquared(),
          ys = as.lengthSquared(),
          es = .5 * Fs.length() * vs.length() * Hs.length() / Bs,
          ns = -.5 * As * Ds.m.Dot(Fs, Hs) / ys,
          Ns = -.5 * Ms * Ds.m.Dot(Fs, vs) / ys,
          cs = -.5 * Os * Ds.m.Dot(vs, Hs) / ys,
          Gs = ss.scale(ns).add(Qs.scale(Ns)).add(fs.scale(cs)),
          Cs = ss.subtract(Gs).normalize(),
          ks = Ds.m.Cross(as, Cs).normalize();
        if (Ks) {
          const Qs = 2 * Math.PI / Ts;
          for (let ss = 0; ss <= 2 * Math.PI; ss += Qs) ls.push(Gs.add(Cs.scale(es * Math.cos(ss)).add(ks.scale(es * Math.sin(ss)))));
          ls.push(ss)
        } else {
          const Qs = 1 / Ts;
          let Ds, Ks = 0;
          do {
            Ds = Gs.add(Cs.scale(es * Math.cos(Ks)).add(ks.scale(es * Math.sin(Ks)))), ls.push(Ds), Ks += Qs
          } while (!Ds.equalsWithEpsilon(fs, es * Qs * 1.1));
          ls.push(fs), ws && ls.push(ss)
        }
        return new Us(ls)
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
        const Qs = this._points[this._points.length - 1],
          fs = this._points.slice(),
          Ts = ss.getPoints();
        for (let ws = 1; ws < Ts.length; ws++) fs.push(Ts[ws].subtract(Ts[0]).add(Qs));
        return new Us(fs)
      }
      _computeLength(ss) {
        let Qs = 0;
        for (let fs = 1; fs < ss.length; fs++) Qs += ss[fs].subtract(ss[fs - 1]).length();
        return Qs
      }
    }
  },
  40750: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds
    });
    var Ts = fs(40759);
    const ws = (ss, Qs, fs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : fs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(Qs) : null;
    class Ds {
      static DeepCopy(ss, Qs, fs, Ds) {
        let Ks = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const ls = function(ss) {
          const Qs = [];
          do {
            const fs = Object.getOwnPropertyNames(ss);
            for (const ss of fs) - 1 === Qs.indexOf(ss) && Qs.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return Qs
        }(ss);
        for (const vs of ls) {
          if ("_" === vs[0] && (!Ds || -1 === Ds.indexOf(vs))) continue;
          if (vs.endsWith("Observable")) continue;
          if (fs && -1 !== fs.indexOf(vs)) continue;
          const ls = ss[vs],
            Us = typeof ls;
          if ("function" !== Us) try {
            if ("object" === Us)
              if (ls instanceof Uint8Array) Qs[vs] = Uint8Array.from(ls);
              else if (ls instanceof Array) {
              if (Qs[vs] = [], ls.length > 0)
                if ("object" == typeof ls[0])
                  for (let ss = 0; ss < ls.length; ss++) {
                    const fs = ws(ls[ss], Qs, Ks); - 1 === Qs[vs].indexOf(fs) && Qs[vs].push(fs)
                  } else Qs[vs] = ls.slice(0)
            } else Qs[vs] = ws(ls, Qs, Ks);
            else Qs[vs] = ls
          } catch (Fs) {
            Ts.e.Warn(Fs.message)
          }
        }
      }
    }
  },
  40759: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ts
    });
    class Ts {
      static _CheckLimit(ss, Qs) {
        let fs = Ts._LogLimitOutputs[ss];
        return fs ? fs.current++ : (fs = {
          limit: Qs,
          current: 1
        }, Ts._LogLimitOutputs[ss] = fs), fs.current <= fs.limit
      }
      static _GenerateLimitMessage(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const fs = Ts._LogLimitOutputs[ss];
        if (!fs || !Ts.MessageLimitReached) return;
        const ws = this._Levels[Qs];
        fs.current === fs.limit && Ts[ws.name](Ts.MessageLimitReached.replace(/%LIMIT%/g, "" + fs.limit).replace(/%TYPE%/g, ws.name ?? ""))
      }
      static _AddLogEntry(ss) {
        Ts._LogCache = ss + Ts._LogCache, Ts.OnNewCacheEntry && Ts.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const Qs = ss => ss < 10 ? "0" + ss : "" + ss,
          fs = new Date;
        return "[" + Qs(fs.getHours()) + ":" + Qs(fs.getMinutes()) + ":" + Qs(fs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, Qs) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Qs = arguments.length > 1 ? arguments[1] : void 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        const ws = Array.isArray(Qs) ? Qs[0] : Qs;
        if (void 0 !== fs && !Ts._CheckLimit(ws, fs)) return;
        const Ds = Ts._FormatMessage(ws),
          Ks = this._Levels[ss],
          ls = Array.isArray(Qs) ? Qs.slice(1) : [];
        Ks.logFunc && Ks.logFunc("BJS - " + Ds, ...ls);
        const Fs = `<div style='color:${Ks.color}'>${Ds}</div><br>`;
        Ts._AddLogEntry(Fs), Ts._GenerateLimitMessage(ws, ss)
      }
      static get LogCache() {
        return Ts._LogCache
      }
      static ClearLogCache() {
        Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts.errorsCount = 0
      }
      static set LogLevels(ss) {
        Ts.Log = Ts._LogDisabled, Ts.Warn = Ts._LogDisabled, Ts.Error = Ts._LogDisabled;
        const Qs = [Ts.MessageLogLevel, Ts.WarningLogLevel, Ts.ErrorLogLevel];
        for (const fs of Qs)
          if ((ss & fs) === fs) {
            const ss = this._Levels[fs];
            Ts[ss.name] = Ts._LogEnabled.bind(Ts, fs)
          }
      }
    }
    Ts.NoneLogLevel = 0, Ts.MessageLogLevel = 1, Ts.WarningLogLevel = 2, Ts.ErrorLogLevel = 4, Ts.AllLogLevel = 7, Ts.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Ts._LogCache = "", Ts._LogLimitOutputs = {}, Ts._Levels = [{}, {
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
    }], Ts.errorsCount = 0, Ts.Log = Ts._LogEnabled.bind(Ts, Ts.MessageLogLevel), Ts.Warn = Ts._LogEnabled.bind(Ts, Ts.WarningLogLevel), Ts.Error = Ts._LogEnabled.bind(Ts, Ts.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);