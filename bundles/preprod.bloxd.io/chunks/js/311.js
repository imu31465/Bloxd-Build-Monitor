export const id = 311;
export const ids = [311];
export const modules = {
  45192: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      f: () => Ab,
      j: () => mb
    });
    var Yb, Vb = Qb(40659),
      Hb = Qb(40628);
    ! function(bb) {
      bb[bb.CW = 0] = "CW", bb[bb.CCW = 1] = "CCW"
    }(Yb || (Yb = {}));
    class Sb {
      static Interpolate(bb, Lb, Qb, Yb, Vb) {
        if (0 === bb) return 0;
        const Hb = 1 - 3 * Yb + 3 * Lb,
          Sb = 3 * Yb - 6 * Lb,
          rb = 3 * Lb;
        let fb = bb;
        for (let mb = 0; mb < 5; mb++) {
          const Lb = fb * fb;
          fb -= (Hb * (Lb * fb) + Sb * Lb + rb * fb - bb) * (1 / (3 * Hb * Lb + 2 * Sb * fb + rb)), fb = Math.min(1, Math.max(0, fb))
        }
        return 3 * Math.pow(1 - fb, 2) * fb * Qb + 3 * (1 - fb) * Math.pow(fb, 2) * Vb + Math.pow(fb, 3)
      }
    }
    class rb {
      constructor(bb) {
        this._radians = bb, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(bb, Lb) {
        const Qb = Lb.subtract(bb),
          Yb = Math.atan2(Qb.y, Qb.x);
        return new rb(Yb)
      }
      static BetweenTwoVectors(bb, Lb) {
        let Qb = bb.lengthSquared() * Lb.lengthSquared();
        if (0 === Qb) return new rb(Math.PI / 2);
        Qb = Math.sqrt(Qb);
        let Yb = bb.dot(Lb) / Qb;
        Yb = (0, Vb.Clamp)(Yb, -1, 1);
        const Hb = Math.acos(Yb);
        return new rb(Hb)
      }
      static FromRadians(bb) {
        return new rb(bb)
      }
      static FromDegrees(bb) {
        return new rb(bb * Math.PI / 180)
      }
    }
    class fb {
      constructor(bb, Lb, Qb) {
        this.startPoint = bb, this.midPoint = Lb, this.endPoint = Qb;
        const Yb = Math.pow(Lb.x, 2) + Math.pow(Lb.y, 2),
          Vb = (Math.pow(bb.x, 2) + Math.pow(bb.y, 2) - Yb) / 2,
          Sb = (Yb - Math.pow(Qb.x, 2) - Math.pow(Qb.y, 2)) / 2,
          fb = (bb.x - Lb.x) * (Lb.y - Qb.y) - (Lb.x - Qb.x) * (bb.y - Lb.y);
        this.centerPoint = new Hb.i((Vb * (Lb.y - Qb.y) - Sb * (bb.y - Lb.y)) / fb, ((bb.x - Lb.x) * Sb - (Lb.x - Qb.x) * Vb) / fb), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = rb.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const mb = this.startAngle.degrees();
        let Ab = rb.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          Fb = rb.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        Ab - mb > 180 && (Ab -= 360), Ab - mb < -180 && (Ab += 360), Fb - Ab > 180 && (Fb -= 360), Fb - Ab < -180 && (Fb += 360), this.orientation = Ab - mb < 0 ? 0 : 1, this.angle = rb.FromDegrees(0 === this.orientation ? mb - Fb : Fb - mb)
      }
    }
    class mb {
      constructor(bb, Lb) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Hb.i(bb, Lb))
      }
      addLineTo(bb, Lb) {
        if (this.closed) return this;
        const Qb = new Hb.i(bb, Lb),
          Yb = this._points[this._points.length - 1];
        return this._points.push(Qb), this._length += Qb.subtract(Yb).length(), this
      }
      addArcTo(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Sb = this._points[this._points.length - 1],
          rb = new Hb.i(bb, Lb),
          mb = new Hb.i(Qb, Yb),
          Ab = new fb(Sb, rb, mb);
        let Fb = Ab.angle.radians() / Vb;
        0 === Ab.orientation && (Fb *= -1);
        let wb = Ab.startAngle.radians() + Fb;
        for (let Hb = 0; Hb < Vb; Hb++) {
          const bb = Math.cos(wb) * Ab.radius + Ab.centerPoint.x,
            Lb = Math.sin(wb) * Ab.radius + Ab.centerPoint.y;
          this.addLineTo(bb, Lb), wb += Fb
        }
        return this
      }
      addQuadraticCurveTo(bb, Lb, Qb, Yb) {
        let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Hb = (bb, Lb, Qb, Yb) => (1 - bb) * (1 - bb) * Lb + 2 * bb * (1 - bb) * Qb + bb * bb * Yb,
          Sb = this._points[this._points.length - 1];
        for (let rb = 0; rb <= Vb; rb++) {
          const fb = rb / Vb,
            mb = Hb(fb, Sb.x, bb, Qb),
            Ab = Hb(fb, Sb.y, Lb, Yb);
          this.addLineTo(mb, Ab)
        }
        return this
      }
      addBezierCurveTo(bb, Lb, Qb, Yb, Vb, Hb) {
        let Sb = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const rb = (bb, Lb, Qb, Yb, Vb) => (1 - bb) * (1 - bb) * (1 - bb) * Lb + 3 * bb * (1 - bb) * (1 - bb) * Qb + 3 * bb * bb * (1 - bb) * Yb + bb * bb * bb * Vb,
          fb = this._points[this._points.length - 1];
        for (let mb = 0; mb <= Sb; mb++) {
          const Ab = mb / Sb,
            Fb = rb(Ab, fb.x, bb, Qb, Vb),
            wb = rb(Ab, fb.y, Lb, Yb, Hb);
          this.addLineTo(Fb, wb)
        }
        return this
      }
      isPointInside(bb) {
        let Lb = !1;
        const Qb = this._points.length;
        for (let Yb = Qb - 1, Vb = 0; Vb < Qb; Yb = Vb++) {
          let Qb = this._points[Yb],
            Hb = this._points[Vb],
            Sb = Hb.x - Qb.x,
            rb = Hb.y - Qb.y;
          if (Math.abs(rb) > Number.EPSILON) {
            if (rb < 0 && (Qb = this._points[Vb], Sb = -Sb, Hb = this._points[Yb], rb = -rb), bb.y < Qb.y || bb.y > Hb.y) continue;
            if (bb.y === Qb.y && bb.x === Qb.x) return !0;
            {
              const Yb = rb * (bb.x - Qb.x) - Sb * (bb.y - Qb.y);
              if (0 === Yb) return !0;
              if (Yb < 0) continue;
              Lb = !Lb
            }
          } else {
            if (bb.y !== Qb.y) continue;
            if (Hb.x <= bb.x && bb.x <= Qb.x || Qb.x <= bb.x && bb.x <= Hb.x) return !0
          }
        }
        return Lb
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let bb = this._length;
        if (this.closed) {
          const Lb = this._points[this._points.length - 1];
          bb += this._points[0].subtract(Lb).length()
        }
        return bb
      }
      area() {
        const bb = this._points.length;
        let Lb = 0;
        for (let Qb = bb - 1, Yb = 0; Yb < bb; Qb = Yb++) Lb += this._points[Qb].x * this._points[Yb].y - this._points[Yb].x * this._points[Qb].y;
        return .5 * Lb
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(bb) {
        if (bb < 0 || bb > 1) return Hb.i.Zero();
        const Lb = bb * this.length();
        let Qb = 0;
        for (let Yb = 0; Yb < this._points.length; Yb++) {
          const bb = (Yb + 1) % this._points.length,
            Vb = this._points[Yb],
            Sb = this._points[bb].subtract(Vb),
            rb = Sb.length() + Qb;
          if (Lb >= Qb && Lb <= rb) {
            const bb = Sb.normalize(),
              Yb = Lb - Qb;
            return new Hb.i(Vb.x + bb.x * Yb, Vb.y + bb.y * Yb)
          }
          Qb = rb
        }
        return Hb.i.Zero()
      }
      static StartingAt(bb, Lb) {
        return new mb(bb, Lb)
      }
    }
    class Ab {
      static CreateQuadraticBezier(bb, Lb, Qb, Yb) {
        Yb = Yb > 2 ? Yb : 3;
        const Vb = [],
          Sb = (bb, Lb, Qb, Yb) => (1 - bb) * (1 - bb) * Lb + 2 * bb * (1 - bb) * Qb + bb * bb * Yb;
        for (let rb = 0; rb <= Yb; rb++) Vb.push(new Hb.l(Sb(rb / Yb, bb.x, Lb.x, Qb.x), Sb(rb / Yb, bb.y, Lb.y, Qb.y), Sb(rb / Yb, bb.z, Lb.z, Qb.z)));
        return new Ab(Vb)
      }
      static CreateCubicBezier(bb, Lb, Qb, Yb, Vb) {
        Vb = Vb > 3 ? Vb : 4;
        const Sb = [],
          rb = (bb, Lb, Qb, Yb, Vb) => (1 - bb) * (1 - bb) * (1 - bb) * Lb + 3 * bb * (1 - bb) * (1 - bb) * Qb + 3 * bb * bb * (1 - bb) * Yb + bb * bb * bb * Vb;
        for (let fb = 0; fb <= Vb; fb++) Sb.push(new Hb.l(rb(fb / Vb, bb.x, Lb.x, Qb.x, Yb.x), rb(fb / Vb, bb.y, Lb.y, Qb.y, Yb.y), rb(fb / Vb, bb.z, Lb.z, Qb.z, Yb.z)));
        return new Ab(Sb)
      }
      static CreateHermiteSpline(bb, Lb, Qb, Yb, Vb) {
        const Sb = [],
          rb = 1 / Vb;
        for (let fb = 0; fb <= Vb; fb++) Sb.push(Hb.l.Hermite(bb, Lb, Qb, Yb, fb * rb));
        return new Ab(Sb)
      }
      static CreateCatmullRomSpline(bb, Lb, Qb) {
        const Yb = [],
          Vb = 1 / Lb;
        let Sb = 0;
        if (Qb) {
          const Qb = bb.length;
          for (let rb = 0; rb < Qb; rb++) {
            Sb = 0;
            for (let fb = 0; fb < Lb; fb++) Yb.push(Hb.l.CatmullRom(bb[rb % Qb], bb[(rb + 1) % Qb], bb[(rb + 2) % Qb], bb[(rb + 3) % Qb], Sb)), Sb += Vb
          }
          Yb.push(Yb[0])
        } else {
          const Qb = [];
          Qb.push(bb[0].clone()), Qb.push(...bb), Qb.push(bb[bb.length - 1].clone());
          let rb = 0;
          for (; rb < Qb.length - 3; rb++) {
            Sb = 0;
            for (let bb = 0; bb < Lb; bb++) Yb.push(Hb.l.CatmullRom(Qb[rb], Qb[rb + 1], Qb[rb + 2], Qb[rb + 3], Sb)), Sb += Vb
          }
          rb--, Yb.push(Hb.l.CatmullRom(Qb[rb], Qb[rb + 1], Qb[rb + 2], Qb[rb + 3], Sb))
        }
        return new Ab(Yb)
      }
      static ArcThru3Points(bb, Lb, Qb) {
        let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Sb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const rb = [],
          fb = Lb.subtract(bb),
          mb = Qb.subtract(Lb),
          Fb = bb.subtract(Qb),
          wb = Hb.l.Cross(fb, mb),
          Xb = wb.length();
        if (Xb < Math.pow(10, -8)) return new Ab(rb);
        const Gb = fb.lengthSquared(),
          Tb = mb.lengthSquared(),
          kb = Fb.lengthSquared(),
          ib = wb.lengthSquared(),
          ab = .5 * fb.length() * mb.length() * Fb.length() / Xb,
          lb = -.5 * Tb * Hb.l.Dot(fb, Fb) / ib,
          Nb = -.5 * kb * Hb.l.Dot(fb, mb) / ib,
          sb = -.5 * Gb * Hb.l.Dot(mb, Fb) / ib,
          xb = bb.scale(lb).add(Lb.scale(Nb)).add(Qb.scale(sb)),
          zb = bb.subtract(xb).normalize(),
          Pb = Hb.l.Cross(wb, zb).normalize();
        if (Sb) {
          const Lb = 2 * Math.PI / Yb;
          for (let bb = 0; bb <= 2 * Math.PI; bb += Lb) rb.push(xb.add(zb.scale(ab * Math.cos(bb)).add(Pb.scale(ab * Math.sin(bb)))));
          rb.push(bb)
        } else {
          const Lb = 1 / Yb;
          let Hb, Sb = 0;
          do {
            Hb = xb.add(zb.scale(ab * Math.cos(Sb)).add(Pb.scale(ab * Math.sin(Sb)))), rb.push(Hb), Sb += Lb
          } while (!Hb.equalsWithEpsilon(Qb, ab * Lb * 1.1));
          rb.push(Qb), Vb && rb.push(bb)
        }
        return new Ab(rb)
      }
      constructor(bb) {
        this._length = 0, this._points = bb, this._length = this._computeLength(bb)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (bb) {
        const Lb = this._points[this._points.length - 1],
          Qb = this._points.slice(),
          Yb = bb.getPoints();
        for (let Vb = 1; Vb < Yb.length; Vb++) Qb.push(Yb[Vb].subtract(Yb[0]).add(Lb));
        return new Ab(Qb)
      }
      _computeLength(bb) {
        let Lb = 0;
        for (let Qb = 1; Qb < bb.length; Qb++) Lb += bb[Qb].subtract(bb[Qb - 1]).length();
        return Lb
      }
    }
  },
  42357: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(42366);
    const Vb = (bb, Lb, Qb) => bb ? bb.getClassName && "Mesh" === bb.getClassName() ? null : !bb.getClassName || "SubMesh" !== bb.getClassName() && "PhysicsBody" !== bb.getClassName() ? bb.clone ? bb.clone() : Array.isArray(bb) ? bb.slice() : Qb && "object" === typeof bb ? {
      ...bb
    } : null : bb.clone(Lb) : null;
    class Hb {
      static DeepCopy(bb, Lb, Qb, Hb) {
        let Sb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const rb = function(bb) {
          const Lb = [];
          do {
            const Qb = Object.getOwnPropertyNames(bb);
            for (const bb of Qb) - 1 === Lb.indexOf(bb) && Lb.push(bb)
          } while (bb = Object.getPrototypeOf(bb));
          return Lb
        }(bb);
        for (const mb of rb) {
          if ("_" === mb[0] && (!Hb || -1 === Hb.indexOf(mb))) continue;
          if (mb.endsWith("Observable")) continue;
          if (Qb && -1 !== Qb.indexOf(mb)) continue;
          const rb = bb[mb],
            Ab = typeof rb;
          if ("function" !== Ab) try {
            if ("object" === Ab)
              if (rb instanceof Uint8Array) Lb[mb] = Uint8Array.from(rb);
              else if (rb instanceof Array) {
              if (Lb[mb] = [], rb.length > 0)
                if ("object" == typeof rb[0])
                  for (let bb = 0; bb < rb.length; bb++) {
                    const Qb = Vb(rb[bb], Lb, Sb); - 1 === Lb[mb].indexOf(Qb) && Lb[mb].push(Qb)
                  } else Lb[mb] = rb.slice(0)
            } else Lb[mb] = Vb(rb, Lb, Sb);
            else Lb[mb] = rb
          } catch (fb) {
            Yb.d.Warn(fb.message)
          }
        }
      }
    }
  },
  42366: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb
    });
    class Yb {
      static _CheckLimit(bb, Lb) {
        let Qb = Yb._LogLimitOutputs[bb];
        return Qb ? Qb.current++ : (Qb = {
          limit: Lb,
          current: 1
        }, Yb._LogLimitOutputs[bb] = Qb), Qb.current <= Qb.limit
      }
      static _GenerateLimitMessage(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Qb = Yb._LogLimitOutputs[bb];
        if (!Qb || !Yb.MessageLimitReached) return;
        const Vb = this._Levels[Lb];
        Qb.current === Qb.limit && Yb[Vb.name](Yb.MessageLimitReached.replace(/%LIMIT%/g, "" + Qb.limit).replace(/%TYPE%/g, Vb.name ?? ""))
      }
      static _AddLogEntry(bb) {
        Yb._LogCache = bb + Yb._LogCache, Yb.OnNewCacheEntry && Yb.OnNewCacheEntry(bb)
      }
      static _FormatMessage(bb) {
        const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
          Qb = new Date;
        return "[" + Lb(Qb.getHours()) + ":" + Lb(Qb.getMinutes()) + ":" + Lb(Qb.getSeconds()) + "]: " + bb
      }
      static _LogDisabled(bb, Lb) {}
      static _LogEnabled() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Lb = arguments.length > 1 ? arguments[1] : void 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        const Vb = Array.isArray(Lb) ? Lb[0] : Lb;
        if (void 0 !== Qb && !Yb._CheckLimit(Vb, Qb)) return;
        const Hb = Yb._FormatMessage(Vb),
          Sb = this._Levels[bb],
          rb = Array.isArray(Lb) ? Lb.slice(1) : [];
        Sb.logFunc && Sb.logFunc("BJS - " + Hb, ...rb);
        const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
        Yb._AddLogEntry(fb), Yb._GenerateLimitMessage(Vb, bb)
      }
      static get LogCache() {
        return Yb._LogCache
      }
      static ClearLogCache() {
        Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb.errorsCount = 0
      }
      static set LogLevels(bb) {
        Yb.Log = Yb._LogDisabled, Yb.Warn = Yb._LogDisabled, Yb.Error = Yb._LogDisabled;
        const Lb = [Yb.MessageLogLevel, Yb.WarningLogLevel, Yb.ErrorLogLevel];
        for (const Qb of Lb)
          if ((bb & Qb) === Qb) {
            const bb = this._Levels[Qb];
            Yb[bb.name] = Yb._LogEnabled.bind(Yb, Qb)
          }
      }
    }
    Yb.NoneLogLevel = 0, Yb.MessageLogLevel = 1, Yb.WarningLogLevel = 2, Yb.ErrorLogLevel = 4, Yb.AllLogLevel = 7, Yb.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Yb._LogCache = "", Yb._LogLimitOutputs = {}, Yb._Levels = [{}, {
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
    }], Yb.errorsCount = 0, Yb.Log = Yb._LogEnabled.bind(Yb, Yb.MessageLogLevel), Yb.Warn = Yb._LogEnabled.bind(Yb, Yb.WarningLogLevel), Yb.Error = Yb._LogEnabled.bind(Yb, Yb.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);