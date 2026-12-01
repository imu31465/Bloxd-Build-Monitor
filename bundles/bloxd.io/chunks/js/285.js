export const id = 285;
export const ids = [285];
export const modules = {
  43690: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      f: () => Dx,
      h: () => Sx
    });
    var rx, Kx = Ox(39472),
      hx = Ox(39428);
    ! function(xx) {
      xx[xx.CW = 0] = "CW", xx[xx.CCW = 1] = "CCW"
    }(rx || (rx = {}));
    class cx {
      static Interpolate(xx, Hx, Ox, rx, Kx) {
        if (0 === xx) return 0;
        const hx = 1 - 3 * rx + 3 * Hx,
          cx = 3 * rx - 6 * Hx,
          Jx = 3 * Hx;
        let tx = xx;
        for (let Sx = 0; Sx < 5; Sx++) {
          const Hx = tx * tx;
          tx -= (hx * (Hx * tx) + cx * Hx + Jx * tx - xx) * (1 / (3 * hx * Hx + 2 * cx * tx + Jx)), tx = Math.min(1, Math.max(0, tx))
        }
        return 3 * Math.pow(1 - tx, 2) * tx * Ox + 3 * (1 - tx) * Math.pow(tx, 2) * Kx + Math.pow(tx, 3)
      }
    }
    class Jx {
      constructor(xx) {
        this._radians = xx, this._radians < 0 && (this._radians += 2 * Math.PI)
      }
      degrees() {
        return 180 * this._radians / Math.PI
      }
      radians() {
        return this._radians
      }
      static BetweenTwoPoints(xx, Hx) {
        const Ox = Hx.subtract(xx),
          rx = Math.atan2(Ox.y, Ox.x);
        return new Jx(rx)
      }
      static BetweenTwoVectors(xx, Hx) {
        let Ox = xx.lengthSquared() * Hx.lengthSquared();
        if (0 === Ox) return new Jx(Math.PI / 2);
        Ox = Math.sqrt(Ox);
        let rx = xx.dot(Hx) / Ox;
        rx = (0, Kx.Clamp)(rx, -1, 1);
        const hx = Math.acos(rx);
        return new Jx(hx)
      }
      static FromRadians(xx) {
        return new Jx(xx)
      }
      static FromDegrees(xx) {
        return new Jx(xx * Math.PI / 180)
      }
    }
    class tx {
      constructor(xx, Hx, Ox) {
        this.startPoint = xx, this.midPoint = Hx, this.endPoint = Ox;
        const rx = Math.pow(Hx.x, 2) + Math.pow(Hx.y, 2),
          Kx = (Math.pow(xx.x, 2) + Math.pow(xx.y, 2) - rx) / 2,
          cx = (rx - Math.pow(Ox.x, 2) - Math.pow(Ox.y, 2)) / 2,
          tx = (xx.x - Hx.x) * (Hx.y - Ox.y) - (Hx.x - Ox.x) * (xx.y - Hx.y);
        this.centerPoint = new hx.m((Kx * (Hx.y - Ox.y) - cx * (xx.y - Hx.y)) / tx, ((xx.x - Hx.x) * cx - (Hx.x - Ox.x) * Kx) / tx), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Jx.BetweenTwoPoints(this.centerPoint, this.startPoint);
        const Sx = this.startAngle.degrees();
        let Dx = Jx.BetweenTwoPoints(this.centerPoint, this.midPoint).degrees(),
          ox = Jx.BetweenTwoPoints(this.centerPoint, this.endPoint).degrees();
        Dx - Sx > 180 && (Dx -= 360), Dx - Sx < -180 && (Dx += 360), ox - Dx > 180 && (ox -= 360), ox - Dx < -180 && (ox += 360), this.orientation = Dx - Sx < 0 ? 0 : 1, this.angle = Jx.FromDegrees(0 === this.orientation ? Sx - ox : ox - Sx)
      }
    }
    class Sx {
      constructor(xx, Hx) {
        this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new hx.m(xx, Hx))
      }
      addLineTo(xx, Hx) {
        if (this.closed) return this;
        const Ox = new hx.m(xx, Hx),
          rx = this._points[this._points.length - 1];
        return this._points.push(Ox), this._length += Ox.subtract(rx).length(), this
      }
      addArcTo(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const cx = this._points[this._points.length - 1],
          Jx = new hx.m(xx, Hx),
          Sx = new hx.m(Ox, rx),
          Dx = new tx(cx, Jx, Sx);
        let ox = Dx.angle.radians() / Kx;
        0 === Dx.orientation && (ox *= -1);
        let ix = Dx.startAngle.radians() + ox;
        for (let hx = 0; hx < Kx; hx++) {
          const xx = Math.cos(ix) * Dx.radius + Dx.centerPoint.x,
            Hx = Math.sin(ix) * Dx.radius + Dx.centerPoint.y;
          this.addLineTo(xx, Hx), ix += ox
        }
        return this
      }
      addQuadraticCurveTo(xx, Hx, Ox, rx) {
        let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
        if (this.closed) return this;
        const hx = (xx, Hx, Ox, rx) => (1 - xx) * (1 - xx) * Hx + 2 * xx * (1 - xx) * Ox + xx * xx * rx,
          cx = this._points[this._points.length - 1];
        for (let Jx = 0; Jx <= Kx; Jx++) {
          const tx = Jx / Kx,
            Sx = hx(tx, cx.x, xx, Ox),
            Dx = hx(tx, cx.y, Hx, rx);
          this.addLineTo(Sx, Dx)
        }
        return this
      }
      addBezierCurveTo(xx, Hx, Ox, rx, Kx, hx) {
        let cx = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
        if (this.closed) return this;
        const Jx = (xx, Hx, Ox, rx, Kx) => (1 - xx) * (1 - xx) * (1 - xx) * Hx + 3 * xx * (1 - xx) * (1 - xx) * Ox + 3 * xx * xx * (1 - xx) * rx + xx * xx * xx * Kx,
          tx = this._points[this._points.length - 1];
        for (let Sx = 0; Sx <= cx; Sx++) {
          const Dx = Sx / cx,
            ox = Jx(Dx, tx.x, xx, Ox, Kx),
            ix = Jx(Dx, tx.y, Hx, rx, hx);
          this.addLineTo(ox, ix)
        }
        return this
      }
      isPointInside(xx) {
        let Hx = !1;
        const Ox = this._points.length;
        for (let rx = Ox - 1, Kx = 0; Kx < Ox; rx = Kx++) {
          let Ox = this._points[rx],
            hx = this._points[Kx],
            cx = hx.x - Ox.x,
            Jx = hx.y - Ox.y;
          if (Math.abs(Jx) > Number.EPSILON) {
            if (Jx < 0 && (Ox = this._points[Kx], cx = -cx, hx = this._points[rx], Jx = -Jx), xx.y < Ox.y || xx.y > hx.y) continue;
            if (xx.y === Ox.y && xx.x === Ox.x) return !0;
            {
              const rx = Jx * (xx.x - Ox.x) - cx * (xx.y - Ox.y);
              if (0 === rx) return !0;
              if (rx < 0) continue;
              Hx = !Hx
            }
          } else {
            if (xx.y !== Ox.y) continue;
            if (hx.x <= xx.x && xx.x <= Ox.x || Ox.x <= xx.x && xx.x <= hx.x) return !0
          }
        }
        return Hx
      }
      close() {
        return this.closed = !0, this
      }
      length() {
        let xx = this._length;
        if (this.closed) {
          const Hx = this._points[this._points.length - 1];
          xx += this._points[0].subtract(Hx).length()
        }
        return xx
      }
      area() {
        const xx = this._points.length;
        let Hx = 0;
        for (let Ox = xx - 1, rx = 0; rx < xx; Ox = rx++) Hx += this._points[Ox].x * this._points[rx].y - this._points[rx].x * this._points[Ox].y;
        return .5 * Hx
      }
      getPoints() {
        return this._points
      }
      getPointAtLengthPosition(xx) {
        if (xx < 0 || xx > 1) return hx.m.Zero();
        const Hx = xx * this.length();
        let Ox = 0;
        for (let rx = 0; rx < this._points.length; rx++) {
          const xx = (rx + 1) % this._points.length,
            Kx = this._points[rx],
            cx = this._points[xx].subtract(Kx),
            Jx = cx.length() + Ox;
          if (Hx >= Ox && Hx <= Jx) {
            const xx = cx.normalize(),
              rx = Hx - Ox;
            return new hx.m(Kx.x + xx.x * rx, Kx.y + xx.y * rx)
          }
          Ox = Jx
        }
        return hx.m.Zero()
      }
      static StartingAt(xx, Hx) {
        return new Sx(xx, Hx)
      }
    }
    class Dx {
      static CreateQuadraticBezier(xx, Hx, Ox, rx) {
        rx = rx > 2 ? rx : 3;
        const Kx = [],
          cx = (xx, Hx, Ox, rx) => (1 - xx) * (1 - xx) * Hx + 2 * xx * (1 - xx) * Ox + xx * xx * rx;
        for (let Jx = 0; Jx <= rx; Jx++) Kx.push(new hx.n(cx(Jx / rx, xx.x, Hx.x, Ox.x), cx(Jx / rx, xx.y, Hx.y, Ox.y), cx(Jx / rx, xx.z, Hx.z, Ox.z)));
        return new Dx(Kx)
      }
      static CreateCubicBezier(xx, Hx, Ox, rx, Kx) {
        Kx = Kx > 3 ? Kx : 4;
        const cx = [],
          Jx = (xx, Hx, Ox, rx, Kx) => (1 - xx) * (1 - xx) * (1 - xx) * Hx + 3 * xx * (1 - xx) * (1 - xx) * Ox + 3 * xx * xx * (1 - xx) * rx + xx * xx * xx * Kx;
        for (let tx = 0; tx <= Kx; tx++) cx.push(new hx.n(Jx(tx / Kx, xx.x, Hx.x, Ox.x, rx.x), Jx(tx / Kx, xx.y, Hx.y, Ox.y, rx.y), Jx(tx / Kx, xx.z, Hx.z, Ox.z, rx.z)));
        return new Dx(cx)
      }
      static CreateHermiteSpline(xx, Hx, Ox, rx, Kx) {
        const cx = [],
          Jx = 1 / Kx;
        for (let tx = 0; tx <= Kx; tx++) cx.push(hx.n.Hermite(xx, Hx, Ox, rx, tx * Jx));
        return new Dx(cx)
      }
      static CreateCatmullRomSpline(xx, Hx, Ox) {
        const rx = [],
          Kx = 1 / Hx;
        let cx = 0;
        if (Ox) {
          const Ox = xx.length;
          for (let Jx = 0; Jx < Ox; Jx++) {
            cx = 0;
            for (let tx = 0; tx < Hx; tx++) rx.push(hx.n.CatmullRom(xx[Jx % Ox], xx[(Jx + 1) % Ox], xx[(Jx + 2) % Ox], xx[(Jx + 3) % Ox], cx)), cx += Kx
          }
          rx.push(rx[0])
        } else {
          const Ox = [];
          Ox.push(xx[0].clone()), Ox.push(...xx), Ox.push(xx[xx.length - 1].clone());
          let Jx = 0;
          for (; Jx < Ox.length - 3; Jx++) {
            cx = 0;
            for (let xx = 0; xx < Hx; xx++) rx.push(hx.n.CatmullRom(Ox[Jx], Ox[Jx + 1], Ox[Jx + 2], Ox[Jx + 3], cx)), cx += Kx
          }
          Jx--, rx.push(hx.n.CatmullRom(Ox[Jx], Ox[Jx + 1], Ox[Jx + 2], Ox[Jx + 3], cx))
        }
        return new Dx(rx)
      }
      static ArcThru3Points(xx, Hx, Ox) {
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 32,
          Kx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          cx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        const Jx = [],
          tx = Hx.subtract(xx),
          Sx = Ox.subtract(Hx),
          ox = xx.subtract(Ox),
          ix = hx.n.Cross(tx, Sx),
          Xx = ix.length();
        if (Xx < Math.pow(10, -8)) return new Dx(Jx);
        const Ix = tx.lengthSquared(),
          jx = Sx.lengthSquared(),
          Nx = ox.lengthSquared(),
          Ax = ix.lengthSquared(),
          fx = .5 * tx.length() * Sx.length() * ox.length() / Xx,
          Tx = -.5 * jx * hx.n.Dot(tx, ox) / Ax,
          ax = -.5 * Nx * hx.n.Dot(tx, Sx) / Ax,
          Px = -.5 * Ix * hx.n.Dot(Sx, ox) / Ax,
          zx = xx.scale(Tx).add(Hx.scale(ax)).add(Ox.scale(Px)),
          Wx = xx.subtract(zx).normalize(),
          Yx = hx.n.Cross(ix, Wx).normalize();
        if (cx) {
          const Hx = 2 * Math.PI / rx;
          for (let xx = 0; xx <= 2 * Math.PI; xx += Hx) Jx.push(zx.add(Wx.scale(fx * Math.cos(xx)).add(Yx.scale(fx * Math.sin(xx)))));
          Jx.push(xx)
        } else {
          const Hx = 1 / rx;
          let hx, cx = 0;
          do {
            hx = zx.add(Wx.scale(fx * Math.cos(cx)).add(Yx.scale(fx * Math.sin(cx)))), Jx.push(hx), cx += Hx
          } while (!hx.equalsWithEpsilon(Ox, fx * Hx * 1.1));
          Jx.push(Ox), Kx && Jx.push(xx)
        }
        return new Dx(Jx)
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
        const Hx = this._points[this._points.length - 1],
          Ox = this._points.slice(),
          rx = xx.getPoints();
        for (let Kx = 1; Kx < rx.length; Kx++) Ox.push(rx[Kx].subtract(rx[0]).add(Hx));
        return new Dx(Ox)
      }
      _computeLength(xx) {
        let Hx = 0;
        for (let Ox = 1; Ox < xx.length; Ox++) Hx += xx[Ox].subtract(xx[Ox - 1]).length();
        return Hx
      }
    }
  },
  41062: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(41066);
    const Kx = (xx, Hx, Ox) => xx ? xx.getClassName && "Mesh" === xx.getClassName() ? null : !xx.getClassName || "SubMesh" !== xx.getClassName() && "PhysicsBody" !== xx.getClassName() ? xx.clone ? xx.clone() : Array.isArray(xx) ? xx.slice() : Ox && "object" === typeof xx ? {
      ...xx
    } : null : xx.clone(Hx) : null;
    class hx {
      static DeepCopy(xx, Hx, Ox, hx) {
        let cx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        const Jx = function(xx) {
          const Hx = [];
          do {
            const Ox = Object.getOwnPropertyNames(xx);
            for (const xx of Ox) - 1 === Hx.indexOf(xx) && Hx.push(xx)
          } while (xx = Object.getPrototypeOf(xx));
          return Hx
        }(xx);
        for (const Sx of Jx) {
          if ("_" === Sx[0] && (!hx || -1 === hx.indexOf(Sx))) continue;
          if (Sx.endsWith("Observable")) continue;
          if (Ox && -1 !== Ox.indexOf(Sx)) continue;
          const Jx = xx[Sx],
            Dx = typeof Jx;
          if ("function" !== Dx) try {
            if ("object" === Dx)
              if (Jx instanceof Uint8Array) Hx[Sx] = Uint8Array.from(Jx);
              else if (Jx instanceof Array) {
              if (Hx[Sx] = [], Jx.length > 0)
                if ("object" == typeof Jx[0])
                  for (let xx = 0; xx < Jx.length; xx++) {
                    const Ox = Kx(Jx[xx], Hx, cx); - 1 === Hx[Sx].indexOf(Ox) && Hx[Sx].push(Ox)
                  } else Hx[Sx] = Jx.slice(0)
            } else Hx[Sx] = Kx(Jx, Hx, cx);
            else Hx[Sx] = Jx
          } catch (tx) {
            rx.d.Warn(tx.message)
          }
        }
      }
    }
  },
  41066: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      static _CheckLimit(xx, Hx) {
        let Ox = rx._LogLimitOutputs[xx];
        return Ox ? Ox.current++ : (Ox = {
          limit: Hx,
          current: 1
        }, rx._LogLimitOutputs[xx] = Ox), Ox.current <= Ox.limit
      }
      static _GenerateLimitMessage(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Ox = rx._LogLimitOutputs[xx];
        if (!Ox || !rx.MessageLimitReached) return;
        const Kx = this._Levels[Hx];
        Ox.current === Ox.limit && rx[Kx.name](rx.MessageLimitReached.replace(/%LIMIT%/g, "" + Ox.limit).replace(/%TYPE%/g, Kx.name ?? ""))
      }
      static _AddLogEntry(xx) {
        rx._LogCache = xx + rx._LogCache, rx.OnNewCacheEntry && rx.OnNewCacheEntry(xx)
      }
      static _FormatMessage(xx) {
        const Hx = xx => xx < 10 ? "0" + xx : "" + xx,
          Ox = new Date;
        return "[" + Hx(Ox.getHours()) + ":" + Hx(Ox.getMinutes()) + ":" + Hx(Ox.getSeconds()) + "]: " + xx
      }
      static _LogDisabled(xx, Hx) {}
      static _LogEnabled() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
          Hx = arguments.length > 1 ? arguments[1] : void 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        const Kx = Array.isArray(Hx) ? Hx[0] : Hx;
        if (void 0 !== Ox && !rx._CheckLimit(Kx, Ox)) return;
        const hx = rx._FormatMessage(Kx),
          cx = this._Levels[xx],
          Jx = Array.isArray(Hx) ? Hx.slice(1) : [];
        cx.logFunc && cx.logFunc("BJS - " + hx, ...Jx);
        const tx = `<div style='color:${cx.color}'>${hx}</div><br>`;
        rx._AddLogEntry(tx), rx._GenerateLimitMessage(Kx, xx)
      }
      static get LogCache() {
        return rx._LogCache
      }
      static ClearLogCache() {
        rx._LogCache = "", rx._LogLimitOutputs = {}, rx.errorsCount = 0
      }
      static set LogLevels(xx) {
        rx.Log = rx._LogDisabled, rx.Warn = rx._LogDisabled, rx.Error = rx._LogDisabled;
        const Hx = [rx.MessageLogLevel, rx.WarningLogLevel, rx.ErrorLogLevel];
        for (const Ox of Hx)
          if ((xx & Ox) === Ox) {
            const xx = this._Levels[Ox];
            rx[xx.name] = rx._LogEnabled.bind(rx, Ox)
          }
      }
    }
    rx.NoneLogLevel = 0, rx.MessageLogLevel = 1, rx.WarningLogLevel = 2, rx.ErrorLogLevel = 4, rx.AllLogLevel = 7, rx.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", rx._LogCache = "", rx._LogLimitOutputs = {}, rx._Levels = [{}, {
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
    }], rx.errorsCount = 0, rx.Log = rx._LogEnabled.bind(rx, rx.MessageLogLevel), rx.Warn = rx._LogEnabled.bind(rx, rx.WarningLogLevel), rx.Error = rx._LogEnabled.bind(rx, rx.ErrorLogLevel)
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);