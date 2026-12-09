export const id = 316;
export const ids = [316];
export const modules = {
  45888: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      i: () => kt,
      l: () => et
    });
    var Lt, Rt = ht(41267),
      At = ht(41225);
    ! function(tt) {
      tt[tt.CW = 0] = "CW", tt[tt.CCW = 1] = "CCW"
    }(Lt || (Lt = {}));
    class bt {
      static Interpolate(tt, pt, ht, Lt, Rt) {
        if (0 === tt) return 0;
        const At = 1 - 3 * Lt + 3 * pt,
          bt = 3 * Lt - 6 * pt,
          Ut = 3 * pt;
        let Gt = tt;
        for (let et = 0; et < 5; et++) {
          const pt = Gt * Gt;
          Gt -= (At * (pt * Gt) + bt * pt + Ut * Gt - tt) * (1 / (3 * At * pt + 2 * bt * Gt + Ut)), Gt = Math.min(1, Math.max(0, Gt))
        }
        return 3 * Math.pow(1 - Gt, 2) * Gt * ht + 3 * (1 - Gt) * Math.pow(Gt, 2) * Rt + Math.pow(Gt, 3)
      }
    }
    class Ut {
      constructor(tt) {
        this._radians = tt, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(tt, pt) {
        const ht = pt.subtract(tt),
          Lt = Math.atan2(ht.y, ht.x);
        return new Ut(Lt)
      }
      static BetweenTwoVectors(tt, pt) {
        let ht = tt.lengthSquared() * pt.lengthSquared();
        if (0 === ht) return new Ut(Math.PI / 2);
        ht = Math.sqrt(ht);
        let Lt = tt.dot(pt) / ht;
        Lt = (0, Rt.Clamp)(Lt, -1, 1);
        const At = Math.acos(Lt);
        return new Ut(At)
      }
      static FromRadians(tt) {
        return new Ut(tt)
      }
      static FromDegrees(tt) {
        return new Ut(tt * Math.PI / 180)
      }
    }
    class Gt {
      constructor(tt, pt, ht) {
        this.startPoint = tt, this.midPoint = pt, this.endPoint = ht;
        const Lt = Math.pow(pt.x, 2) + Math.pow(pt.y, 2),
          Rt = (Math.pow(tt.x, 2) + Math.pow(tt.y, 2) - Lt) / 2,
          bt = (Lt - Math.pow(ht.x, 2) - Math.pow(ht.y, 2)) / 2,
          Gt = (tt.x - pt.x) * (pt.y - ht.y) - (pt.x - ht.x) * (tt.y - pt.y);
        this.centerPoint = new At.p((Rt * (pt.y - ht.y) - bt * (tt.y - pt.y)) / Gt, ((tt.x - pt.x) * bt - (pt.x - ht.x) * Rt) / Gt), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Ut.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const et = this.startAngle.degrees();
        let kt = Ut.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          mt = Ut.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        kt - et > 180 && (kt -= 360), kt - et < -180 && (kt += 360), mt - kt > 180 && (mt -= 360), mt - kt < -180 && (mt += 360), this.orientation = kt - et < 0 ? 0 : 1, this.angle = Ut.FromDegrees(0 === this.orientation ? et - mt : mt - et)
      }
    }
    class et {
      constructor(tt, pt) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new At.p(tt, pt))
      }
      addLineTo(tt, pt) {
        if (this.closed) return this;
        const ht = new At.p(tt, pt),
          Lt = this._points[this._points.length - 1];
        return this._points.push(ht), this._length += ht.subtract(Lt).length(), this
      }
      addArcTo(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const bt = this._points[this._points.length - 1],
          Ut = new At.p(tt, pt),
          et = new At.p(ht, Lt),
          kt = new Gt(bt, Ut, et);
        let mt = kt.angle.radians() / Rt;
        0 === kt.orientation && (mt *= -1);
        let Tt = kt.startAngle.radians() + mt;
        for (let At = 0; At < Rt; At++) {
          const tt = Math.cos(Tt) * kt.radius + kt.centerPoint.x,
            pt = Math.sin(Tt) * kt.radius + kt.centerPoint.y;
          this.addLineTo(tt, pt), Tt += mt
        }
        return this
      }
      addQuadraticCurveTo(tt, pt, ht, Lt) {
        let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const At = (tt, pt, ht, Lt) => (1 - tt) * (1 - tt) * pt + 2 * tt * (1 - tt) * ht + tt * tt * Lt,
          bt = this._points[this._points.length - 1];
        for (let Ut = 0; Ut <= Rt; Ut++) {
          const Gt = Ut / Rt,
            et = At(Gt, bt.x, tt, ht),
            kt = At(Gt, bt.y, pt, Lt);
          this.addLineTo(et, kt)
        }
        return this
      }
      addBezierCurveTo(tt, pt, ht, Lt, Rt, At) {
        let bt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const Ut = (tt, pt, ht, Lt, Rt) => (1 - tt) * (1 - tt) * (1 - tt) * pt + 3 * tt * (1 - tt) * (1 - tt) * ht + 3 * tt * tt * (1 - tt) * Lt + tt * tt * tt * Rt,
          Gt = this._points[this._points.length - 1];
        for (let et = 0; et <= bt; et++) {
          const kt = et / bt,
            mt = Ut(kt, Gt.x, tt, ht, Rt),
            Tt = Ut(kt, Gt.y, pt, Lt, At);
          this.addLineTo(mt, Tt)
        }
        return this
      }
      isPointInside(tt) {
        let pt = !1;
        const ht = this._points.length;
        for (let Lt = ht - 1, Rt = 0; Rt < ht; Lt = Rt++) {
          let ht = this._points[Lt],
            At = this._points[Rt],
            bt = At.x - ht.x,
            Ut = At.y - ht.y;
          if (Math.abs(Ut) > Number.EPSILON) {
            if (Ut < 0 && (ht = this._points[Rt], bt = -bt, At = this._points[Lt], Ut = -Ut), tt.y < ht.y || tt.y > At.y) continue;
            if (tt.y === ht.y && tt.x === ht.x) return !0;
            {
              const Lt = Ut * (tt.x - ht.x) - bt * (tt.y - ht.y);
              if (0 === Lt) return !0;
              if (Lt < 0) continue;
              pt = !pt
            }
          } else {
            if (tt.y !== ht.y) continue;
            if (At.x <= tt.x && tt.x <= ht.x || ht.x <= tt.x && tt.x <= At.x) return !0
          }
        }
        return pt
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let tt = this._length;
        if (this.closed) {
          const pt = this._points[this._points.length - 1];
          tt += this._points[0].subtract(pt).length()
        }
        return tt
      }
      area() {
        const tt = this._points.length;
        let pt = 0;
        for (let ht = tt - 1, Lt = 0; Lt < tt; ht = Lt++) pt += this._points[ht].x * this._points[Lt].y - this._points[Lt].x * this._points[ht].y;
        return .5 * pt
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(tt) {
        if (tt < 0 || tt > 1) return At.p.Zero();
        const pt = tt * this.length();
        let ht = 0;
        for (let Lt = 0; Lt < this._points.length; Lt++) {
          const tt = (Lt + 1) % this._points.length,
            Rt = this._points[Lt],
            bt = this._points[tt].subtract(Rt),
            Ut = bt.length() + ht;
          if (pt >= ht && pt <= Ut) {
            const tt = bt.normalize(),
              Lt = pt - ht;
            return new At.p(Rt.x + tt.x * Lt, Rt.y + tt.y * Lt)
          }
          ht = Ut
        }
        return At.p.Zero()
      }
      static StartingAt(tt, pt) {
        return new et(tt, pt)
      }
    }
    class kt {
      static CreateQuadraticBezier(tt, pt, ht, Lt) {
        Lt = Lt > 2 ? Lt : 3;
        const Rt = [],
          bt = (tt, pt, ht, Lt) => (1 - tt) * (1 - tt) * pt + 2 * tt * (1 - tt) * ht + tt * tt * Lt;
        for (let Ut = 0; Ut <= Lt; Ut++) Rt.push(new At.s(bt(Ut / Lt, tt.x, pt.x, ht.x), bt(Ut / Lt, tt.y, pt.y, ht.y), bt(Ut / Lt, tt.z, pt.z, ht.z)));
        return new kt(Rt)
      }
      static CreateCubicBezier(tt, pt, ht, Lt, Rt) {
        Rt = Rt > 3 ? Rt : 4;
        const bt = [],
          Ut = (tt, pt, ht, Lt, Rt) => (1 - tt) * (1 - tt) * (1 - tt) * pt + 3 * tt * (1 - tt) * (1 - tt) * ht + 3 * tt * tt * (1 - tt) * Lt + tt * tt * tt * Rt;
        for (let Gt = 0; Gt <= Rt; Gt++) bt.push(new At.s(Ut(Gt / Rt, tt.x, pt.x, ht.x, Lt.x), Ut(Gt / Rt, tt.y, pt.y, ht.y, Lt.y), Ut(Gt / Rt, tt.z, pt.z, ht.z, Lt.z)));
        return new kt(bt)
      }
      static CreateHermiteSpline(tt, pt, ht, Lt, Rt) {
        const bt = [],
          Ut = 1 / Rt;
        for (let Gt = 0; Gt <= Rt; Gt++) bt.push(At.s.Hermite(tt, pt, ht, Lt, Gt * Ut));
        return new kt(bt)
      }
      static CreateCatmullRomSpline(tt, pt, ht) {
        const Lt = [],
          Rt = 1 / pt;
        let bt = 0;
        if (ht) {
          const ht = tt.length;
          for (let Ut = 0; Ut < ht; Ut++) {
            bt = 0;
            for (let Gt = 0; Gt < pt; Gt++) Lt.push(At.s.CatmullRom(tt[Ut % ht], tt[(Ut + 1) % ht], tt[(Ut + 2) % ht], tt[(Ut + 3) % ht], bt)), bt += Rt
          }
          Lt.push(Lt[0])
        } else {
          const ht = [];
          ht.push(tt[0].clone()), ht.push(...tt), ht.push(tt[tt.length - 1].clone());
          let Ut = 0;
          for (; Ut < ht.length - 3; Ut++) {
            bt = 0;
            for (let tt = 0; tt < pt; tt++) Lt.push(At.s.CatmullRom(ht[Ut], ht[Ut + 1], ht[Ut + 2], ht[Ut + 3], bt)), bt += Rt
          }
          Ut--, Lt.push(At.s.CatmullRom(ht[Ut], ht[Ut + 1], ht[Ut + 2], ht[Ut + 3], bt))
        }
        return new kt(Lt)
      }
      static ArcThru3Points(tt, pt, ht) {
        let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          Rt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          bt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Ut = [],
          Gt = pt.subtract(tt),
          et = ht.subtract(pt),
          mt = tt.subtract(ht),
          Tt = At.s.Cross(Gt, et),
          Ot = Tt.length();
        if (Ot < Math.pow(10, -8)) return new kt(Ut);
        const rt = Gt.lengthSquared(),
          ft = et.lengthSquared(),
          Kt = mt.lengthSquared(),
          it = Tt.lengthSquared(),
          qt = .5 * Gt.length() * et.length() * mt.length() / Ot,
          ot = -.5 * ft * At.s.Dot(Gt, mt) / it,
          It = -.5 * Kt * At.s.Dot(Gt, et) / it,
          Qt = -.5 * rt * At.s.Dot(et, mt) / it,
          Yt = tt.scale(ot).add(pt.scale(It)).add(ht.scale(Qt)),
          Bt = tt.subtract(Yt).normalize(),
          Dt = At.s.Cross(Tt, Bt).normalize();
        if (bt) {
          const pt = 2 * Math.PI / Lt;
          for (let tt = 0; tt <= 2 * Math.PI; tt += pt) Ut.push(Yt.add(Bt.scale(qt * Math.cos(tt)).add(Dt.scale(qt * Math.sin(tt)))));
          Ut.push(tt)
        } else {
          const pt = 1 / Lt;
          let At, bt = 0;
          do {
            At = Yt.add(Bt.scale(qt * Math.cos(bt)).add(Dt.scale(qt * Math.sin(bt)))), Ut.push(At), bt += pt
          } while (!At.equalsWithEpsilon(ht, qt * pt * 1.1));
          Ut.push(ht), Rt && Ut.push(tt)
        }
        return new kt(Ut)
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
        const pt = this._points[this._points.length - 1],
          ht = this._points.slice(),
          Lt = tt.getPoints();
        for (let Rt = 1; Rt < Lt.length; Rt++) ht.push(Lt[Rt].subtract(Lt[0]).add(pt));
        return new kt(ht)
      }
      _computeLength(tt) {
        let pt = 0;
        for (let ht = 1; ht < tt.length; ht++) pt += tt[ht].subtract(tt[ht - 1]).length();
        return pt
      }
    }
  },
  42956: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At
    });
    var Lt = ht(42964);
    const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
      ...tt
    } : null : tt.clone(pt) : null;
    class At {
      static DeepCopy(tt, pt, ht, At) {
        let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Ut = function(tt) {
          const pt = [];
          do {
            const ht = Object.getOwnPropertyNames(tt);
            for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
          } while (tt = Object.getPrototypeOf(tt));
          return pt
        }(tt);
        for (const et of Ut) {
          if ("_" === et[0] && (!At || -1 === At.indexOf(et))) continue;
          if (et.endsWith("Observable")) continue;
          if (ht && -1 !== ht.indexOf(et)) continue;
          const Ut = tt[et],
            kt = typeof Ut;
          if ("function" !== kt) try {
            if ("object" === kt)
              if (Ut instanceof Uint8Array) pt[et] = Uint8Array.from(Ut);
              else if (Ut instanceof Array) {
              if (pt[et] = [], Ut.length > 0)
                if ("object" == typeof Ut[0])
                  for (let tt = 0; tt < Ut.length; tt++) {
                    const ht = Rt(Ut[tt], pt, bt); - 1 === pt[et].indexOf(ht) && pt[et].push(ht)
                  } else pt[et] = Ut.slice(0)
            } else pt[et] = Rt(Ut, pt, bt);
            else pt[et] = Ut
          } catch (Gt) {
            Lt.c.Warn(Gt.message)
          }
        }
      }
    }
  },
  42964: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt
    });
    class Lt {
      static _CheckLimit(tt, pt) {
        let ht = Lt._LogLimitOutputs[tt];
        return ht ? ht.current++ : (ht = {
          limit: pt,
          current: 1
        }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
      }
      static _GenerateLimitMessage(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const ht = Lt._LogLimitOutputs[tt];
        if (!ht || !Lt.MessageLimitReached) return;
        const Rt = this._Levels[pt];
        ht.current === ht.limit && Lt[Rt.name](Lt.MessageLimitReached.replace(/%LIMIT%/g, "" + ht.limit).replace(/%TYPE%/g, Rt.name ?? ""))
      }
      static _AddLogEntry(tt) {
        Lt._LogCache = tt + Lt._LogCache, Lt.OnNewCacheEntry && Lt.OnNewCacheEntry(tt)
      }
      static _FormatMessage(tt) {
        const pt = tt => tt < 10 ? "0" + tt : "" + tt,
          ht = new Date;
        return "[" + pt(ht.getHours()) + ":" + pt(ht.getMinutes()) + ":" + pt(ht.getSeconds()) + "]: " + tt
      }
      static _LogDisabled(tt, pt) {}
      static _LogEnabled() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          pt = arguments.length > 1 ? arguments[1] : void 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        const Rt = Array.isArray(pt) ? pt[0] : pt;
        if (void 0 !== ht && !Lt._CheckLimit(Rt, ht)) return;
        const At = Lt._FormatMessage(Rt),
          bt = this._Levels[tt],
          Ut = Array.isArray(pt) ? pt.slice(1) : [];
        bt.logFunc && bt.logFunc("BJS - " + At, ...Ut);
        const Gt = `<div style='color:${bt.color}'>${At}</div><br>`;
        Lt._AddLogEntry(Gt), Lt._GenerateLimitMessage(Rt, tt)
      }
      static get LogCache() {
        return Lt._LogCache
      }
      static ClearLogCache() {
        Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt.errorsCount = 0
      }
      static set LogLevels(tt) {
        Lt.Log = Lt._LogDisabled, Lt.Warn = Lt._LogDisabled, Lt.Error = Lt._LogDisabled;
        const pt = [Lt.MessageLogLevel, Lt.WarningLogLevel, Lt.ErrorLogLevel];
        for (const ht of pt)
          if ((tt & ht) === ht) {
            const tt = this._Levels[ht];
            Lt[tt.name] = Lt._LogEnabled.bind(Lt, ht)
          }
      }
    }
    Lt.NoneLogLevel = 0, Lt.MessageLogLevel = 1, Lt.WarningLogLevel = 2, Lt.ErrorLogLevel = 4, Lt.AllLogLevel = 7, Lt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt._Levels = [{}, {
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
    }], Lt.errorsCount = 0, Lt.Log = Lt._LogEnabled.bind(Lt, Lt.MessageLogLevel), Lt.Warn = Lt._LogEnabled.bind(Lt, Lt.WarningLogLevel), Lt.Error = Lt._LogEnabled.bind(Lt, Lt.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);