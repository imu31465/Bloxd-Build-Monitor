export const id = 316;
export const ids = [316];
export const modules = {
  45530: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => Zs,
      i: () => os
    });
    var us, ns = Gs(41124),
      cs = Gs(41092);
    ! function(ss) {
      ss[ss.CW = 0] = "CW", ss[ss.CCW = 1] = "CCW"
    }(us || (us = {}));
    class Es {
      static Interpolate(ss, ws, Gs, us, ns) {
        if (0 === ss) return 0;
        const cs = 1 - 3 * us + 3 * ws,
          Es = 3 * us - 6 * ws,
          Ks = 3 * ws;
        let bs = ss;
        for (let os = 0; os < 5; os++) {
          const ws = bs * bs;
          bs -= (cs * (ws * bs) + Es * ws + Ks * bs - ss) * (1 / (3 * cs * ws + 2 * Es * bs + Ks)), bs = Math.min(1, Math.max(0, bs))
        }
        return 3 * Math.pow(1 - bs, 2) * bs * Gs + 3 * (1 - bs) * Math.pow(bs, 2) * ns + Math.pow(bs, 3)
      }
    }
    class Ks {
      constructor(ss) {
        this._radians = ss, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(ss, ws) {
        const Gs = ws.subtract(ss),
          us = Math.atan2(Gs.y, Gs.x);
        return new Ks(us)
      }
      static BetweenTwoVectors(ss, ws) {
        let Gs = ss.lengthSquared() * ws.lengthSquared();
        if (0 === Gs) return new Ks(Math.PI / 2);
        Gs = Math.sqrt(Gs);
        let us = ss.dot(ws) / Gs;
        us = (0, ns.Clamp)(us, -1, 1);
        const cs = Math.acos(us);
        return new Ks(cs)
      }
      static FromRadians(ss) {
        return new Ks(ss)
      }
      static FromDegrees(ss) {
        return new Ks(ss * Math.PI / 180)
      }
    }
    class bs {
      constructor(ss, ws, Gs) {
        this.startPoint = ss, this.midPoint = ws, this.endPoint = Gs;
        const us = Math.pow(ws.x, 2) + Math.pow(ws.y, 2),
          ns = (Math.pow(ss.x, 2) + Math.pow(ss.y, 2) - us) / 2,
          Es = (us - Math.pow(Gs.x, 2) - Math.pow(Gs.y, 2)) / 2,
          bs = (ss.x - ws.x) * (ws.y - Gs.y) - (ws.x - Gs.x) * (ss.y - ws.y);
        this.centerPoint = new cs.m((ns * (ws.y - Gs.y) - Es * (ss.y - ws.y)) / bs, ((ss.x - ws.x) * Es - (ws.x - Gs.x) * ns) / bs), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Ks.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const os = this.startAngle.degrees();
        let Zs = Ks.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          Us = Ks.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        Zs - os > 180 && (Zs -= 360), Zs - os < -180 && (Zs += 360), Us - Zs > 180 && (Us -= 360), Us - Zs < -180 && (Us += 360), this.orientation = Zs - os < 0 ? 0 : 1, this.angle = Ks.FromDegrees(0 === this.orientation ? os - Us : Us - os)
      }
    }
    class os {
      constructor(ss, ws) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new cs.m(ss, ws))
      }
      addLineTo(ss, ws) {
        if (this.closed) return this;
        const Gs = new cs.m(ss, ws),
          us = this._points[this._points.length - 1];
        return this._points.push(Gs), this._length += Gs.subtract(us).length(), this
      }
      addArcTo(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Es = this._points[this._points.length - 1],
          Ks = new cs.m(ss, ws),
          os = new cs.m(Gs, us),
          Zs = new bs(Es, Ks, os);
        let Us = Zs.angle.radians() / ns;
        0 === Zs.orientation && (Us *= -1);
        let Ps = Zs.startAngle.radians() + Us;
        for (let cs = 0; cs < ns; cs++) {
          const ss = Math.cos(Ps) * Zs.radius + Zs.centerPoint.x,
            ws = Math.sin(Ps) * Zs.radius + Zs.centerPoint.y;
          this.addLineTo(ss, ws), Ps += Us
        }
        return this
      }
      addQuadraticCurveTo(ss, ws, Gs, us) {
        let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const cs = (ss, ws, Gs, us) => (1 - ss) * (1 - ss) * ws + 2 * ss * (1 - ss) * Gs + ss * ss * us,
          Es = this._points[this._points.length - 1];
        for (let Ks = 0; Ks <= ns; Ks++) {
          const bs = Ks / ns,
            os = cs(bs, Es.x, ss, Gs),
            Zs = cs(bs, Es.y, ws, us);
          this.addLineTo(os, Zs)
        }
        return this
      }
      addBezierCurveTo(ss, ws, Gs, us, ns, cs) {
        let Es = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const Ks = (ss, ws, Gs, us, ns) => (1 - ss) * (1 - ss) * (1 - ss) * ws + 3 * ss * (1 - ss) * (1 - ss) * Gs + 3 * ss * ss * (1 - ss) * us + ss * ss * ss * ns,
          bs = this._points[this._points.length - 1];
        for (let os = 0; os <= Es; os++) {
          const Zs = os / Es,
            Us = Ks(Zs, bs.x, ss, Gs, ns),
            Ps = Ks(Zs, bs.y, ws, us, cs);
          this.addLineTo(Us, Ps)
        }
        return this
      }
      isPointInside(ss) {
        let ws = !1;
        const Gs = this._points.length;
        for (let us = Gs - 1, ns = 0; ns < Gs; us = ns++) {
          let Gs = this._points[us],
            cs = this._points[ns],
            Es = cs.x - Gs.x,
            Ks = cs.y - Gs.y;
          if (Math.abs(Ks) > Number.EPSILON) {
            if (Ks < 0 && (Gs = this._points[ns], Es = -Es, cs = this._points[us], Ks = -Ks), ss.y < Gs.y || ss.y > cs.y) continue;
            if (ss.y === Gs.y && ss.x === Gs.x) return !0;
            {
              const us = Ks * (ss.x - Gs.x) - Es * (ss.y - Gs.y);
              if (0 === us) return !0;
              if (us < 0) continue;
              ws = !ws
            }
          } else {
            if (ss.y !== Gs.y) continue;
            if (cs.x <= ss.x && ss.x <= Gs.x || Gs.x <= ss.x && ss.x <= cs.x) return !0
          }
        }
        return ws
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let ss = this._length;
        if (this.closed) {
          const ws = this._points[this._points.length - 1];
          ss += this._points[0].subtract(ws).length()
        }
        return ss
      }
      area() {
        const ss = this._points.length;
        let ws = 0;
        for (let Gs = ss - 1, us = 0; us < ss; Gs = us++) ws += this._points[Gs].x * this._points[us].y - this._points[us].x * this._points[Gs].y;
        return .5 * ws
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(ss) {
        if (ss < 0 || ss > 1) return cs.m.Zero();
        const ws = ss * this.length();
        let Gs = 0;
        for (let us = 0; us < this._points.length; us++) {
          const ss = (us + 1) % this._points.length,
            ns = this._points[us],
            Es = this._points[ss].subtract(ns),
            Ks = Es.length() + Gs;
          if (ws >= Gs && ws <= Ks) {
            const ss = Es.normalize(),
              us = ws - Gs;
            return new cs.m(ns.x + ss.x * us, ns.y + ss.y * us)
          }
          Gs = Ks
        }
        return cs.m.Zero()
      }
      static StartingAt(ss, ws) {
        return new os(ss, ws)
      }
    }
    class Zs {
      static CreateQuadraticBezier(ss, ws, Gs, us) {
        us = us > 2 ? us : 3;
        const ns = [],
          Es = (ss, ws, Gs, us) => (1 - ss) * (1 - ss) * ws + 2 * ss * (1 - ss) * Gs + ss * ss * us;
        for (let Ks = 0; Ks <= us; Ks++) ns.push(new cs.o(Es(Ks / us, ss.x, ws.x, Gs.x), Es(Ks / us, ss.y, ws.y, Gs.y), Es(Ks / us, ss.z, ws.z, Gs.z)));
        return new Zs(ns)
      }
      static CreateCubicBezier(ss, ws, Gs, us, ns) {
        ns = ns > 3 ? ns : 4;
        const Es = [],
          Ks = (ss, ws, Gs, us, ns) => (1 - ss) * (1 - ss) * (1 - ss) * ws + 3 * ss * (1 - ss) * (1 - ss) * Gs + 3 * ss * ss * (1 - ss) * us + ss * ss * ss * ns;
        for (let bs = 0; bs <= ns; bs++) Es.push(new cs.o(Ks(bs / ns, ss.x, ws.x, Gs.x, us.x), Ks(bs / ns, ss.y, ws.y, Gs.y, us.y), Ks(bs / ns, ss.z, ws.z, Gs.z, us.z)));
        return new Zs(Es)
      }
      static CreateHermiteSpline(ss, ws, Gs, us, ns) {
        const Es = [],
          Ks = 1 / ns;
        for (let bs = 0; bs <= ns; bs++) Es.push(cs.o.Hermite(ss, ws, Gs, us, bs * Ks));
        return new Zs(Es)
      }
      static CreateCatmullRomSpline(ss, ws, Gs) {
        const us = [],
          ns = 1 / ws;
        let Es = 0;
        if (Gs) {
          const Gs = ss.length;
          for (let Ks = 0; Ks < Gs; Ks++) {
            Es = 0;
            for (let bs = 0; bs < ws; bs++) us.push(cs.o.CatmullRom(ss[Ks % Gs], ss[(Ks + 1) % Gs], ss[(Ks + 2) % Gs], ss[(Ks + 3) % Gs], Es)), Es += ns
          }
          us.push(us[0])
        } else {
          const Gs = [];
          Gs.push(ss[0].clone()), Gs.push(...ss), Gs.push(ss[ss.length - 1].clone());
          let Ks = 0;
          for (; Ks < Gs.length - 3; Ks++) {
            Es = 0;
            for (let ss = 0; ss < ws; ss++) us.push(cs.o.CatmullRom(Gs[Ks], Gs[Ks + 1], Gs[Ks + 2], Gs[Ks + 3], Es)), Es += ns
          }
          Ks--, us.push(cs.o.CatmullRom(Gs[Ks], Gs[Ks + 1], Gs[Ks + 2], Gs[Ks + 3], Es))
        }
        return new Zs(us)
      }
      static ArcThru3Points(ss, ws, Gs) {
        let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          ns = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Ks = [],
          bs = ws.subtract(ss),
          os = Gs.subtract(ws),
          Us = ss.subtract(Gs),
          Ps = cs.o.Cross(bs, os),
          xs = Ps.length();
        if (xs < Math.pow(10, -8)) return new Zs(Ks);
        const qs = bs.lengthSquared(),
          ks = os.lengthSquared(),
          Qs = Us.lengthSquared(),
          Ms = Ps.lengthSquared(),
          ls = .5 * bs.length() * os.length() * Us.length() / xs,
          Cs = -.5 * ks * cs.o.Dot(bs, Us) / Ms,
          ms = -.5 * Qs * cs.o.Dot(bs, os) / Ms,
          gs = -.5 * qs * cs.o.Dot(os, Us) / Ms,
          rs = ss.scale(Cs).add(ws.scale(ms)).add(Gs.scale(gs)),
          Ds = ss.subtract(rs).normalize(),
          ys = cs.o.Cross(Ps, Ds).normalize();
        if (Es) {
          const ws = 2 * Math.PI / us;
          for (let ss = 0; ss <= 2 * Math.PI; ss += ws) Ks.push(rs.add(Ds.scale(ls * Math.cos(ss)).add(ys.scale(ls * Math.sin(ss)))));
          Ks.push(ss)
        } else {
          const ws = 1 / us;
          let cs, Es = 0;
          do {
            cs = rs.add(Ds.scale(ls * Math.cos(Es)).add(ys.scale(ls * Math.sin(Es)))), Ks.push(cs), Es += ws
          } while (!cs.equalsWithEpsilon(Gs, ls * ws * 1.1));
          Ks.push(Gs), ns && Ks.push(ss)
        }
        return new Zs(Ks)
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
        const ws = this._points[this._points.length - 1],
          Gs = this._points.slice(),
          us = ss.getPoints();
        for (let ns = 1; ns < us.length; ns++) Gs.push(us[ns].subtract(us[0]).add(ws));
        return new Zs(Gs)
      }
      _computeLength(ss) {
        let ws = 0;
        for (let Gs = 1; Gs < ss.length; Gs++) ws += ss[Gs].subtract(ss[Gs - 1]).length();
        return ws
      }
    }
  },
  42718: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs
    });
    var us = Gs(42727);
    const ns = (ss, ws, Gs) => ss ? ss.getClassName && "Mesh" === ss.getClassName() ? null : !ss.getClassName || "SubMesh" !== ss.getClassName() && "PhysicsBody" !== ss.getClassName() ? ss.clone ? ss.clone() : Array.isArray(ss) ? ss.slice() : Gs && "object" === typeof ss ? {
      ...ss
    } : null : ss.clone(ws) : null;
    class cs {
      static DeepCopy(ss, ws, Gs, cs) {
        let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ks = function(ss) {
          const ws = [];
          do {
            const Gs = Object.getOwnPropertyNames(ss);
            for (const ss of Gs) - 1 === ws.indexOf(ss) && ws.push(ss)
          } while (ss = Object.getPrototypeOf(ss));
          return ws
        }(ss);
        for (const os of Ks) {
          if ("_" === os[0] && (!cs || -1 === cs.indexOf(os))) continue;
          if (os.endsWith("Observable")) continue;
          if (Gs && -1 !== Gs.indexOf(os)) continue;
          const Ks = ss[os],
            Zs = typeof Ks;
          if ("function" !== Zs) try {
            if ("object" === Zs)
              if (Ks instanceof Uint8Array) ws[os] = Uint8Array.from(Ks);
              else if (Ks instanceof Array) {
              if (ws[os] = [], Ks.length > 0)
                if ("object" == typeof Ks[0])
                  for (let ss = 0; ss < Ks.length; ss++) {
                    const Gs = ns(Ks[ss], ws, Es); - 1 === ws[os].indexOf(Gs) && ws[os].push(Gs)
                  } else ws[os] = Ks.slice(0)
            } else ws[os] = ns(Ks, ws, Es);
            else ws[os] = Ks
          } catch (bs) {
            us.c.Warn(bs.message)
          }
        }
      }
    }
  },
  42727: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => us
    });
    class us {
      static _CheckLimit(ss, ws) {
        let Gs = us._LogLimitOutputs[ss];
        return Gs ? Gs.current++ : (Gs = {
          limit: ws,
          current: 1
        }, us._LogLimitOutputs[ss] = Gs), Gs.current <= Gs.limit
      }
      static _GenerateLimitMessage(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Gs = us._LogLimitOutputs[ss];
        if (!Gs || !us.MessageLimitReached) return;
        const ns = this._Levels[ws];
        Gs.current === Gs.limit && us[ns.name](us.MessageLimitReached.replace(/%LIMIT%/g, "" + Gs.limit).replace(/%TYPE%/g, ns.name ?? ""))
      }
      static _AddLogEntry(ss) {
        us._LogCache = ss + us._LogCache, us.OnNewCacheEntry && us.OnNewCacheEntry(ss)
      }
      static _FormatMessage(ss) {
        const ws = ss => ss < 10 ? "0" + ss : "" + ss,
          Gs = new Date;
        return "[" + ws(Gs.getHours()) + ":" + ws(Gs.getMinutes()) + ":" + ws(Gs.getSeconds()) + "]: " + ss
      }
      static _LogDisabled(ss, ws) {}
      static _LogEnabled() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          ws = arguments.length > 1 ? arguments[1] : void 0,
          Gs = arguments.length > 2 ? arguments[2] : void 0;
        const ns = Array.isArray(ws) ? ws[0] : ws;
        if (void 0 !== Gs && !us._CheckLimit(ns, Gs)) return;
        const cs = us._FormatMessage(ns),
          Es = this._Levels[ss],
          Ks = Array.isArray(ws) ? ws.slice(1) : [];
        Es.logFunc && Es.logFunc("BJS - " + cs, ...Ks);
        const bs = `<div style='color:${Es.color}'>${cs}</div><br>`;
        us._AddLogEntry(bs), us._GenerateLimitMessage(ns, ss)
      }
      static get LogCache() {
        return us._LogCache
      }
      static ClearLogCache() {
        us._LogCache = "", us._LogLimitOutputs = {}, us.errorsCount = 0
      }
      static set LogLevels(ss) {
        us.Log = us._LogDisabled, us.Warn = us._LogDisabled, us.Error = us._LogDisabled;
        const ws = [us.MessageLogLevel, us.WarningLogLevel, us.ErrorLogLevel];
        for (const Gs of ws)
          if ((ss & Gs) === Gs) {
            const ss = this._Levels[Gs];
            us[ss.name] = us._LogEnabled.bind(us, Gs)
          }
      }
    }
    us.NoneLogLevel = 0, us.MessageLogLevel = 1, us.WarningLogLevel = 2, us.ErrorLogLevel = 4, us.AllLogLevel = 7, us.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", us._LogCache = "", us._LogLimitOutputs = {}, us._Levels = [{}, {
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
    }], us.errorsCount = 0, us.Log = us._LogEnabled.bind(us, us.MessageLogLevel), us.Warn = us._LogEnabled.bind(us, us.WarningLogLevel), us.Error = us._LogEnabled.bind(us, us.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);