export const id = 311;
export const ids = [311];
export const modules = {
  45170: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      g: () => kx,
      h: () => zx
    });
    var Zx, Px = gx(40700),
      Ux = gx(40666);
    ! function(xx) {
      xx[xx.CW = 0] = "CW", xx[xx.CCW = 1] = "CCW"
    }(Zx || (Zx = {}));
    class bx {
      static Interpolate(xx, px, gx, Zx, Px) {
        if (0 === xx) return 0;
        const Ux = 1 - 3 * Zx + 3 * px,
          bx = 3 * Zx - 6 * px,
          Fx = 3 * px;
        let fx = xx;
        for (let zx = 0; zx < 5; zx++) {
          const px = fx * fx;
          fx -= (Ux * (px * fx) + bx * px + Fx * fx - xx) * (1 / (3 * Ux * px + 2 * bx * fx + Fx)), fx = Math.min(1, Math.max(0, fx))
        }
        return 3 * Math.pow(1 - fx, 2) * fx * gx + 3 * (1 - fx) * Math.pow(fx, 2) * Px + Math.pow(fx, 3)
      }
    }
    class Fx {
      constructor(xx) {
        this._radians = xx, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(xx, px) {
        const gx = px.subtract(xx),
          Zx = Math.atan2(gx.y, gx.x);
        return new Fx(Zx)
      }
      static BetweenTwoVectors(xx, px) {
        let gx = xx.lengthSquared() * px.lengthSquared();
        if (0 === gx) return new Fx(Math.PI / 2);
        gx = Math.sqrt(gx);
        let Zx = xx.dot(px) / gx;
        Zx = (0, Px.Clamp)(Zx, -1, 1);
        const Ux = Math.acos(Zx);
        return new Fx(Ux)
      }
      static FromRadians(xx) {
        return new Fx(xx)
      }
      static FromDegrees(xx) {
        return new Fx(xx * Math.PI / 180)
      }
    }
    class fx {
      constructor(xx, px, gx) {
        this.startPoint = xx, this.midPoint = px, this.endPoint = gx;
        const Zx = Math.pow(px.x, 2) + Math.pow(px.y, 2),
          Px = (Math.pow(xx.x, 2) + Math.pow(xx.y, 2) - Zx) / 2,
          bx = (Zx - Math.pow(gx.x, 2) - Math.pow(gx.y, 2)) / 2,
          fx = (xx.x - px.x) * (px.y - gx.y) - (px.x - gx.x) * (xx.y - px.y);
        this.centerPoint = new Ux.m((Px * (px.y - gx.y) - bx * (xx.y - px.y)) / fx, ((xx.x - px.x) * bx - (px.x - gx.x) * Px) / fx), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Fx.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const zx = this.startAngle.degrees();
        let kx = Fx.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          sx = Fx.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        kx - zx > 180 && (kx -= 360), kx - zx < -180 && (kx += 360), sx - kx > 180 && (sx -= 360), sx - kx < -180 && (sx += 360), this.orientation = kx - zx < 0 ? 0 : 1, this.angle = Fx.FromDegrees(0 === this.orientation ? zx - sx : sx - zx)
      }
    }
    class zx {
      constructor(xx, px) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Ux.m(xx, px))
      }
      addLineTo(xx, px) {
        if (this.closed) return this;
        const gx = new Ux.m(xx, px),
          Zx = this._points[this._points.length - 1];
        return this._points.push(gx), this._length += gx.subtract(Zx).length(), this
      }
      addArcTo(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const bx = this._points[this._points.length - 1],
          Fx = new Ux.m(xx, px),
          zx = new Ux.m(gx, Zx),
          kx = new fx(bx, Fx, zx);
        let sx = kx.angle.radians() / Px;
        0 === kx.orientation && (sx *= -1);
        let ax = kx.startAngle.radians() + sx;
        for (let Ux = 0; Ux < Px; Ux++) {
          const xx = Math.cos(ax) * kx.radius + kx.centerPoint.x,
            px = Math.sin(ax) * kx.radius + kx.centerPoint.y;
          this.addLineTo(xx, px), ax += sx
        }
        return this
      }
      addQuadraticCurveTo(xx, px, gx, Zx) {
        let Px = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const Ux = (xx, px, gx, Zx) => (1 - xx) * (1 - xx) * px + 2 * xx * (1 - xx) * gx + xx * xx * Zx,
          bx = this._points[this._points.length - 1];
        for (let Fx = 0; Fx <= Px; Fx++) {
          const fx = Fx / Px,
            zx = Ux(fx, bx.x, xx, gx),
            kx = Ux(fx, bx.y, px, Zx);
          this.addLineTo(zx, kx)
        }
        return this
      }
      addBezierCurveTo(xx, px, gx, Zx, Px, Ux) {
        let bx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const Fx = (xx, px, gx, Zx, Px) => (1 - xx) * (1 - xx) * (1 - xx) * px + 3 * xx * (1 - xx) * (1 - xx) * gx + 3 * xx * xx * (1 - xx) * Zx + xx * xx * xx * Px,
          fx = this._points[this._points.length - 1];
        for (let zx = 0; zx <= bx; zx++) {
          const kx = zx / bx,
            sx = Fx(kx, fx.x, xx, gx, Px),
            ax = Fx(kx, fx.y, px, Zx, Ux);
          this.addLineTo(sx, ax)
        }
        return this
      }
      isPointInside(xx) {
        let px = !1;
        const gx = this._points.length;
        for (let Zx = gx - 1, Px = 0; Px < gx; Zx = Px++) {
          let gx = this._points[Zx],
            Ux = this._points[Px],
            bx = Ux.x - gx.x,
            Fx = Ux.y - gx.y;
          if (Math.abs(Fx) > Number.EPSILON) {
            if (Fx < 0 && (gx = this._points[Px], bx = -bx, Ux = this._points[Zx], Fx = -Fx), xx.y < gx.y || xx.y > Ux.y) continue;
            if (xx.y === gx.y && xx.x === gx.x) return !0;
            {
              const Zx = Fx * (xx.x - gx.x) - bx * (xx.y - gx.y);
              if (0 === Zx) return !0;
              if (Zx < 0) continue;
              px = !px
            }
          } else {
            if (xx.y !== gx.y) continue;
            if (Ux.x <= xx.x && xx.x <= gx.x || gx.x <= xx.x && xx.x <= Ux.x) return !0
          }
        }
        return px
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let xx = this._length;
        if (this.closed) {
          const px = this._points[this._points.length - 1];
          xx += this._points[0].subtract(px).length()
        }
        return xx
      }
      area() {
        const xx = this._points.length;
        let px = 0;
        for (let gx = xx - 1, Zx = 0; Zx < xx; gx = Zx++) px += this._points[gx].x * this._points[Zx].y - this._points[Zx].x * this._points[gx].y;
        return .5 * px
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(xx) {
        if (xx < 0 || xx > 1) return Ux.m.Zero();
        const px = xx * this.length();
        let gx = 0;
        for (let Zx = 0; Zx < this._points.length; Zx++) {
          const xx = (Zx + 1) % this._points.length,
            Px = this._points[Zx],
            bx = this._points[xx].subtract(Px),
            Fx = bx.length() + gx;
          if (px >= gx && px <= Fx) {
            const xx = bx.normalize(),
              Zx = px - gx;
            return new Ux.m(Px.x + xx.x * Zx, Px.y + xx.y * Zx)
          }
          gx = Fx
        }
        return Ux.m.Zero()
      }
      static StartingAt(xx, px) {
        return new zx(xx, px)
      }
    }
    class kx {
      static CreateQuadraticBezier(xx, px, gx, Zx) {
        Zx = Zx > 2 ? Zx : 3;
        const Px = [],
          bx = (xx, px, gx, Zx) => (1 - xx) * (1 - xx) * px + 2 * xx * (1 - xx) * gx + xx * xx * Zx;
        for (let Fx = 0; Fx <= Zx; Fx++) Px.push(new Ux.o(bx(Fx / Zx, xx.x, px.x, gx.x), bx(Fx / Zx, xx.y, px.y, gx.y), bx(Fx / Zx, xx.z, px.z, gx.z)));
        return new kx(Px)
      }
      static CreateCubicBezier(xx, px, gx, Zx, Px) {
        Px = Px > 3 ? Px : 4;
        const bx = [],
          Fx = (xx, px, gx, Zx, Px) => (1 - xx) * (1 - xx) * (1 - xx) * px + 3 * xx * (1 - xx) * (1 - xx) * gx + 3 * xx * xx * (1 - xx) * Zx + xx * xx * xx * Px;
        for (let fx = 0; fx <= Px; fx++) bx.push(new Ux.o(Fx(fx / Px, xx.x, px.x, gx.x, Zx.x), Fx(fx / Px, xx.y, px.y, gx.y, Zx.y), Fx(fx / Px, xx.z, px.z, gx.z, Zx.z)));
        return new kx(bx)
      }
      static CreateHermiteSpline(xx, px, gx, Zx, Px) {
        const bx = [],
          Fx = 1 / Px;
        for (let fx = 0; fx <= Px; fx++) bx.push(Ux.o.Hermite(xx, px, gx, Zx, fx * Fx));
        return new kx(bx)
      }
      static CreateCatmullRomSpline(xx, px, gx) {
        const Zx = [],
          Px = 1 / px;
        let bx = 0;
        if (gx) {
          const gx = xx.length;
          for (let Fx = 0; Fx < gx; Fx++) {
            bx = 0;
            for (let fx = 0; fx < px; fx++) Zx.push(Ux.o.CatmullRom(xx[Fx % gx], xx[(Fx + 1) % gx], xx[(Fx + 2) % gx], xx[(Fx + 3) % gx], bx)), bx += Px
          }
          Zx.push(Zx[0])
        } else {
          const gx = [];
          gx.push(xx[0].clone()), gx.push(...xx), gx.push(xx[xx.length - 1].clone());
          let Fx = 0;
          for (; Fx < gx.length - 3; Fx++) {
            bx = 0;
            for (let xx = 0; xx < px; xx++) Zx.push(Ux.o.CatmullRom(gx[Fx], gx[Fx + 1], gx[Fx + 2], gx[Fx + 3], bx)), bx += Px
          }
          Fx--, Zx.push(Ux.o.CatmullRom(gx[Fx], gx[Fx + 1], gx[Fx + 2], gx[Fx + 3], bx))
        }
        return new kx(Zx)
      }
      static ArcThru3Points(xx, px, gx) {
        let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          Px = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          bx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Fx = [],
          fx = px.subtract(xx),
          zx = gx.subtract(px),
          sx = xx.subtract(gx),
          ax = Ux.o.Cross(fx, zx),
          wx = ax.length();
        if (wx < Math.pow(10, -8)) return new kx(Fx);
        const Nx = fx.lengthSquared(),
          lx = zx.lengthSquared(),
          Ix = sx.lengthSquared(),
          cx = ax.lengthSquared(),
          vx = .5 * fx.length() * zx.length() * sx.length() / wx,
          dx = -.5 * lx * Ux.o.Dot(fx, sx) / cx,
          Yx = -.5 * Ix * Ux.o.Dot(fx, zx) / cx,
          qx = -.5 * Nx * Ux.o.Dot(zx, sx) / cx,
          hx = xx.scale(dx).add(px.scale(Yx)).add(gx.scale(qx)),
          nx = xx.subtract(hx).normalize(),
          ox = Ux.o.Cross(ax, nx).normalize();
        if (bx) {
          const px = 2 * Math.PI / Zx;
          for (let xx = 0; xx <= 2 * Math.PI; xx += px) Fx.push(hx.add(nx.scale(vx * Math.cos(xx)).add(ox.scale(vx * Math.sin(xx)))));
          Fx.push(xx)
        } else {
          const px = 1 / Zx;
          let Ux, bx = 0;
          do {
            Ux = hx.add(nx.scale(vx * Math.cos(bx)).add(ox.scale(vx * Math.sin(bx)))), Fx.push(Ux), bx += px
          } while (!Ux.equalsWithEpsilon(gx, vx * px * 1.1));
          Fx.push(gx), Px && Fx.push(xx)
        }
        return new kx(Fx)
      }
      constructor(xx) {
        this._length = 0, this._points = xx, this._length = this._computeLength(xx)
      }
      getPoints() {
        return this._points
      }
      length() {
        return this._length
      }
      continue (xx) {
        const px = this._points[this._points.length - 1],
          gx = this._points.slice(),
          Zx = xx.getPoints();
        for (let Px = 1; Px < Zx.length; Px++) gx.push(Zx[Px].subtract(Zx[0]).add(px));
        return new kx(gx)
      }
      _computeLength(xx) {
        let px = 0;
        for (let gx = 1; gx < xx.length; gx++) px += xx[gx].subtract(xx[gx - 1]).length();
        return px
      }
    }
  },
  42396: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    var Zx = gx(42401);
    const Px = (xx, px, gx) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : gx && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(px) : null;
    class Ux {
      static DeepCopy(xx, px, gx, Ux) {
        let bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Fx = function(xx) {
          const px = [];
          do {
            const gx = Object.getOwnPropertyNames(xx);
            for (const xx of gx) - 1 === px.indexOf(xx) && px.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return px
        }(xx);
        for (const zx of Fx) {
          if ("_" === zx[0] && (!Ux || -1 === Ux.indexOf(zx))) continue;
          if (zx.endsWith("Observable")) continue;
          if (gx && -1 !== gx.indexOf(zx)) continue;
          const Fx = xx[zx],
            kx = typeof Fx;
          if ("function" !== kx) try {
            if ("object" === kx)
              if (Fx instanceof Uint8Array) px[zx] = Uint8Array.from(Fx);
              else if (Fx instanceof Array) {
              if (px[zx] = [], Fx.length > 0)
                if ("object" == typeof Fx[0])
                  for (let xx = 0; xx < Fx.length; xx++) {
                    const gx = Px(Fx[xx], px, bx); - 1 === px[zx].indexOf(gx) && px[zx].push(gx)
                  } else px[zx] = Fx.slice(0)
            } else px[zx] = Px(Fx, px, bx);
            else px[zx] = Fx
          } catch (fx) {
            Zx.c.Warn(fx.message)
          }
        }
      }
    }
  },
  42401: (xx, px, gx) => {
    gx.d(px, {
      c: () => Zx
    });
    class Zx {
      static _CheckLimit(xx, px) {
        let gx = Zx._LogLimitOutputs[xx];
        return gx ? gx.current++ : (gx = {
          limit: px,
          current: 1
        }, Zx._LogLimitOutputs[xx] = gx), gx.current <= gx.limit
      }
      static _GenerateLimitMessage(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const gx = Zx._LogLimitOutputs[xx];
        if (!gx || !Zx.MessageLimitReached) return;
        const Px = this._Levels[px];
        gx.current === gx.limit && Zx[Px.name](Zx.MessageLimitReached.replace(/%LIMIT%/g, "" + gx.limit).replace(/%TYPE%/g, Px.name ?? ""))
      }
      static _AddLogEntry(xx) {
        Zx._LogCache = xx + Zx._LogCache, Zx.OnNewCacheEntry && Zx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const px = xx => xx < 10 ? "0" + xx : "" + xx,
          gx = new Date;
        return "[" + px(gx.getHours()) + ":" + px(gx.getMinutes()) + ":" + px(gx.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, px) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          px = arguments.length > 1 ? arguments[1] : void 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        const Px = Array.isArray(px) ? px[0] : px;
        if (void 0 !== gx && !Zx._CheckLimit(Px, gx)) return;
        const Ux = Zx._FormatMessage(Px),
          bx = this._Levels[xx],
          Fx = Array.isArray(px) ? px.slice(1) : [];
        bx.logFunc && bx.logFunc("BJS - " + Ux, ...Fx);
        const fx = `<div style='color:${bx.color}'>${Ux}</div><br>`;
        Zx._AddLogEntry(fx), Zx._GenerateLimitMessage(Px, xx)
      }
      static get LogCache() {
        return Zx._LogCache
      }
      static ClearLogCache() {
        Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx.errorsCount = 0
      }
      static set LogLevels(xx) {
        Zx.Log = Zx._LogDisabled, Zx.Warn = Zx._LogDisabled, Zx.Error = Zx._LogDisabled;
        const px = [Zx.MessageLogLevel, Zx.WarningLogLevel, Zx.ErrorLogLevel];
        for (const gx of px)
          if ((xx & gx) === gx) {
            const xx = this._Levels[gx];
            Zx[xx.name] = Zx._LogEnabled.bind(Zx, gx)
          }
      }
    }
    Zx.NoneLogLevel = 0, Zx.MessageLogLevel = 1, Zx.WarningLogLevel = 2, Zx.ErrorLogLevel = 4, Zx.AllLogLevel = 7, Zx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Zx._LogCache = "", Zx._LogLimitOutputs = {}, Zx._Levels = [{}, {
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
    }], Zx.errorsCount = 0, Zx.Log = Zx._LogEnabled.bind(Zx, Zx.MessageLogLevel), Zx.Warn = Zx._LogEnabled.bind(Zx, Zx.WarningLogLevel), Zx.Error = Zx._LogEnabled.bind(Zx, Zx.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);