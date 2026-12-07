export const id = 297;
export const ids = [297];
export const modules = {
  40687: (xx, px, gx) => {
    gx.d(px, {
      b: () => Px
    });
    var Zx = gx(40693);
    class Px {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Px.Instances = [], Px.OnEnginesDisposedObservable = new Zx.d, Px._LastCreatedScene = null, Px.UseFallbackTexture = !0, Px.FallbackTexture = ""
  },
  40681: (xx, px, gx) => {
    gx.d(px, {
      e: () => Zx
    });
    class Zx {
      static SetMatrixPrecision(xx) {
        if (Zx.MatrixTrackPrecisionChange = !1, xx && !Zx.MatrixUse64Bits && Zx.MatrixTrackedMatrices)
          for (let px = 0; px < Zx.MatrixTrackedMatrices.length; ++px) {
            const xx = Zx.MatrixTrackedMatrices[px],
              gx = xx._m;
            xx._m = new Array(16);
            for (let px = 0; px < 16; ++px) xx._m[px] = gx[px]
          }
        Zx.MatrixUse64Bits = xx, Zx.MatrixCurrentType = Zx.MatrixUse64Bits ? Array : Float32Array, Zx.MatrixTrackedMatrices = null
      }
    }
    Zx.MatrixUse64Bits = !1, Zx.MatrixTrackPrecisionChange = !0, Zx.MatrixCurrentType = Float32Array, Zx.MatrixTrackedMatrices = []
  },
  40703: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx,
      h: () => zx,
      k: () => fx,
      l: () => Zx,
      n: () => Ux,
      q: () => bx
    });
    class Zx {}

    function Px(xx) {
      xx.updateFlag = Zx._UpdateFlagSeed++
    }

    function Ux(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Px = xx.dbx(),
        Ux = px.dbx(),
        bx = Px[0],
        Fx = Px[1],
        fx = Px[2],
        zx = Px[3],
        kx = Px[4],
        sx = Px[5],
        ax = Px[6],
        wx = Px[7],
        Nx = Px[8],
        lx = Px[9],
        Ix = Px[10],
        cx = Px[11],
        vx = Px[12],
        dx = Px[13],
        Yx = Px[14],
        qx = Px[15],
        hx = Ux[0],
        nx = Ux[1],
        ox = Ux[2],
        Lx = Ux[3],
        Tx = Ux[4],
        Cx = Ux[5],
        Hx = Ux[6],
        Bx = Ux[7],
        ex = Ux[8],
        Xx = Ux[9],
        yx = Ux[10],
        Dx = Ux[11],
        Jx = Ux[12],
        Qx = Ux[13],
        Kx = Ux[14],
        Wx = Ux[15];
      gx[Zx] = bx * hx + Fx * Tx + fx * ex + zx * Jx, gx[Zx + 1] = bx * nx + Fx * Cx + fx * Xx + zx * Qx, gx[Zx + 2] = bx * ox + Fx * Hx + fx * yx + zx * Kx, gx[Zx + 3] = bx * Lx + Fx * Bx + fx * Dx + zx * Wx, gx[Zx + 4] = kx * hx + sx * Tx + ax * ex + wx * Jx, gx[Zx + 5] = kx * nx + sx * Cx + ax * Xx + wx * Qx, gx[Zx + 6] = kx * ox + sx * Hx + ax * yx + wx * Kx, gx[Zx + 7] = kx * Lx + sx * Bx + ax * Dx + wx * Wx, gx[Zx + 8] = Nx * hx + lx * Tx + Ix * ex + cx * Jx, gx[Zx + 9] = Nx * nx + lx * Cx + Ix * Xx + cx * Qx, gx[Zx + 10] = Nx * ox + lx * Hx + Ix * yx + cx * Kx, gx[Zx + 11] = Nx * Lx + lx * Bx + Ix * Dx + cx * Wx, gx[Zx + 12] = vx * hx + dx * Tx + Yx * ex + qx * Jx, gx[Zx + 13] = vx * nx + dx * Cx + Yx * Xx + qx * Qx, gx[Zx + 14] = vx * ox + dx * Hx + Yx * yx + qx * Kx, gx[Zx + 15] = vx * Lx + dx * Bx + Yx * Dx + qx * Wx
    }

    function bx(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      Ux(xx, px, gx.dbx(), Zx), Px(gx)
    }

    function Fx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const Zx = xx.dbx();
      px[gx] = Zx[0], px[gx + 1] = Zx[1], px[gx + 2] = Zx[2], px[gx + 3] = Zx[3], px[gx + 4] = Zx[4], px[gx + 5] = Zx[5], px[gx + 6] = Zx[6], px[gx + 7] = Zx[7], px[gx + 8] = Zx[8], px[gx + 9] = Zx[9], px[gx + 10] = Zx[10], px[gx + 11] = Zx[11], px[gx + 12] = Zx[12], px[gx + 13] = Zx[13], px[gx + 14] = Zx[14], px[gx + 15] = Zx[15]
    }

    function fx(xx, px) {
      const gx = zx(xx, px.dbx());
      return gx && Px(px), gx
    }

    function zx(xx, px) {
      const gx = xx.dbx(),
        Zx = gx[0],
        Px = gx[1],
        Ux = gx[2],
        bx = gx[3],
        Fx = gx[4],
        fx = gx[5],
        zx = gx[6],
        kx = gx[7],
        sx = gx[8],
        ax = gx[9],
        wx = gx[10],
        Nx = gx[11],
        lx = gx[12],
        Ix = gx[13],
        cx = gx[14],
        vx = gx[15],
        dx = wx * vx - cx * Nx,
        Yx = ax * vx - Ix * Nx,
        qx = ax * cx - Ix * wx,
        hx = sx * vx - lx * Nx,
        nx = sx * cx - wx * lx,
        ox = sx * Ix - lx * ax,
        Lx = +(fx * dx - zx * Yx + kx * qx),
        Tx = -(Fx * dx - zx * hx + kx * nx),
        Cx = +(Fx * Yx - fx * hx + kx * ox),
        Hx = -(Fx * qx - fx * nx + zx * ox),
        Bx = Zx * Lx + Px * Tx + Ux * Cx + bx * Hx;
      if (0 === Bx) return !1;
      const ex = 1 / Bx,
        Xx = zx * vx - cx * kx,
        yx = fx * vx - Ix * kx,
        Dx = fx * cx - Ix * zx,
        Jx = Fx * vx - lx * kx,
        Qx = Fx * cx - lx * zx,
        Kx = Fx * Ix - lx * fx,
        Wx = zx * Nx - wx * kx,
        tx = fx * Nx - ax * kx,
        Ox = fx * wx - ax * zx,
        Vx = Fx * Nx - sx * kx,
        Mx = Fx * wx - sx * zx,
        Gx = Fx * ax - sx * fx,
        Sx = -(Px * dx - Ux * Yx + bx * qx),
        ux = +(Zx * dx - Ux * hx + bx * nx),
        ix = -(Zx * Yx - Px * hx + bx * ox),
        rx = +(Zx * qx - Px * nx + Ux * ox),
        mx = +(Px * Xx - Ux * yx + bx * Dx),
        Ex = -(Zx * Xx - Ux * Jx + bx * Qx),
        jx = +(Zx * yx - Px * Jx + bx * Kx),
        Rx = -(Zx * Dx - Px * Qx + Ux * Kx),
        Ax = -(Px * Wx - Ux * tx + bx * Ox),
        xp = +(Zx * Wx - Ux * Vx + bx * Mx),
        pp = -(Zx * tx - Px * Vx + bx * Gx),
        gp = +(Zx * Ox - Px * Mx + Ux * Gx);
      return px[0] = Lx * ex, px[1] = Sx * ex, px[2] = mx * ex, px[3] = Ax * ex, px[4] = Tx * ex, px[5] = ux * ex, px[6] = Ex * ex, px[7] = xp * ex, px[8] = Cx * ex, px[9] = ix * ex, px[10] = jx * ex, px[11] = pp * ex, px[12] = Hx * ex, px[13] = rx * ex, px[14] = Rx * ex, px[15] = gp * ex, !0
    }
    Zx._UpdateFlagSeed = 0
  },
  40666: (xx, px, gx) => {
    gx.d(px, {
      b: () => lx,
      d: () => Nx,
      g: () => Yx,
      i: () => cx,
      m: () => sx,
      o: () => ax,
      s: () => wx
    });
    var Zx = gx(40670),
      Px = gx(40677),
      Ux = gx(40681),
      bx = gx(40687),
      Fx = gx(40700),
      fx = gx(40703),
      zx = gx(40711);
    const kx = xx => parseInt(xx.toString().replace(/\W/g, ""));
    class sx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = xx, this.y = px
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let xx = kx(this.x);
        return xx = 397 * xx ^ kx(this.y), xx
      }
      toArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xx[px] = this.x, xx[px + 1] = this.y, this
      }
      ps(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return sx.FromArrayToRef(xx, px, this), this
      }
      dbx() {
        return [this.x, this.y]
      }
      iJ(xx) {
        return this.x = xx.x, this.y = xx.y, this
      }
      Egx(xx, px) {
        return this.x = xx, this.y = px, this
      }
      set(xx, px) {
        return this.Egx(xx, px)
      }
      dgx(xx) {
        return this.Egx(xx, xx)
      }
      add(xx) {
        return new sx(this.x + xx.x, this.y + xx.y)
      }
      addToRef(xx, px) {
        return px.x = this.x + xx.x, px.y = this.y + xx.y, px
      }
      addInPlace(xx) {
        return this.x += xx.x, this.y += xx.y, this
      }
      addInPlaceFromFloats(xx, px) {
        return this.x += xx, this.y += px, this
      }
      addVector3(xx) {
        return new sx(this.x + xx.x, this.y + xx.y)
      }
      subtract(xx) {
        return new sx(this.x - xx.x, this.y - xx.y)
      }
      subtractToRef(xx, px) {
        return px.x = this.x - xx.x, px.y = this.y - xx.y, px
      }
      wzx(xx) {
        return this.x -= xx.x, this.y -= xx.y, this
      }
      multiplyInPlace(xx) {
        return this.x *= xx.x, this.y *= xx.y, this
      }
      multiply(xx) {
        return new sx(this.x * xx.x, this.y * xx.y)
      }
      multiplyToRef(xx, px) {
        return px.x = this.x * xx.x, px.y = this.y * xx.y, px
      }
      multiplyByFloats(xx, px) {
        return new sx(this.x * xx, this.y * px)
      }
      divide(xx) {
        return new sx(this.x / xx.x, this.y / xx.y)
      }
      divideToRef(xx, px) {
        return px.x = this.x / xx.x, px.y = this.y / xx.y, px
      }
      divideInPlace(xx) {
        return this.x = this.x / xx.x, this.y = this.y / xx.y, this
      }
      minimizeInPlace(xx) {
        return this.minimizeInPlaceFromFloats(xx.x, xx.y)
      }
      maximizeInPlace(xx) {
        return this.maximizeInPlaceFromFloats(xx.x, xx.y)
      }
      minimizeInPlaceFromFloats(xx, px) {
        return this.x = Math.min(xx, this.x), this.y = Math.min(px, this.y), this
      }
      maximizeInPlaceFromFloats(xx, px) {
        return this.x = Math.max(xx, this.x), this.y = Math.max(px, this.y), this
      }
      subtractFromFloats(xx, px) {
        return new sx(this.x - xx, this.y - px)
      }
      subtractFromFloatsToRef(xx, px, gx) {
        return gx.x = this.x - xx, gx.y = this.y - px, gx
      }
      kI() {
        return new sx(-this.x, -this.y)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this
      }
      negateToRef(xx) {
        return xx.x = -this.x, xx.y = -this.y, xx
      }
      scaleInPlace(xx) {
        return this.x *= xx, this.y *= xx, this
      }
      scale(xx) {
        return new sx(this.x * xx, this.y * xx)
      }
      scaleToRef(xx, px) {
        return px.x = this.x * xx, px.y = this.y * xx, px
      }
      scaleAndAddToRef(xx, px) {
        return px.x += this.x * xx, px.y += this.y * xx, px
      }
      equals(xx) {
        return xx && this.x === xx.x && this.y === xx.y
      }
      equalsWithEpsilon(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.e;
        return xx && (0, Fx.WithinEpsilon)(this.x, xx.x, px) && (0, Fx.WithinEpsilon)(this.y, xx.y, px)
      }
      rzx(xx, px) {
        return this.x === xx && this.y === px
      }
      floor() {
        return new sx(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(xx) {
        return xx.x = Math.floor(this.x), xx.y = Math.floor(this.y), xx
      }
      fract() {
        return new sx(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(xx) {
        return xx.x = this.x - Math.floor(this.x), xx.y = this.y - Math.floor(this.y), xx
      }
      rotate(xx) {
        return this.rotateToRef(xx, new sx)
      }
      rotateToRef(xx, px) {
        const gx = Math.cos(xx),
          Zx = Math.sin(xx);
        return px.x = gx * this.x - Zx * this.y, px.y = Zx * this.x + gx * this.y, px
      }
      length() {
        return Math.sqrt(this.x * this.x + this.y * this.y)
      }
      lengthSquared() {
        return this.x * this.x + this.y * this.y
      }
      normalize() {
        return this.normalizeFromLength(this.length())
      }
      normalizeFromLength(xx) {
        return 0 === xx || 1 === xx ? this : this.scaleInPlace(1 / xx)
      }
      normalizeToNew() {
        const xx = new sx;
        return this.normalizeToRef(xx), xx
      }
      normalizeToRef(xx) {
        const px = this.length();
        return 0 === px || 1 === px ? (xx.x = this.x, xx.y = this.y, xx) : this.scaleToRef(1 / px, xx)
      }
      clone() {
        return new sx(this.x, this.y)
      }
      dot(xx) {
        return this.x * xx.x + this.y * xx.y
      }
      static Zero() {
        return new sx(0, 0)
      }
      static One() {
        return new sx(1, 1)
      }
      static Random() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new sx((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
      }
      static RandomToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Egx((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
      }
      static get ZeroReadOnly() {
        return sx._ZeroReadOnly
      }
      static FromArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new sx(xx[px], xx[px + 1])
      }
      static FromArrayToRef(xx, px, gx) {
        return gx.x = xx[px], gx.y = xx[px + 1], gx
      }
      static FromFloatsToRef(xx, px, gx) {
        return gx.Egx(xx, px), gx
      }
      static CatmullRom(xx, px, gx, Zx, Px) {
        const Ux = Px * Px,
          bx = Px * Ux,
          Fx = .5 * (2 * px.x + (-xx.x + gx.x) * Px + (2 * xx.x - 5 * px.x + 4 * gx.x - Zx.x) * Ux + (-xx.x + 3 * px.x - 3 * gx.x + Zx.x) * bx),
          fx = .5 * (2 * px.y + (-xx.y + gx.y) * Px + (2 * xx.y - 5 * px.y + 4 * gx.y - Zx.y) * Ux + (-xx.y + 3 * px.y - 3 * gx.y + Zx.y) * bx);
        return new sx(Fx, fx)
      }
      static ClampToRef(xx, px, gx, Zx) {
        return Zx.x = (0, Fx.Clamp)(xx.x, px.x, gx.x), Zx.y = (0, Fx.Clamp)(xx.y, px.y, gx.y), Zx
      }
      static Clamp(xx, px, gx) {
        const Zx = (0, Fx.Clamp)(xx.x, px.x, gx.x),
          Px = (0, Fx.Clamp)(xx.y, px.y, gx.y);
        return new sx(Zx, Px)
      }
      static Hermite(xx, px, gx, Zx, Px) {
        const Ux = Px * Px,
          bx = Px * Ux,
          Fx = 2 * bx - 3 * Ux + 1,
          fx = -2 * bx + 3 * Ux,
          zx = bx - 2 * Ux + Px,
          kx = bx - Ux,
          ax = xx.x * Fx + gx.x * fx + px.x * zx + Zx.x * kx,
          wx = xx.y * Fx + gx.y * fx + px.y * zx + Zx.y * kx;
        return new sx(ax, wx)
      }
      static Hermite1stDerivative(xx, px, gx, Zx, Px) {
        return this.Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, new sx)
      }
      static Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux) {
        const bx = Px * Px;
        return Ux.x = 6 * (bx - Px) * xx.x + (3 * bx - 4 * Px + 1) * px.x + 6 * (-bx + Px) * gx.x + (3 * bx - 2 * Px) * Zx.x, Ux.y = 6 * (bx - Px) * xx.y + (3 * bx - 4 * Px + 1) * px.y + 6 * (-bx + Px) * gx.y + (3 * bx - 2 * Px) * Zx.y, Ux
      }
      static Lerp(xx, px, gx) {
        return sx.LerpToRef(xx, px, gx, new sx)
      }
      static LerpToRef(xx, px, gx, Zx) {
        return Zx.x = xx.x + (px.x - xx.x) * gx, Zx.y = xx.y + (px.y - xx.y) * gx, Zx
      }
      static Dot(xx, px) {
        return xx.x * px.x + xx.y * px.y
      }
      static Normalize(xx) {
        return sx.NormalizeToRef(xx, new sx)
      }
      static NormalizeToRef(xx, px) {
        return xx.normalizeToRef(px), px
      }
      static Minimize(xx, px) {
        const gx = xx.x < px.x ? xx.x : px.x,
          Zx = xx.y < px.y ? xx.y : px.y;
        return new sx(gx, Zx)
      }
      static Maximize(xx, px) {
        const gx = xx.x > px.x ? xx.x : px.x,
          Zx = xx.y > px.y ? xx.y : px.y;
        return new sx(gx, Zx)
      }
      static Transform(xx, px) {
        return sx.TransformToRef(xx, px, new sx)
      }
      static TransformToRef(xx, px, gx) {
        const Zx = px.m,
          Px = xx.x * Zx[0] + xx.y * Zx[4] + Zx[12],
          Ux = xx.x * Zx[1] + xx.y * Zx[5] + Zx[13];
        return gx.x = Px, gx.y = Ux, gx
      }
      static PointInTriangle(xx, px, gx, Zx) {
        const Px = .5 * (-gx.y * Zx.x + px.y * (-gx.x + Zx.x) + px.x * (gx.y - Zx.y) + gx.x * Zx.y),
          Ux = Px < 0 ? -1 : 1,
          bx = (px.y * Zx.x - px.x * Zx.y + (Zx.y - px.y) * xx.x + (px.x - Zx.x) * xx.y) * Ux,
          Fx = (px.x * gx.y - px.y * gx.x + (px.y - gx.y) * xx.x + (gx.x - px.x) * xx.y) * Ux;
        return bx > 0 && Fx > 0 && bx + Fx < 2 * Px * Ux
      }
      static Distance(xx, px) {
        return Math.sqrt(sx.DistanceSquared(xx, px))
      }
      static DistanceSquared(xx, px) {
        const gx = xx.x - px.x,
          Zx = xx.y - px.y;
        return gx * gx + Zx * Zx
      }
      static Center(xx, px) {
        return sx.CenterToRef(xx, px, new sx)
      }
      static CenterToRef(xx, px, gx) {
        return gx.Egx((xx.x + px.x) / 2, (xx.y + px.y) / 2)
      }
      static DistanceOfPointFromSegment(xx, px, gx) {
        const Zx = sx.DistanceSquared(px, gx);
        if (0 === Zx) return sx.Distance(xx, px);
        const Px = gx.subtract(px),
          Ux = Math.max(0, Math.min(1, sx.Dot(xx.subtract(px), Px) / Zx)),
          bx = px.add(Px.multiplyByFloats(Ux, Ux));
        return sx.Distance(xx, bx)
      }
    }
    sx._V8PerformanceHack = new sx(.5, .5), sx._ZeroReadOnly = sx.Zero();
    class ax {
      get x() {
        return this._x
      }
      set x(xx) {
        this._x = xx, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(xx) {
        this._y = xx, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(xx) {
        this._z = xx, this._isDirty = !0
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = xx, this._y = px, this._z = gx
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "rN"
      }
      getHashCode() {
        let xx = kx(this._x);
        return xx = 397 * xx ^ kx(this._y), xx = 397 * xx ^ kx(this._z), xx
      }
      dbx() {
        return [this._x, this._y, this._z]
      }
      toArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xx[px] = this._x, xx[px + 1] = this._y, xx[px + 2] = this._z, this
      }
      ps(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ax.FromArrayToRef(xx, px, this), this
      }
      toQuaternion() {
        return Nx.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(xx) {
        return this._x += xx._x, this._y += xx._y, this._z += xx._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(xx, px, gx) {
        return this._x += xx, this._y += px, this._z += gx, this._isDirty = !0, this
      }
      add(xx) {
        return new ax(this._x + xx._x, this._y + xx._y, this._z + xx._z)
      }
      addToRef(xx, px) {
        return px._x = this._x + xx._x, px._y = this._y + xx._y, px._z = this._z + xx._z, px._isDirty = !0, px
      }
      wzx(xx) {
        return this._x -= xx._x, this._y -= xx._y, this._z -= xx._z, this._isDirty = !0, this
      }
      subtract(xx) {
        return new ax(this._x - xx._x, this._y - xx._y, this._z - xx._z)
      }
      subtractToRef(xx, px) {
        return this.subtractFromFloatsToRef(xx._x, xx._y, xx._z, px)
      }
      subtractFromFloats(xx, px, gx) {
        return new ax(this._x - xx, this._y - px, this._z - gx)
      }
      subtractFromFloatsToRef(xx, px, gx, Zx) {
        return Zx._x = this._x - xx, Zx._y = this._y - px, Zx._z = this._z - gx, Zx._isDirty = !0, Zx
      }
      kI() {
        return new ax(-this._x, -this._y, -this._z)
      }
      negateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      negateToRef(xx) {
        return xx._x = -1 * this._x, xx._y = -1 * this._y, xx._z = -1 * this._z, xx._isDirty = !0, xx
      }
      scaleInPlace(xx) {
        return this._x *= xx, this._y *= xx, this._z *= xx, this._isDirty = !0, this
      }
      scale(xx) {
        return new ax(this._x * xx, this._y * xx, this._z * xx)
      }
      scaleToRef(xx, px) {
        return px._x = this._x * xx, px._y = this._y * xx, px._z = this._z * xx, px._isDirty = !0, px
      }
      getNormalToRef(xx) {
        const px = this.length();
        let gx = Math.acos(this._y / px);
        const Zx = Math.atan2(this._z, this._x);
        gx > Math.PI / 2 ? gx -= Math.PI / 2 : gx += Math.PI / 2;
        const Px = px * Math.sin(gx) * Math.cos(Zx),
          Ux = px * Math.cos(gx),
          bx = px * Math.sin(gx) * Math.sin(Zx);
        return xx.set(Px, Ux, bx), xx
      }
      applyRotationQuaternionToRef(xx, px) {
        const gx = this._x,
          Zx = this._y,
          Px = this._z,
          Ux = xx._x,
          bx = xx._y,
          Fx = xx._z,
          fx = xx._w,
          zx = 2 * (bx * Px - Fx * Zx),
          kx = 2 * (Fx * gx - Ux * Px),
          sx = 2 * (Ux * Zx - bx * gx);
        return px._x = gx + fx * zx + bx * sx - Fx * kx, px._y = Zx + fx * kx + Fx * zx - Ux * sx, px._z = Px + fx * sx + Ux * kx - bx * zx, px._isDirty = !0, px
      }
      applyRotationQuaternionInPlace(xx) {
        return this.applyRotationQuaternionToRef(xx, this)
      }
      applyRotationQuaternion(xx) {
        return this.applyRotationQuaternionToRef(xx, new ax)
      }
      scaleAndAddToRef(xx, px) {
        return px._x += this._x * xx, px._y += this._y * xx, px._z += this._z * xx, px._isDirty = !0, px
      }
      projectOnPlane(xx, px) {
        return this.projectOnPlaneToRef(xx, px, new ax)
      }
      projectOnPlaneToRef(xx, px, gx) {
        const Zx = xx.normal,
          Px = xx.d,
          Ux = Ix.rN[0];
        this.subtractToRef(px, Ux), Ux.normalize();
        const bx = ax.Dot(Ux, Zx);
        if (Math.abs(bx) < 1e-10) gx.dgx(1 / 0);
        else {
          const xx = -(ax.Dot(px, Zx) + Px) / bx,
            Fx = Ux.scaleInPlace(xx);
          px.addToRef(Fx, gx)
        }
        return gx
      }
      equals(xx) {
        return xx && this._x === xx._x && this._y === xx._y && this._z === xx._z
      }
      equalsWithEpsilon(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.e;
        return xx && (0, Fx.WithinEpsilon)(this._x, xx._x, px) && (0, Fx.WithinEpsilon)(this._y, xx._y, px) && (0, Fx.WithinEpsilon)(this._z, xx._z, px)
      }
      rzx(xx, px, gx) {
        return this._x === xx && this._y === px && this._z === gx
      }
      multiplyInPlace(xx) {
        return this._x *= xx._x, this._y *= xx._y, this._z *= xx._z, this._isDirty = !0, this
      }
      multiply(xx) {
        return this.multiplyByFloats(xx._x, xx._y, xx._z)
      }
      multiplyToRef(xx, px) {
        return px._x = this._x * xx._x, px._y = this._y * xx._y, px._z = this._z * xx._z, px._isDirty = !0, px
      }
      multiplyByFloats(xx, px, gx) {
        return new ax(this._x * xx, this._y * px, this._z * gx)
      }
      divide(xx) {
        return new ax(this._x / xx._x, this._y / xx._y, this._z / xx._z)
      }
      divideToRef(xx, px) {
        return px._x = this._x / xx._x, px._y = this._y / xx._y, px._z = this._z / xx._z, px._isDirty = !0, px
      }
      divideInPlace(xx) {
        return this._x = this._x / xx._x, this._y = this._y / xx._y, this._z = this._z / xx._z, this._isDirty = !0, this
      }
      minimizeInPlace(xx) {
        return this.minimizeInPlaceFromFloats(xx._x, xx._y, xx._z)
      }
      maximizeInPlace(xx) {
        return this.maximizeInPlaceFromFloats(xx._x, xx._y, xx._z)
      }
      minimizeInPlaceFromFloats(xx, px, gx) {
        return xx < this._x && (this.x = xx), px < this._y && (this.y = px), gx < this._z && (this.z = gx), this
      }
      maximizeInPlaceFromFloats(xx, px, gx) {
        return xx > this._x && (this.x = xx), px > this._y && (this.y = px), gx > this._z && (this.z = gx), this
      }
      isNonUniformWithinEpsilon(xx) {
        const px = Math.abs(this._x),
          gx = Math.abs(this._y);
        if (!(0, Fx.WithinEpsilon)(px, gx, xx)) return !0;
        const Zx = Math.abs(this._z);
        return !(0, Fx.WithinEpsilon)(px, Zx, xx) || !(0, Fx.WithinEpsilon)(gx, Zx, xx)
      }
      get isNonUniform() {
        const xx = Math.abs(this._x);
        if (xx !== Math.abs(this._y)) return !0;
        return xx !== Math.abs(this._z)
      }
      floorToRef(xx) {
        return xx._x = Math.floor(this._x), xx._y = Math.floor(this._y), xx._z = Math.floor(this._z), xx._isDirty = !0, xx
      }
      floor() {
        return new ax(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(xx) {
        return xx._x = this._x - Math.floor(this._x), xx._y = this._y - Math.floor(this._y), xx._z = this._z - Math.floor(this._z), xx._isDirty = !0, xx
      }
      fract() {
        return new ax(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
      }
      length() {
        return Math.sqrt(this.lengthSquared())
      }
      lengthSquared() {
        return this._x * this._x + this._y * this._y + this._z * this._z
      }
      get hasAZeroComponent() {
        return this._x * this._y * this._z === 0
      }
      normalize() {
        return this.normalizeFromLength(this.length())
      }
      reorderInPlace(xx) {
        if ("xyz" === (xx = xx.toLowerCase())) return this;
        const px = Ix.rN[0].iJ(this);
        return this.x = px[xx[0]], this.y = px[xx[1]], this.z = px[xx[2]], this
      }
      rotateByQuaternionToRef(xx, px) {
        return xx.toRotationMatrix(Ix.Matrix[0]), ax.TransformCoordinatesToRef(this, Ix.Matrix[0], px), px
      }
      rotateByQuaternionAroundPointToRef(xx, px, gx) {
        return this.subtractToRef(px, Ix.rN[0]), Ix.rN[0].rotateByQuaternionToRef(xx, Ix.rN[0]), px.addToRef(Ix.rN[0], gx), gx
      }
      cross(xx) {
        return ax.CrossToRef(this, xx, new ax)
      }
      normalizeFromLength(xx) {
        return 0 === xx || 1 === xx ? this : this.scaleInPlace(1 / xx)
      }
      normalizeToNew() {
        return this.normalizeToRef(new ax)
      }
      normalizeToRef(xx) {
        const px = this.length();
        return 0 === px || 1 === px ? (xx._x = this._x, xx._y = this._y, xx._z = this._z, xx._isDirty = !0, xx) : this.scaleToRef(1 / px, xx)
      }
      clone() {
        return new ax(this._x, this._y, this._z)
      }
      iJ(xx) {
        return this.Egx(xx._x, xx._y, xx._z)
      }
      Egx(xx, px, gx) {
        return this._x = xx, this._y = px, this._z = gx, this._isDirty = !0, this
      }
      set(xx, px, gx) {
        return this.Egx(xx, px, gx)
      }
      dgx(xx) {
        return this._x = this._y = this._z = xx, this._isDirty = !0, this
      }
      static GetClipFactor(xx, px, gx, Zx) {
        const Px = ax.Dot(xx, gx);
        return (Px - Zx) / (Px - ax.Dot(px, gx))
      }
      static GetAngleBetweenVectors(xx, px, gx) {
        const Zx = xx.normalizeToRef(Ix.rN[1]),
          Px = px.normalizeToRef(Ix.rN[2]);
        let Ux = ax.Dot(Zx, Px);
        Ux = (0, Fx.Clamp)(Ux, -1, 1);
        const bx = Math.acos(Ux),
          fx = Ix.rN[3];
        return ax.CrossToRef(Zx, Px, fx), ax.Dot(fx, gx) > 0 ? isNaN(bx) ? 0 : bx : isNaN(bx) ? -Math.PI : -Math.acos(Ux)
      }
      static GetAngleBetweenVectorsOnPlane(xx, px, gx) {
        Ix.rN[0].iJ(xx);
        const Zx = Ix.rN[0];
        Ix.rN[1].iJ(px);
        const Px = Ix.rN[1];
        Ix.rN[2].iJ(gx);
        const Ux = Ix.rN[2],
          bx = Ix.rN[3],
          fx = Ix.rN[4];
        Zx.normalize(), Px.normalize(), Ux.normalize(), ax.CrossToRef(Ux, Zx, bx), ax.CrossToRef(bx, Ux, fx);
        const zx = Math.atan2(ax.Dot(Px, bx), ax.Dot(Px, fx));
        return (0, Fx.NormalizeRadians)(zx)
      }
      static PitchYawRollToMoveBetweenPointsToRef(xx, px, gx) {
        const Zx = cx.rN[0];
        return px.subtractToRef(xx, Zx), gx._y = Math.atan2(Zx.x, Zx.z) || 0, gx._x = Math.atan2(Math.sqrt(Zx.x ** 2 + Zx.z ** 2), Zx.y) || 0, gx._z = 0, gx._isDirty = !0, gx
      }
      static PitchYawRollToMoveBetweenPoints(xx, px) {
        const gx = ax.Zero();
        return ax.PitchYawRollToMoveBetweenPointsToRef(xx, px, gx)
      }
      static SlerpToRef(xx, px, gx, Px) {
        gx = (0, Fx.Clamp)(gx, 0, 1);
        const Ux = Ix.rN[0],
          bx = Ix.rN[1];
        Ux.iJ(xx);
        const fx = Ux.length();
        Ux.normalizeFromLength(fx), bx.iJ(px);
        const zx = bx.length();
        bx.normalizeFromLength(zx);
        const kx = ax.Dot(Ux, bx);
        let sx, wx;
        if (kx < 1 - Zx.e) {
          const xx = Math.acos(kx),
            px = 1 / Math.sin(xx);
          sx = Math.sin((1 - gx) * xx) * px, wx = Math.sin(gx * xx) * px
        } else sx = 1 - gx, wx = gx;
        return Ux.scaleInPlace(sx), bx.scaleInPlace(wx), Px.iJ(Ux).addInPlace(bx), Px.scaleInPlace((0, Fx.Lerp)(fx, zx, gx)), Px
      }
      static SmoothToRef(xx, px, gx, Zx, Px) {
        return ax.SlerpToRef(xx, px, 0 === Zx ? 1 : gx / Zx, Px), Px
      }
      static FromArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ax(xx[px], xx[px + 1], xx[px + 2])
      }
      static FromFloatArray(xx, px) {
        return ax.FromArray(xx, px)
      }
      static FromArrayToRef(xx, px, gx) {
        return gx._x = xx[px], gx._y = xx[px + 1], gx._z = xx[px + 2], gx._isDirty = !0, gx
      }
      static FromFloatArrayToRef(xx, px, gx) {
        return ax.FromArrayToRef(xx, px, gx)
      }
      static FromFloatsToRef(xx, px, gx, Zx) {
        return Zx.Egx(xx, px, gx), Zx
      }
      static Zero() {
        return new ax(0, 0, 0)
      }
      static One() {
        return new ax(1, 1, 1)
      }
      static Up() {
        return new ax(0, 1, 0)
      }
      static get UpReadOnly() {
        return ax._UpReadOnly
      }
      static get DownReadOnly() {
        return ax._DownReadOnly
      }
      static get RightReadOnly() {
        return ax._RightReadOnly
      }
      static get LeftReadOnly() {
        return ax._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return ax._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return ax._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return ax._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return ax._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return ax._ZeroReadOnly
      }
      static get OneReadOnly() {
        return ax._OneReadOnly
      }
      static Down() {
        return new ax(0, -1, 0)
      }
      static Forward() {
        return new ax(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new ax(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new ax(1, 0, 0)
      }
      static Left() {
        return new ax(-1, 0, 0)
      }
      static Random() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ax((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
      }
      static RandomToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Egx((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
      }
      static TransformCoordinates(xx, px) {
        const gx = ax.Zero();
        return ax.TransformCoordinatesToRef(xx, px, gx), gx
      }
      static TransformCoordinatesToRef(xx, px, gx) {
        return ax.TransformCoordinatesFromFloatsToRef(xx._x, xx._y, xx._z, px, gx), gx
      }
      static TransformCoordinatesFromFloatsToRef(xx, px, gx, Zx, Px) {
        const Ux = Zx.m,
          bx = xx * Ux[0] + px * Ux[4] + gx * Ux[8] + Ux[12],
          Fx = xx * Ux[1] + px * Ux[5] + gx * Ux[9] + Ux[13],
          fx = xx * Ux[2] + px * Ux[6] + gx * Ux[10] + Ux[14],
          zx = 1 / (xx * Ux[3] + px * Ux[7] + gx * Ux[11] + Ux[15]);
        return Px._x = bx * zx, Px._y = Fx * zx, Px._z = fx * zx, Px._isDirty = !0, Px
      }
      static TransformNormal(xx, px) {
        const gx = ax.Zero();
        return ax.TransformNormalToRef(xx, px, gx), gx
      }
      static TransformNormalToRef(xx, px, gx) {
        return this.TransformNormalFromFloatsToRef(xx._x, xx._y, xx._z, px, gx), gx
      }
      static TransformNormalFromFloatsToRef(xx, px, gx, Zx, Px) {
        const Ux = Zx.m;
        return Px._x = xx * Ux[0] + px * Ux[4] + gx * Ux[8], Px._y = xx * Ux[1] + px * Ux[5] + gx * Ux[9], Px._z = xx * Ux[2] + px * Ux[6] + gx * Ux[10], Px._isDirty = !0, Px
      }
      static CatmullRom(xx, px, gx, Zx, Px) {
        const Ux = Px * Px,
          bx = Px * Ux,
          Fx = .5 * (2 * px._x + (-xx._x + gx._x) * Px + (2 * xx._x - 5 * px._x + 4 * gx._x - Zx._x) * Ux + (-xx._x + 3 * px._x - 3 * gx._x + Zx._x) * bx),
          fx = .5 * (2 * px._y + (-xx._y + gx._y) * Px + (2 * xx._y - 5 * px._y + 4 * gx._y - Zx._y) * Ux + (-xx._y + 3 * px._y - 3 * gx._y + Zx._y) * bx),
          zx = .5 * (2 * px._z + (-xx._z + gx._z) * Px + (2 * xx._z - 5 * px._z + 4 * gx._z - Zx._z) * Ux + (-xx._z + 3 * px._z - 3 * gx._z + Zx._z) * bx);
        return new ax(Fx, fx, zx)
      }
      static Clamp(xx, px, gx) {
        const Zx = new ax;
        return ax.ClampToRef(xx, px, gx, Zx), Zx
      }
      static ClampToRef(xx, px, gx, Zx) {
        let Px = xx._x;
        Px = Px > gx._x ? gx._x : Px, Px = Px < px._x ? px._x : Px;
        let Ux = xx._y;
        Ux = Ux > gx._y ? gx._y : Ux, Ux = Ux < px._y ? px._y : Ux;
        let bx = xx._z;
        return bx = bx > gx._z ? gx._z : bx, bx = bx < px._z ? px._z : bx, Zx.Egx(Px, Ux, bx), Zx
      }
      static CheckExtends(xx, px, gx) {
        px.minimizeInPlace(xx), gx.maximizeInPlace(xx)
      }
      static Hermite(xx, px, gx, Zx, Px) {
        const Ux = Px * Px,
          bx = Px * Ux,
          Fx = 2 * bx - 3 * Ux + 1,
          fx = -2 * bx + 3 * Ux,
          zx = bx - 2 * Ux + Px,
          kx = bx - Ux,
          sx = xx._x * Fx + gx._x * fx + px._x * zx + Zx._x * kx,
          wx = xx._y * Fx + gx._y * fx + px._y * zx + Zx._y * kx,
          Nx = xx._z * Fx + gx._z * fx + px._z * zx + Zx._z * kx;
        return new ax(sx, wx, Nx)
      }
      static Hermite1stDerivative(xx, px, gx, Zx, Px) {
        const Ux = new ax;
        return this.Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux), Ux
      }
      static Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux) {
        const bx = Px * Px;
        return Ux._x = 6 * (bx - Px) * xx._x + (3 * bx - 4 * Px + 1) * px._x + 6 * (-bx + Px) * gx._x + (3 * bx - 2 * Px) * Zx._x, Ux._y = 6 * (bx - Px) * xx._y + (3 * bx - 4 * Px + 1) * px._y + 6 * (-bx + Px) * gx._y + (3 * bx - 2 * Px) * Zx._y, Ux._z = 6 * (bx - Px) * xx._z + (3 * bx - 4 * Px + 1) * px._z + 6 * (-bx + Px) * gx._z + (3 * bx - 2 * Px) * Zx._z, Ux._isDirty = !0, Ux
      }
      static Lerp(xx, px, gx) {
        const Zx = new ax(0, 0, 0);
        return ax.LerpToRef(xx, px, gx, Zx), Zx
      }
      static LerpToRef(xx, px, gx, Zx) {
        return Zx._x = xx._x + (px._x - xx._x) * gx, Zx._y = xx._y + (px._y - xx._y) * gx, Zx._z = xx._z + (px._z - xx._z) * gx, Zx._isDirty = !0, Zx
      }
      static Dot(xx, px) {
        return xx._x * px._x + xx._y * px._y + xx._z * px._z
      }
      dot(xx) {
        return this._x * xx._x + this._y * xx._y + this._z * xx._z
      }
      static Cross(xx, px) {
        const gx = new ax;
        return ax.CrossToRef(xx, px, gx), gx
      }
      static CrossToRef(xx, px, gx) {
        const Zx = xx._y * px._z - xx._z * px._y,
          Px = xx._z * px._x - xx._x * px._z,
          Ux = xx._x * px._y - xx._y * px._x;
        return gx.Egx(Zx, Px, Ux), gx
      }
      static Normalize(xx) {
        const px = ax.Zero();
        return ax.NormalizeToRef(xx, px), px
      }
      static NormalizeToRef(xx, px) {
        return xx.normalizeToRef(px), px
      }
      static Project(xx, px, gx, Zx) {
        const Px = new ax;
        return ax.ProjectToRef(xx, px, gx, Zx, Px), Px
      }
      static ProjectToRef(xx, px, gx, Zx, Px) {
        const Ux = Zx.width,
          Fx = Zx.height,
          fx = Zx.x,
          zx = Zx.y,
          kx = Ix.Matrix[1],
          sx = bx.b.LastCreatedEngine?.isNDCHalfZRange,
          wx = sx ? 1 : .5,
          Nx = sx ? 0 : .5;
        lx.FromValuesToRef(Ux / 2, 0, 0, 0, 0, -Fx / 2, 0, 0, 0, 0, wx, 0, fx + Ux / 2, Fx / 2 + zx, Nx, 1, kx);
        const cx = Ix.Matrix[0];
        return px.multiplyToRef(gx, cx), cx.multiplyToRef(kx, cx), ax.TransformCoordinatesToRef(xx, cx, Px), Px
      }
      static Reflect(xx, px) {
        return this.ReflectToRef(xx, px, new ax)
      }
      static ReflectToRef(xx, px, gx) {
        const Zx = cx.rN[0];
        return Zx.iJ(px).scaleInPlace(2 * ax.Dot(xx, px)), gx.iJ(xx).wzx(Zx)
      }
      static UnprojectFromTransform(xx, px, gx, Zx, Px) {
        return this.Unproject(xx, px, gx, Zx, Px, lx.IdentityReadOnly)
      }
      static Unproject(xx, px, gx, Zx, Px, Ux) {
        const bx = new ax;
        return ax.UnprojectToRef(xx, px, gx, Zx, Px, Ux, bx), bx
      }
      static UnprojectToRef(xx, px, gx, Zx, Px, Ux, bx) {
        return ax.UnprojectFloatsToRef(xx._x, xx._y, xx._z, px, gx, Zx, Px, Ux, bx), bx
      }
      static UnprojectFloatsToRef(xx, px, gx, Zx, Px, Ux, Fx, fx, zx) {
        const kx = Ix.Matrix[0];
        Ux.multiplyToRef(Fx, kx), kx.multiplyToRef(fx, kx), kx.invert();
        const sx = Ix.rN[0];
        return sx.x = xx / Zx * 2 - 1, sx.y = -(px / Px * 2 - 1), bx.b.LastCreatedEngine?.isNDCHalfZRange ? sx.z = gx : sx.z = 2 * gx - 1, ax.TransformCoordinatesToRef(sx, kx, zx), zx
      }
      static Minimize(xx, px) {
        const gx = new ax;
        return gx.iJ(xx), gx.minimizeInPlace(px), gx
      }
      static Maximize(xx, px) {
        const gx = new ax;
        return gx.iJ(xx), gx.maximizeInPlace(px), gx
      }
      static Distance(xx, px) {
        return Math.sqrt(ax.DistanceSquared(xx, px))
      }
      static DistanceSquared(xx, px) {
        const gx = xx._x - px._x,
          Zx = xx._y - px._y,
          Px = xx._z - px._z;
        return gx * gx + Zx * Zx + Px * Px
      }
      static ProjectOnTriangleToRef(xx, px, gx, Px, Ux) {
        const bx = Ix.rN[0],
          fx = Ix.rN[1],
          zx = Ix.rN[2],
          kx = Ix.rN[3],
          sx = Ix.rN[4];
        gx.subtractToRef(px, bx), Px.subtractToRef(px, fx), Px.subtractToRef(gx, zx);
        const wx = bx.length(),
          Nx = fx.length(),
          lx = zx.length();
        if (wx < Zx.e || Nx < Zx.e || lx < Zx.e) return Ux.iJ(px), ax.Distance(xx, px);
        xx.subtractToRef(px, sx), ax.CrossToRef(bx, fx, kx);
        const cx = kx.length();
        if (cx < Zx.e) return Ux.iJ(px), ax.Distance(xx, px);
        kx.normalizeFromLength(cx);
        let vx = sx.length();
        if (vx < Zx.e) return Ux.iJ(px), 0;
        sx.normalizeFromLength(vx);
        const dx = ax.Dot(kx, sx),
          Yx = Ix.rN[5],
          qx = Ix.rN[6];
        Yx.iJ(kx).scaleInPlace(-vx * dx), qx.iJ(xx).addInPlace(Yx);
        const hx = Ix.rN[4],
          nx = Ix.rN[5],
          ox = Ix.rN[7],
          Lx = Ix.rN[8];
        hx.iJ(bx).scaleInPlace(1 / wx), Lx.iJ(fx).scaleInPlace(1 / Nx), hx.addInPlace(Lx).scaleInPlace(-1), nx.iJ(bx).scaleInPlace(-1 / wx), Lx.iJ(zx).scaleInPlace(1 / lx), nx.addInPlace(Lx).scaleInPlace(-1), ox.iJ(zx).scaleInPlace(-1 / lx), Lx.iJ(fx).scaleInPlace(-1 / Nx), ox.addInPlace(Lx).scaleInPlace(-1);
        const Tx = Ix.rN[9];
        let Cx;
        Tx.iJ(qx).wzx(px), ax.CrossToRef(hx, Tx, Lx), Cx = ax.Dot(Lx, kx);
        const Hx = Cx;
        Tx.iJ(qx).wzx(gx), ax.CrossToRef(nx, Tx, Lx), Cx = ax.Dot(Lx, kx);
        const Bx = Cx;
        Tx.iJ(qx).wzx(Px), ax.CrossToRef(ox, Tx, Lx), Cx = ax.Dot(Lx, kx);
        const ex = Cx,
          Xx = Ix.rN[10];
        let yx, Dx;
        Hx > 0 && Bx < 0 ? (Xx.iJ(bx), yx = px, Dx = gx) : Bx > 0 && ex < 0 ? (Xx.iJ(zx), yx = gx, Dx = Px) : (Xx.iJ(fx).scaleInPlace(-1), yx = Px, Dx = px);
        const Jx = Ix.rN[9],
          Qx = Ix.rN[4];
        yx.subtractToRef(qx, Lx), Dx.subtractToRef(qx, Jx), ax.CrossToRef(Lx, Jx, Qx);
        if (!(ax.Dot(Qx, kx) < 0)) return Ux.iJ(qx), Math.abs(vx * dx);
        const Kx = Ix.rN[5];
        ax.CrossToRef(Xx, Qx, Kx), Kx.normalize();
        const Wx = Ix.rN[9];
        Wx.iJ(yx).wzx(qx);
        const tx = Wx.length();
        if (tx < Zx.e) return Ux.iJ(yx), ax.Distance(xx, yx);
        Wx.normalizeFromLength(tx);
        const Ox = ax.Dot(Kx, Wx),
          Vx = Ix.rN[7];
        Vx.iJ(qx).addInPlace(Kx.scaleInPlace(tx * Ox)), Lx.iJ(Vx).wzx(yx), vx = Xx.length(), Xx.normalizeFromLength(vx);
        let Mx = ax.Dot(Lx, Xx) / Math.max(vx, Zx.e);
        return Mx = (0, Fx.Clamp)(Mx, 0, 1), Vx.iJ(yx).addInPlace(Xx.scaleInPlace(Mx * vx)), Ux.iJ(Vx), ax.Distance(xx, Vx)
      }
      static Center(xx, px) {
        return ax.CenterToRef(xx, px, ax.Zero())
      }
      static CenterToRef(xx, px, gx) {
        return gx.Egx((xx._x + px._x) / 2, (xx._y + px._y) / 2, (xx._z + px._z) / 2)
      }
      static RotationFromAxis(xx, px, gx) {
        const Zx = new ax;
        return ax.RotationFromAxisToRef(xx, px, gx, Zx), Zx
      }
      static RotationFromAxisToRef(xx, px, gx, Zx) {
        const Px = Ix.Quaternion[0];
        return Nx.RotationQuaternionFromAxisToRef(xx, px, gx, Px), Px.toEulerAnglesToRef(Zx), Zx
      }
    }
    ax._V8PerformanceHack = new ax(.5, .5, .5), ax._UpReadOnly = ax.Up(), ax._DownReadOnly = ax.Down(), ax._LeftHandedForwardReadOnly = ax.Forward(!1), ax._RightHandedForwardReadOnly = ax.Forward(!0), ax._LeftHandedBackwardReadOnly = ax.Backward(!1), ax._RightHandedBackwardReadOnly = ax.Backward(!0), ax._RightReadOnly = ax.Right(), ax._LeftReadOnly = ax.Left(), ax._ZeroReadOnly = ax.Zero(), ax._OneReadOnly = ax.One();
    class wx {
      get x() {
        return this._x
      }
      set x(xx) {
        this._x = xx, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(xx) {
        this._y = xx, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(xx) {
        this._z = xx, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(xx) {
        this._w = xx, this._isDirty = !0
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = xx, this._y = px, this._z = gx, this._w = Zx
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let xx = kx(this._x);
        return xx = 397 * xx ^ kx(this._y), xx = 397 * xx ^ kx(this._z), xx = 397 * xx ^ kx(this._w), xx
      }
      dbx() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(xx, px) {
        return void 0 === px && (px = 0), xx[px] = this._x, xx[px + 1] = this._y, xx[px + 2] = this._z, xx[px + 3] = this._w, this
      }
      ps(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return wx.FromArrayToRef(xx, px, this), this
      }
      addInPlace(xx) {
        return this.x += xx._x, this.y += xx._y, this.z += xx._z, this.w += xx._w, this
      }
      addInPlaceFromFloats(xx, px, gx, Zx) {
        return this.x += xx, this.y += px, this.z += gx, this.w += Zx, this
      }
      add(xx) {
        return new wx(this._x + xx.x, this._y + xx.y, this._z + xx.z, this._w + xx.w)
      }
      addToRef(xx, px) {
        return px.x = this._x + xx.x, px.y = this._y + xx.y, px.z = this._z + xx.z, px.w = this._w + xx.w, px
      }
      wzx(xx) {
        return this.x -= xx.x, this.y -= xx.y, this.z -= xx.z, this.w -= xx.w, this
      }
      subtract(xx) {
        return new wx(this._x - xx.x, this._y - xx.y, this._z - xx.z, this._w - xx.w)
      }
      subtractToRef(xx, px) {
        return px.x = this._x - xx.x, px.y = this._y - xx.y, px.z = this._z - xx.z, px.w = this._w - xx.w, px
      }
      subtractFromFloats(xx, px, gx, Zx) {
        return new wx(this._x - xx, this._y - px, this._z - gx, this._w - Zx)
      }
      subtractFromFloatsToRef(xx, px, gx, Zx, Px) {
        return Px.x = this._x - xx, Px.y = this._y - px, Px.z = this._z - gx, Px.w = this._w - Zx, Px
      }
      kI() {
        return new wx(-this._x, -this._y, -this._z, -this._w)
      }
      negateInPlace() {
        return this.x *= -1, this.y *= -1, this.z *= -1, this.w *= -1, this
      }
      negateToRef(xx) {
        return xx.x = -this._x, xx.y = -this._y, xx.z = -this._z, xx.w = -this._w, xx
      }
      scaleInPlace(xx) {
        return this.x *= xx, this.y *= xx, this.z *= xx, this.w *= xx, this
      }
      scale(xx) {
        return new wx(this._x * xx, this._y * xx, this._z * xx, this._w * xx)
      }
      scaleToRef(xx, px) {
        return px.x = this._x * xx, px.y = this._y * xx, px.z = this._z * xx, px.w = this._w * xx, px
      }
      scaleAndAddToRef(xx, px) {
        return px.x += this._x * xx, px.y += this._y * xx, px.z += this._z * xx, px.w += this._w * xx, px
      }
      equals(xx) {
        return xx && this._x === xx.x && this._y === xx.y && this._z === xx.z && this._w === xx.w
      }
      equalsWithEpsilon(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.e;
        return xx && (0, Fx.WithinEpsilon)(this._x, xx.x, px) && (0, Fx.WithinEpsilon)(this._y, xx.y, px) && (0, Fx.WithinEpsilon)(this._z, xx.z, px) && (0, Fx.WithinEpsilon)(this._w, xx.w, px)
      }
      rzx(xx, px, gx, Zx) {
        return this._x === xx && this._y === px && this._z === gx && this._w === Zx
      }
      multiplyInPlace(xx) {
        return this.x *= xx.x, this.y *= xx.y, this.z *= xx.z, this.w *= xx.w, this
      }
      multiply(xx) {
        return new wx(this._x * xx.x, this._y * xx.y, this._z * xx.z, this._w * xx.w)
      }
      multiplyToRef(xx, px) {
        return px.x = this._x * xx.x, px.y = this._y * xx.y, px.z = this._z * xx.z, px.w = this._w * xx.w, px
      }
      multiplyByFloats(xx, px, gx, Zx) {
        return new wx(this._x * xx, this._y * px, this._z * gx, this._w * Zx)
      }
      divide(xx) {
        return new wx(this._x / xx.x, this._y / xx.y, this._z / xx.z, this._w / xx.w)
      }
      divideToRef(xx, px) {
        return px.x = this._x / xx.x, px.y = this._y / xx.y, px.z = this._z / xx.z, px.w = this._w / xx.w, px
      }
      divideInPlace(xx) {
        return this.divideToRef(xx, this)
      }
      minimizeInPlace(xx) {
        return xx.x < this._x && (this.x = xx.x), xx.y < this._y && (this.y = xx.y), xx.z < this._z && (this.z = xx.z), xx.w < this._w && (this.w = xx.w), this
      }
      maximizeInPlace(xx) {
        return xx.x > this._x && (this.x = xx.x), xx.y > this._y && (this.y = xx.y), xx.z > this._z && (this.z = xx.z), xx.w > this._w && (this.w = xx.w), this
      }
      minimizeInPlaceFromFloats(xx, px, gx, Zx) {
        return this.x = Math.min(xx, this._x), this.y = Math.min(px, this._y), this.z = Math.min(gx, this._z), this.w = Math.min(Zx, this._w), this
      }
      maximizeInPlaceFromFloats(xx, px, gx, Zx) {
        return this.x = Math.max(xx, this._x), this.y = Math.max(px, this._y), this.z = Math.max(gx, this._z), this.w = Math.max(Zx, this._w), this
      }
      floorToRef(xx) {
        return xx.x = Math.floor(this._x), xx.y = Math.floor(this._y), xx.z = Math.floor(this._z), xx.w = Math.floor(this._w), xx
      }
      floor() {
        return new wx(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(xx) {
        return xx.x = this._x - Math.floor(this._x), xx.y = this._y - Math.floor(this._y), xx.z = this._z - Math.floor(this._z), xx.w = this._w - Math.floor(this._w), xx
      }
      fract() {
        return new wx(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
      }
      length() {
        return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w)
      }
      lengthSquared() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
      }
      normalize() {
        return this.normalizeFromLength(this.length())
      }
      normalizeFromLength(xx) {
        return 0 === xx || 1 === xx ? this : this.scaleInPlace(1 / xx)
      }
      normalizeToNew() {
        return this.normalizeToRef(new wx)
      }
      normalizeToRef(xx) {
        const px = this.length();
        return 0 === px || 1 === px ? (xx.x = this._x, xx.y = this._y, xx.z = this._z, xx.w = this._w, xx) : this.scaleToRef(1 / px, xx)
      }
      toVector3() {
        return new ax(this._x, this._y, this._z)
      }
      clone() {
        return new wx(this._x, this._y, this._z, this._w)
      }
      iJ(xx) {
        return this.x = xx.x, this.y = xx.y, this.z = xx.z, this.w = xx.w, this
      }
      Egx(xx, px, gx, Zx) {
        return this.x = xx, this.y = px, this.z = gx, this.w = Zx, this
      }
      set(xx, px, gx, Zx) {
        return this.Egx(xx, px, gx, Zx)
      }
      dgx(xx) {
        return this.x = this.y = this.z = this.w = xx, this
      }
      dot(xx) {
        return this._x * xx.x + this._y * xx.y + this._z * xx.z + this._w * xx.w
      }
      static FromArray(xx, px) {
        return px || (px = 0), new wx(xx[px], xx[px + 1], xx[px + 2], xx[px + 3])
      }
      static FromArrayToRef(xx, px, gx) {
        return gx.x = xx[px], gx.y = xx[px + 1], gx.z = xx[px + 2], gx.w = xx[px + 3], gx
      }
      static FromFloatArrayToRef(xx, px, gx) {
        return wx.FromArrayToRef(xx, px, gx), gx
      }
      static FromFloatsToRef(xx, px, gx, Zx, Px) {
        return Px.x = xx, Px.y = px, Px.z = gx, Px.w = Zx, Px
      }
      static Zero() {
        return new wx(0, 0, 0, 0)
      }
      static One() {
        return new wx(1, 1, 1, 1)
      }
      static Random() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new wx((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
      }
      static RandomToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        return gx.x = (0, Fx.RandomRange)(xx, px), gx.y = (0, Fx.RandomRange)(xx, px), gx.z = (0, Fx.RandomRange)(xx, px), gx.w = (0, Fx.RandomRange)(xx, px), gx
      }
      static Clamp(xx, px, gx) {
        return wx.ClampToRef(xx, px, gx, new wx)
      }
      static ClampToRef(xx, px, gx, Zx) {
        return Zx.x = (0, Fx.Clamp)(xx.x, px.x, gx.x), Zx.y = (0, Fx.Clamp)(xx.y, px.y, gx.y), Zx.z = (0, Fx.Clamp)(xx.z, px.z, gx.z), Zx.w = (0, Fx.Clamp)(xx.w, px.w, gx.w), Zx
      }
      static CheckExtends(xx, px, gx) {
        px.minimizeInPlace(xx), gx.maximizeInPlace(xx)
      }
      static get ZeroReadOnly() {
        return wx._ZeroReadOnly
      }
      static Normalize(xx) {
        return wx.NormalizeToRef(xx, new wx)
      }
      static NormalizeToRef(xx, px) {
        return xx.normalizeToRef(px), px
      }
      static Minimize(xx, px) {
        const gx = new wx;
        return gx.iJ(xx), gx.minimizeInPlace(px), gx
      }
      static Maximize(xx, px) {
        const gx = new wx;
        return gx.iJ(xx), gx.maximizeInPlace(px), gx
      }
      static Distance(xx, px) {
        return Math.sqrt(wx.DistanceSquared(xx, px))
      }
      static DistanceSquared(xx, px) {
        const gx = xx.x - px.x,
          Zx = xx.y - px.y,
          Px = xx.z - px.z,
          Ux = xx.w - px.w;
        return gx * gx + Zx * Zx + Px * Px + Ux * Ux
      }
      static Center(xx, px) {
        return wx.CenterToRef(xx, px, new wx)
      }
      static CenterToRef(xx, px, gx) {
        return gx.x = (xx.x + px.x) / 2, gx.y = (xx.y + px.y) / 2, gx.z = (xx.z + px.z) / 2, gx.w = (xx.w + px.w) / 2, gx
      }
      static TransformCoordinates(xx, px) {
        return wx.TransformCoordinatesToRef(xx, px, new wx)
      }
      static TransformCoordinatesToRef(xx, px, gx) {
        return wx.TransformCoordinatesFromFloatsToRef(xx._x, xx._y, xx._z, px, gx), gx
      }
      static TransformCoordinatesFromFloatsToRef(xx, px, gx, Zx, Px) {
        const Ux = Zx.m,
          bx = xx * Ux[0] + px * Ux[4] + gx * Ux[8] + Ux[12],
          Fx = xx * Ux[1] + px * Ux[5] + gx * Ux[9] + Ux[13],
          fx = xx * Ux[2] + px * Ux[6] + gx * Ux[10] + Ux[14],
          zx = xx * Ux[3] + px * Ux[7] + gx * Ux[11] + Ux[15];
        return Px.x = bx, Px.y = Fx, Px.z = fx, Px.w = zx, Px
      }
      static TransformNormal(xx, px) {
        return wx.TransformNormalToRef(xx, px, new wx)
      }
      static TransformNormalToRef(xx, px, gx) {
        const Zx = px.m,
          Px = xx.x * Zx[0] + xx.y * Zx[4] + xx.z * Zx[8],
          Ux = xx.x * Zx[1] + xx.y * Zx[5] + xx.z * Zx[9],
          bx = xx.x * Zx[2] + xx.y * Zx[6] + xx.z * Zx[10];
        return gx.x = Px, gx.y = Ux, gx.z = bx, gx.w = xx.w, gx
      }
      static TransformNormalFromFloatsToRef(xx, px, gx, Zx, Px, Ux) {
        const bx = Px.m;
        return Ux.x = xx * bx[0] + px * bx[4] + gx * bx[8], Ux.y = xx * bx[1] + px * bx[5] + gx * bx[9], Ux.z = xx * bx[2] + px * bx[6] + gx * bx[10], Ux.w = Zx, Ux
      }
      static FromVector3(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new wx(xx._x, xx._y, xx._z, px)
      }
      static Dot(xx, px) {
        return xx.x * px.x + xx.y * px.y + xx.z * px.z + xx.w * px.w
      }
    }
    wx._V8PerformanceHack = new wx(.5, .5, .5, .5), wx._ZeroReadOnly = wx.Zero();
    class Nx {
      get x() {
        return this._x
      }
      set x(xx) {
        this._x = xx, this._isDirty = !0
      }
      get y() {
        return this._y
      }
      set y(xx) {
        this._y = xx, this._isDirty = !0
      }
      get z() {
        return this._z
      }
      set z(xx) {
        this._z = xx, this._isDirty = !0
      }
      get w() {
        return this._w
      }
      set w(xx) {
        this._w = xx, this._isDirty = !0
      }
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = xx, this._y = px, this._z = gx, this._w = Zx
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let xx = kx(this._x);
        return xx = 397 * xx ^ kx(this._y), xx = 397 * xx ^ kx(this._z), xx = 397 * xx ^ kx(this._w), xx
      }
      dbx() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xx[px] = this._x, xx[px + 1] = this._y, xx[px + 2] = this._z, xx[px + 3] = this._w, this
      }
      ps(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Nx.FromArrayToRef(xx, px, this)
      }
      equals(xx) {
        return xx && this._x === xx._x && this._y === xx._y && this._z === xx._z && this._w === xx._w
      }
      equalsWithEpsilon(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.e;
        return xx && (0, Fx.WithinEpsilon)(this._x, xx._x, px) && (0, Fx.WithinEpsilon)(this._y, xx._y, px) && (0, Fx.WithinEpsilon)(this._z, xx._z, px) && (0, Fx.WithinEpsilon)(this._w, xx._w, px)
      }
      isApprox(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zx.e;
        return xx && ((0, Fx.WithinEpsilon)(this._x, xx._x, px) && (0, Fx.WithinEpsilon)(this._y, xx._y, px) && (0, Fx.WithinEpsilon)(this._z, xx._z, px) && (0, Fx.WithinEpsilon)(this._w, xx._w, px) || (0, Fx.WithinEpsilon)(this._x, -xx._x, px) && (0, Fx.WithinEpsilon)(this._y, -xx._y, px) && (0, Fx.WithinEpsilon)(this._z, -xx._z, px) && (0, Fx.WithinEpsilon)(this._w, -xx._w, px))
      }
      clone() {
        return new Nx(this._x, this._y, this._z, this._w)
      }
      iJ(xx) {
        return this._x = xx._x, this._y = xx._y, this._z = xx._z, this._w = xx._w, this._isDirty = !0, this
      }
      Egx(xx, px, gx, Zx) {
        return this._x = xx, this._y = px, this._z = gx, this._w = Zx, this._isDirty = !0, this
      }
      set(xx, px, gx, Zx) {
        return this.Egx(xx, px, gx, Zx)
      }
      dgx(xx) {
        return this.Egx(xx, xx, xx, xx)
      }
      add(xx) {
        return new Nx(this._x + xx._x, this._y + xx._y, this._z + xx._z, this._w + xx._w)
      }
      addInPlace(xx) {
        return this._x += xx._x, this._y += xx._y, this._z += xx._z, this._w += xx._w, this._isDirty = !0, this
      }
      addToRef(xx, px) {
        return px._x = this._x + xx._x, px._y = this._y + xx._y, px._z = this._z + xx._z, px._w = this._w + xx._w, px._isDirty = !0, px
      }
      addInPlaceFromFloats(xx, px, gx, Zx) {
        return this._x += xx, this._y += px, this._z += gx, this._w += Zx, this._isDirty = !0, this
      }
      subtractToRef(xx, px) {
        return px._x = this._x - xx._x, px._y = this._y - xx._y, px._z = this._z - xx._z, px._w = this._w - xx._w, px._isDirty = !0, px
      }
      subtractFromFloats(xx, px, gx, Zx) {
        return this.subtractFromFloatsToRef(xx, px, gx, Zx, new Nx)
      }
      subtractFromFloatsToRef(xx, px, gx, Zx, Px) {
        return Px._x = this._x - xx, Px._y = this._y - px, Px._z = this._z - gx, Px._w = this._w - Zx, Px._isDirty = !0, Px
      }
      subtract(xx) {
        return new Nx(this._x - xx._x, this._y - xx._y, this._z - xx._z, this._w - xx._w)
      }
      wzx(xx) {
        return this._x -= xx._x, this._y -= xx._y, this._z -= xx._z, this._w -= xx._w, this._isDirty = !0, this
      }
      scale(xx) {
        return new Nx(this._x * xx, this._y * xx, this._z * xx, this._w * xx)
      }
      scaleToRef(xx, px) {
        return px._x = this._x * xx, px._y = this._y * xx, px._z = this._z * xx, px._w = this._w * xx, px._isDirty = !0, px
      }
      scaleInPlace(xx) {
        return this._x *= xx, this._y *= xx, this._z *= xx, this._w *= xx, this._isDirty = !0, this
      }
      scaleAndAddToRef(xx, px) {
        return px._x += this._x * xx, px._y += this._y * xx, px._z += this._z * xx, px._w += this._w * xx, px._isDirty = !0, px
      }
      multiply(xx) {
        const px = new Nx(0, 0, 0, 1);
        return this.multiplyToRef(xx, px), px
      }
      multiplyToRef(xx, px) {
        const gx = this._x * xx._w + this._y * xx._z - this._z * xx._y + this._w * xx._x,
          Zx = -this._x * xx._z + this._y * xx._w + this._z * xx._x + this._w * xx._y,
          Px = this._x * xx._y - this._y * xx._x + this._z * xx._w + this._w * xx._z,
          Ux = -this._x * xx._x - this._y * xx._y - this._z * xx._z + this._w * xx._w;
        return px.Egx(gx, Zx, Px, Ux), px
      }
      multiplyInPlace(xx) {
        return this.multiplyToRef(xx, this)
      }
      multiplyByFloats(xx, px, gx, Zx) {
        return this._x *= xx, this._y *= px, this._z *= gx, this._w *= Zx, this._isDirty = !0, this
      }
      divide(xx) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(xx, px) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideInPlace(xx) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      minimizeInPlace() {
        throw new ReferenceError("Can not minimize a quaternion")
      }
      minimizeInPlaceFromFloats() {
        throw new ReferenceError("Can not minimize a quaternion")
      }
      maximizeInPlace() {
        throw new ReferenceError("Can not maximize a quaternion")
      }
      maximizeInPlaceFromFloats() {
        throw new ReferenceError("Can not maximize a quaternion")
      }
      kI() {
        return this.negateToRef(new Nx)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(xx) {
        return xx._x = -this._x, xx._y = -this._y, xx._z = -this._z, xx._w = -this._w, xx._isDirty = !0, xx
      }
      rzx(xx, px, gx, Zx) {
        return this._x === xx && this._y === px && this._z === gx && this._w === Zx
      }
      floorToRef(xx) {
        throw new ReferenceError("Can not floor a quaternion")
      }
      floor() {
        throw new ReferenceError("Can not floor a quaternion")
      }
      fractToRef(xx) {
        throw new ReferenceError("Can not fract a quaternion")
      }
      fract() {
        throw new ReferenceError("Can not fract a quaternion")
      }
      conjugateToRef(xx) {
        return xx.Egx(-this._x, -this._y, -this._z, this._w), xx
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new Nx(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const xx = this.conjugate(),
          px = this.lengthSquared();
        return 0 == px || 1 == px || xx.scaleInPlace(1 / px), xx
      }
      invertInPlace() {
        this.conjugateInPlace();
        const xx = this.lengthSquared();
        return 0 == xx || 1 == xx || this.scaleInPlace(1 / xx), this
      }
      lengthSquared() {
        return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
      }
      length() {
        return Math.sqrt(this.lengthSquared())
      }
      normalize() {
        return this.normalizeFromLength(this.length())
      }
      normalizeFromLength(xx) {
        return 0 === xx || 1 === xx ? this : this.scaleInPlace(1 / xx)
      }
      normalizeToNew() {
        const xx = new Nx(0, 0, 0, 1);
        return this.normalizeToRef(xx), xx
      }
      normalizeToRef(xx) {
        const px = this.length();
        return 0 === px || 1 === px ? xx.Egx(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / px, xx)
      }
      toEulerAngles() {
        const xx = ax.Zero();
        return this.toEulerAnglesToRef(xx), xx
      }
      toEulerAnglesToRef(xx) {
        const px = this._z,
          gx = this._x,
          Zx = this._y,
          Px = this._w,
          Ux = Zx * px - gx * Px,
          bx = .4999999;
        if (Ux < -bx) xx._y = 2 * Math.atan2(Zx, Px), xx._x = Math.PI / 2, xx._z = 0, xx._isDirty = !0;
        else if (Ux > bx) xx._y = 2 * Math.atan2(Zx, Px), xx._x = -Math.PI / 2, xx._z = 0, xx._isDirty = !0;
        else {
          const bx = Px * Px,
            Fx = px * px,
            fx = gx * gx,
            zx = Zx * Zx;
          xx._z = Math.atan2(2 * (gx * Zx + px * Px), -Fx - fx + zx + bx), xx._x = Math.asin(-2 * Ux), xx._y = Math.atan2(2 * (px * gx + Zx * Px), Fx - fx - zx + bx), xx._isDirty = !0
        }
        return xx
      }
      toAlphaBetaGammaToRef(xx) {
        const px = this._z,
          gx = this._x,
          Zx = this._y,
          Px = this._w,
          Ux = Math.sqrt(gx * gx + Zx * Zx),
          bx = Math.sqrt(px * px + Px * Px),
          Fx = 2 * Math.atan2(Ux, bx),
          fx = 2 * Math.atan2(px, Px),
          zx = 2 * Math.atan2(Zx, gx),
          kx = (fx + zx) / 2,
          sx = (fx - zx) / 2;
        return xx.set(sx, Fx, kx), xx
      }
      toRotationMatrix(xx) {
        return lx.FromQuaternionToRef(this, xx), xx
      }
      fromRotationMatrix(xx) {
        return Nx.FromRotationMatrixToRef(xx, this), this
      }
      dot(xx) {
        return this._x * xx._x + this._y * xx._y + this._z * xx._z + this._w * xx._w
      }
      toAxisAngle() {
        const xx = ax.Zero();
        return {
          axis: xx,
          angle: this.toAxisAngleToRef(xx)
        }
      }
      toAxisAngleToRef(xx) {
        let px;
        const gx = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          Zx = this._w;
        return gx > 0 ? (px = 2 * Math.atan2(gx, Zx), xx.set(this._x / gx, this._y / gx, this._z / gx)) : (px = 0, xx.set(1, 0, 0)), px
      }
      static FromRotationMatrix(xx) {
        const px = new Nx;
        return Nx.FromRotationMatrixToRef(xx, px), px
      }
      static FromRotationMatrixToRef(xx, px) {
        const gx = xx.m,
          Zx = gx[0],
          Px = gx[4],
          Ux = gx[8],
          bx = gx[1],
          Fx = gx[5],
          fx = gx[9],
          zx = gx[2],
          kx = gx[6],
          sx = gx[10],
          ax = Zx + Fx + sx;
        let wx;
        return ax > 0 ? (wx = .5 / Math.sqrt(ax + 1), px._w = .25 / wx, px._x = (kx - fx) * wx, px._y = (Ux - zx) * wx, px._z = (bx - Px) * wx, px._isDirty = !0) : Zx > Fx && Zx > sx ? (wx = 2 * Math.sqrt(1 + Zx - Fx - sx), px._w = (kx - fx) / wx, px._x = .25 * wx, px._y = (Px + bx) / wx, px._z = (Ux + zx) / wx, px._isDirty = !0) : Fx > sx ? (wx = 2 * Math.sqrt(1 + Fx - Zx - sx), px._w = (Ux - zx) / wx, px._x = (Px + bx) / wx, px._y = .25 * wx, px._z = (fx + kx) / wx, px._isDirty = !0) : (wx = 2 * Math.sqrt(1 + sx - Zx - Fx), px._w = (bx - Px) / wx, px._x = (Ux + zx) / wx, px._y = (fx + kx) / wx, px._z = .25 * wx, px._isDirty = !0), px
      }
      static Dot(xx, px) {
        return xx._x * px._x + xx._y * px._y + xx._z * px._z + xx._w * px._w
      }
      static AreClose(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const Zx = Nx.Dot(xx, px);
        return 1 - Zx * Zx <= gx
      }
      static SmoothToRef(xx, px, gx, Zx, Px) {
        let Ux = 0 === Zx ? 1 : gx / Zx;
        return Ux = (0, Fx.Clamp)(Ux, 0, 1), Nx.SlerpToRef(xx, px, Ux, Px), Px
      }
      static Zero() {
        return new Nx(0, 0, 0, 0)
      }
      static Inverse(xx) {
        return new Nx(-xx._x, -xx._y, -xx._z, xx._w)
      }
      static InverseToRef(xx, px) {
        return px.set(-xx._x, -xx._y, -xx._z, xx._w), px
      }
      static Identity() {
        return new Nx(0, 0, 0, 1)
      }
      static IsIdentity(xx) {
        return xx && 0 === xx._x && 0 === xx._y && 0 === xx._z && 1 === xx._w
      }
      static RotationAxis(xx, px) {
        return Nx.RotationAxisToRef(xx, px, new Nx)
      }
      static RotationAxisToRef(xx, px, gx) {
        gx._w = Math.cos(px / 2);
        const Zx = Math.sin(px / 2) / xx.length();
        return gx._x = xx._x * Zx, gx._y = xx._y * Zx, gx._z = xx._z * Zx, gx._isDirty = !0, gx
      }
      static FromArray(xx, px) {
        return px || (px = 0), new Nx(xx[px], xx[px + 1], xx[px + 2], xx[px + 3])
      }
      static FromArrayToRef(xx, px, gx) {
        return gx._x = xx[px], gx._y = xx[px + 1], gx._z = xx[px + 2], gx._w = xx[px + 3], gx._isDirty = !0, gx
      }
      static FromFloatsToRef(xx, px, gx, Zx, Px) {
        return Px.Egx(xx, px, gx, Zx), Px
      }
      static FromEulerAngles(xx, px, gx) {
        const Zx = new Nx;
        return Nx.RotationYawPitchRollToRef(px, xx, gx, Zx), Zx
      }
      static FromEulerAnglesToRef(xx, px, gx, Zx) {
        return Nx.RotationYawPitchRollToRef(px, xx, gx, Zx), Zx
      }
      static FromEulerVector(xx) {
        const px = new Nx;
        return Nx.RotationYawPitchRollToRef(xx._y, xx._x, xx._z, px), px
      }
      static FromEulerVectorToRef(xx, px) {
        return Nx.RotationYawPitchRollToRef(xx._y, xx._x, xx._z, px), px
      }
      static FromUnitVectorsToRef(xx, px, gx) {
        let Px = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zx.e;
        const Ux = ax.Dot(xx, px) + 1;
        return Ux < Px ? Math.abs(xx.x) > Math.abs(xx.z) ? gx.set(-xx.y, xx.x, 0, 0) : gx.set(0, -xx.z, xx.y, 0) : (ax.CrossToRef(xx, px, cx.rN[0]), gx.set(cx.rN[0].x, cx.rN[0].y, cx.rN[0].z, Ux)), gx.normalize()
      }
      static RotationYawPitchRoll(xx, px, gx) {
        const Zx = new Nx;
        return Nx.RotationYawPitchRollToRef(xx, px, gx, Zx), Zx
      }
      static RotationYawPitchRollToRef(xx, px, gx, Zx) {
        const Px = .5 * gx,
          Ux = .5 * px,
          bx = .5 * xx,
          Fx = Math.sin(Px),
          fx = Math.cos(Px),
          zx = Math.sin(Ux),
          kx = Math.cos(Ux),
          sx = Math.sin(bx),
          ax = Math.cos(bx);
        return Zx._x = ax * zx * fx + sx * kx * Fx, Zx._y = sx * kx * fx - ax * zx * Fx, Zx._z = ax * kx * Fx - sx * zx * fx, Zx._w = ax * kx * fx + sx * zx * Fx, Zx._isDirty = !0, Zx
      }
      static RotationAlphaBetaGamma(xx, px, gx) {
        const Zx = new Nx;
        return Nx.RotationAlphaBetaGammaToRef(xx, px, gx, Zx), Zx
      }
      static RotationAlphaBetaGammaToRef(xx, px, gx, Zx) {
        const Px = .5 * (gx + xx),
          Ux = .5 * (gx - xx),
          bx = .5 * px;
        return Zx._x = Math.cos(Ux) * Math.sin(bx), Zx._y = Math.sin(Ux) * Math.sin(bx), Zx._z = Math.sin(Px) * Math.cos(bx), Zx._w = Math.cos(Px) * Math.cos(bx), Zx._isDirty = !0, Zx
      }
      static RotationQuaternionFromAxis(xx, px, gx) {
        const Zx = new Nx(0, 0, 0, 0);
        return Nx.RotationQuaternionFromAxisToRef(xx, px, gx, Zx), Zx
      }
      static RotationQuaternionFromAxisToRef(xx, px, gx, Zx) {
        const Px = Ix.Matrix[0];
        return xx = xx.normalizeToRef(Ix.rN[0]), px = px.normalizeToRef(Ix.rN[1]), gx = gx.normalizeToRef(Ix.rN[2]), lx.FromXYZAxesToRef(xx, px, gx, Px), Nx.FromRotationMatrixToRef(Px, Zx), Zx
      }
      static FromLookDirectionLH(xx, px) {
        const gx = new Nx;
        return Nx.FromLookDirectionLHToRef(xx, px, gx), gx
      }
      static FromLookDirectionLHToRef(xx, px, gx) {
        const Zx = Ix.Matrix[0];
        return lx.LookDirectionLHToRef(xx, px, Zx), Nx.FromRotationMatrixToRef(Zx, gx), gx
      }
      static FromLookDirectionRH(xx, px) {
        const gx = new Nx;
        return Nx.FromLookDirectionRHToRef(xx, px, gx), gx
      }
      static FromLookDirectionRHToRef(xx, px, gx) {
        const Zx = Ix.Matrix[0];
        return lx.LookDirectionRHToRef(xx, px, Zx), Nx.FromRotationMatrixToRef(Zx, gx)
      }
      static Slerp(xx, px, gx) {
        const Zx = Nx.Identity();
        return Nx.SlerpToRef(xx, px, gx, Zx), Zx
      }
      static SlerpToRef(xx, px, gx, Zx) {
        let Px, Ux, bx = xx._x * px._x + xx._y * px._y + xx._z * px._z + xx._w * px._w,
          Fx = !1;
        if (bx < 0 && (Fx = !0, bx = -bx), bx > .999999) Ux = 1 - gx, Px = Fx ? -gx : gx;
        else {
          const xx = Math.acos(bx),
            px = 1 / Math.sin(xx);
          Ux = Math.sin((1 - gx) * xx) * px, Px = Fx ? -Math.sin(gx * xx) * px : Math.sin(gx * xx) * px
        }
        return Zx._x = Ux * xx._x + Px * px._x, Zx._y = Ux * xx._y + Px * px._y, Zx._z = Ux * xx._z + Px * px._z, Zx._w = Ux * xx._w + Px * px._w, Zx._isDirty = !0, Zx
      }
      static Hermite(xx, px, gx, Zx, Px) {
        const Ux = Px * Px,
          bx = Px * Ux,
          Fx = 2 * bx - 3 * Ux + 1,
          fx = -2 * bx + 3 * Ux,
          zx = bx - 2 * Ux + Px,
          kx = bx - Ux,
          sx = xx._x * Fx + gx._x * fx + px._x * zx + Zx._x * kx,
          ax = xx._y * Fx + gx._y * fx + px._y * zx + Zx._y * kx,
          wx = xx._z * Fx + gx._z * fx + px._z * zx + Zx._z * kx,
          lx = xx._w * Fx + gx._w * fx + px._w * zx + Zx._w * kx;
        return new Nx(sx, ax, wx, lx)
      }
      static Hermite1stDerivative(xx, px, gx, Zx, Px) {
        const Ux = new Nx;
        return this.Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux), Ux
      }
      static Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux) {
        const bx = Px * Px;
        return Ux._x = 6 * (bx - Px) * xx._x + (3 * bx - 4 * Px + 1) * px._x + 6 * (-bx + Px) * gx._x + (3 * bx - 2 * Px) * Zx._x, Ux._y = 6 * (bx - Px) * xx._y + (3 * bx - 4 * Px + 1) * px._y + 6 * (-bx + Px) * gx._y + (3 * bx - 2 * Px) * Zx._y, Ux._z = 6 * (bx - Px) * xx._z + (3 * bx - 4 * Px + 1) * px._z + 6 * (-bx + Px) * gx._z + (3 * bx - 2 * Px) * Zx._z, Ux._w = 6 * (bx - Px) * xx._w + (3 * bx - 4 * Px + 1) * px._w + 6 * (-bx + Px) * gx._w + (3 * bx - 2 * Px) * Zx._w, Ux._isDirty = !0, Ux
      }
      static Normalize(xx) {
        const px = Nx.Zero();
        return Nx.NormalizeToRef(xx, px), px
      }
      static NormalizeToRef(xx, px) {
        return xx.normalizeToRef(px), px
      }
      static Clamp(xx, px, gx) {
        const Zx = new Nx;
        return Nx.ClampToRef(xx, px, gx, Zx), Zx
      }
      static ClampToRef(xx, px, gx, Zx) {
        return Zx.Egx((0, Fx.Clamp)(xx.x, px.x, gx.x), (0, Fx.Clamp)(xx.y, px.y, gx.y), (0, Fx.Clamp)(xx.z, px.z, gx.z), (0, Fx.Clamp)(xx.w, px.w, gx.w))
      }
      static Random() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Nx((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
      }
      static RandomToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).Egx((0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px), (0, Fx.RandomRange)(xx, px))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(xx, px) {
        return Math.sqrt(Nx.DistanceSquared(xx, px))
      }
      static DistanceSquared(xx, px) {
        const gx = xx.x - px.x,
          Zx = xx.y - px.y,
          Px = xx.z - px.z,
          Ux = xx.w - px.w;
        return gx * gx + Zx * Zx + Px * Px + Ux * Ux
      }
      static Center(xx, px) {
        return Nx.CenterToRef(xx, px, Nx.Zero())
      }
      static CenterToRef(xx, px, gx) {
        return gx.Egx((xx.x + px.x) / 2, (xx.y + px.y) / 2, (xx.z + px.z) / 2, (xx.w + px.w) / 2)
      }
    }
    Nx._V8PerformanceHack = new Nx(.5, .5, .5, .5);
    class lx {
      static get Use64Bits() {
        return Ux.e.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = fx.l._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Zx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = xx, this._isIdentity3x2 = xx || gx, this._isIdentityDirty = !this._isIdentity && px, this._isIdentity3x2Dirty = !this._isIdentity3x2 && Zx
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, Ux.e.MatrixTrackPrecisionChange && Ux.e.MatrixTrackedMatrices.push(this), this._m = new Ux.e.MatrixCurrentType(16), this.markAsUpdated()
      }
      isIdentity() {
        if (this._isIdentityDirty) {
          this._isIdentityDirty = !1;
          const xx = this._m;
          this._isIdentity = 1 === xx[0] && 0 === xx[1] && 0 === xx[2] && 0 === xx[3] && 0 === xx[4] && 1 === xx[5] && 0 === xx[6] && 0 === xx[7] && 0 === xx[8] && 0 === xx[9] && 1 === xx[10] && 0 === xx[11] && 0 === xx[12] && 0 === xx[13] && 0 === xx[14] && 1 === xx[15]
        }
        return this._isIdentity
      }
      isIdentityAs3x2() {
        return this._isIdentity3x2Dirty && (this._isIdentity3x2Dirty = !1, 1 !== this._m[0] || 1 !== this._m[5] || 1 !== this._m[15] || 0 !== this._m[1] || 0 !== this._m[2] || 0 !== this._m[3] || 0 !== this._m[4] || 0 !== this._m[6] || 0 !== this._m[7] || 0 !== this._m[8] || 0 !== this._m[9] || 0 !== this._m[10] || 0 !== this._m[11] || 0 !== this._m[12] || 0 !== this._m[13] || 0 !== this._m[14] ? this._isIdentity3x2 = !1 : this._isIdentity3x2 = !0), this._isIdentity3x2
      }
      determinant() {
        if (!0 === this._isIdentity) return 1;
        const xx = this._m,
          px = xx[0],
          gx = xx[1],
          Zx = xx[2],
          Px = xx[3],
          Ux = xx[4],
          bx = xx[5],
          Fx = xx[6],
          fx = xx[7],
          zx = xx[8],
          kx = xx[9],
          sx = xx[10],
          ax = xx[11],
          wx = xx[12],
          Nx = xx[13],
          lx = xx[14],
          Ix = xx[15],
          cx = sx * Ix - lx * ax,
          vx = kx * Ix - Nx * ax,
          dx = kx * lx - Nx * sx,
          Yx = zx * Ix - wx * ax,
          qx = zx * lx - sx * wx,
          hx = zx * Nx - wx * kx;
        return px * +(bx * cx - Fx * vx + fx * dx) + gx * -(Ux * cx - Fx * Yx + fx * qx) + Zx * +(Ux * vx - bx * Yx + fx * hx) + Px * -(Ux * dx - bx * qx + Fx * hx)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!xx) return this._m;
        const gx = this._m;
        for (let Zx = 0; Zx < 16; Zx++) xx[px + Zx] = gx[Zx];
        return this
      }
      dbx() {
        return this._m
      }
      ps(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return lx.FromArrayToRef(xx, px, this)
      }
      Egx() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        return lx.FromArrayToRef(px, 0, this)
      }
      set() {
        const xx = this._m;
        for (let px = 0; px < 16; px++) xx[px] = px < 0 || arguments.length <= px ? void 0 : arguments[px];
        return this.markAsUpdated(), this
      }
      dgx(xx) {
        const px = this._m;
        for (let gx = 0; gx < 16; gx++) px[gx] = xx;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return lx.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(xx) {
        const px = new lx;
        return this.addToRef(xx, px), px
      }
      addToRef(xx, px) {
        const gx = this._m,
          Zx = px._m,
          Px = xx.m;
        for (let Ux = 0; Ux < 16; Ux++) Zx[Ux] = gx[Ux] + Px[Ux];
        return px.markAsUpdated(), px
      }
      addToSelf(xx) {
        const px = this._m,
          gx = xx.m;
        return px[0] += gx[0], px[1] += gx[1], px[2] += gx[2], px[3] += gx[3], px[4] += gx[4], px[5] += gx[5], px[6] += gx[6], px[7] += gx[7], px[8] += gx[8], px[9] += gx[9], px[10] += gx[10], px[11] += gx[11], px[12] += gx[12], px[13] += gx[13], px[14] += gx[14], px[15] += gx[15], this.markAsUpdated(), this
      }
      addInPlace(xx) {
        const px = this._m,
          gx = xx.m;
        for (let Zx = 0; Zx < 16; Zx++) px[Zx] += gx[Zx];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const xx = this._m;
        for (let px = 0; px < 16; px++) xx[px] += px < 0 || arguments.length <= px ? void 0 : arguments[px];
        return this.markAsUpdated(), this
      }
      subtract(xx) {
        const px = this._m,
          gx = xx.m;
        for (let Zx = 0; Zx < 16; Zx++) px[Zx] -= gx[Zx];
        return this.markAsUpdated(), this
      }
      subtractToRef(xx, px) {
        const gx = this._m,
          Zx = xx.m,
          Px = px._m;
        for (let Ux = 0; Ux < 16; Ux++) Px[Ux] = gx[Ux] - Zx[Ux];
        return px.markAsUpdated(), px
      }
      wzx(xx) {
        const px = this._m,
          gx = xx.m;
        for (let Zx = 0; Zx < 16; Zx++) px[Zx] -= gx[Zx];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        return this.subtractFromFloatsToRef(...px, new lx)
      }
      subtractFromFloatsToRef() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        const Zx = px.pop(),
          Px = this._m,
          Ux = Zx._m,
          bx = px;
        for (let Fx = 0; Fx < 16; Fx++) Ux[Fx] = Px[Fx] - bx[Fx];
        return Zx.markAsUpdated(), Zx
      }
      invertToRef(xx) {
        return !0 === this._isIdentity ? (lx.IdentityToRef(xx), xx) : ((0, fx.h)(this, xx.dbx()) ? xx.markAsUpdated() : xx.iJ(this), xx)
      }
      addAtIndex(xx, px) {
        return this._m[xx] += px, this.markAsUpdated(), this
      }
      multiplyAtIndex(xx, px) {
        return this._m[xx] *= px, this.markAsUpdated(), this
      }
      setTranslationFromFloats(xx, px, gx) {
        return this._m[12] = xx, this._m[13] = px, this._m[14] = gx, this.markAsUpdated(), this
      }
      addTranslationFromFloats(xx, px, gx) {
        return this._m[12] += xx, this._m[13] += px, this._m[14] += gx, this.markAsUpdated(), this
      }
      setTranslation(xx) {
        return this.setTranslationFromFloats(xx._x, xx._y, xx._z)
      }
      getTranslation() {
        return new ax(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(xx) {
        return xx.x = this._m[12], xx.y = this._m[13], xx.z = this._m[14], xx
      }
      removeRotationAndScaling() {
        const xx = this.m;
        return lx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, xx[12], xx[13], xx[14], xx[15], this), this._updateIdentityStatus(0 === xx[12] && 0 === xx[13] && 0 === xx[14] && 1 === xx[15]), this
      }
      iJ(xx) {
        xx.copyToArray(this._m);
        const px = xx;
        return this.updateFlag = px.updateFlag, this._updateIdentityStatus(px._isIdentity, px._isIdentityDirty, px._isIdentity3x2, px._isIdentity3x2Dirty), this
      }
      copyToArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, fx.e)(this, xx, px), this
      }
      multiply(xx) {
        const px = new lx;
        return this.multiplyToRef(xx, px), px
      }
      multiplyInPlace(xx) {
        const px = this._m,
          gx = xx.m;
        for (let Zx = 0; Zx < 16; Zx++) px[Zx] *= gx[Zx];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const xx = this._m;
        for (let px = 0; px < 16; px++) xx[px] *= px < 0 || arguments.length <= px ? void 0 : arguments[px];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var xx = arguments.length, px = new Array(xx), gx = 0; gx < xx; gx++) px[gx] = arguments[gx];
        const Zx = px.pop(),
          Px = this._m,
          Ux = Zx._m,
          bx = px;
        for (let Fx = 0; Fx < 16; Fx++) Ux[Fx] = Px[Fx] * bx[Fx];
        return Zx.markAsUpdated(), Zx
      }
      multiplyToRef(xx, px) {
        return this._isIdentity ? (px.iJ(xx), px) : xx._isIdentity ? (px.iJ(this), px) : (this.multiplyToArray(xx, px._m, 0), px.markAsUpdated(), px)
      }
      multiplyToArray(xx, px, gx) {
        return (0, fx.n)(this, xx, px, gx), this
      }
      divide(xx) {
        return this.divideToRef(xx, new lx)
      }
      divideToRef(xx, px) {
        const gx = this._m,
          Zx = xx.m,
          Px = px._m;
        for (let Ux = 0; Ux < 16; Ux++) Px[Ux] = gx[Ux] / Zx[Ux];
        return px.markAsUpdated(), px
      }
      divideInPlace(xx) {
        const px = this._m,
          gx = xx.m;
        for (let Zx = 0; Zx < 16; Zx++) px[Zx] /= gx[Zx];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(xx) {
        const px = this._m,
          gx = xx.m;
        for (let Zx = 0; Zx < 16; Zx++) px[Zx] = Math.min(px[Zx], gx[Zx]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const xx = this._m;
        for (let px = 0; px < 16; px++) xx[px] = Math.min(xx[px], px < 0 || arguments.length <= px ? void 0 : arguments[px]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(xx) {
        const px = this._m,
          gx = xx.m;
        for (let Zx = 0; Zx < 16; Zx++) px[Zx] = Math.max(px[Zx], gx[Zx]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const xx = this._m;
        for (let px = 0; px < 16; px++) xx[px] = Math.max(xx[px], px < 0 || arguments.length <= px ? void 0 : arguments[px]);
        return this.markAsUpdated(), this
      }
      kI() {
        return this.negateToRef(new lx)
      }
      negateInPlace() {
        const xx = this._m;
        for (let px = 0; px < 16; px++) xx[px] = -xx[px];
        return this.markAsUpdated(), this
      }
      negateToRef(xx) {
        const px = this._m,
          gx = xx._m;
        for (let Zx = 0; Zx < 16; Zx++) gx[Zx] = -px[Zx];
        return xx.markAsUpdated(), xx
      }
      equals(xx) {
        const px = xx;
        if (!px) return !1;
        if ((this._isIdentity || px._isIdentity) && !this._isIdentityDirty && !px._isIdentityDirty) return this._isIdentity && px._isIdentity;
        const gx = this.m,
          Zx = px.m;
        return gx[0] === Zx[0] && gx[1] === Zx[1] && gx[2] === Zx[2] && gx[3] === Zx[3] && gx[4] === Zx[4] && gx[5] === Zx[5] && gx[6] === Zx[6] && gx[7] === Zx[7] && gx[8] === Zx[8] && gx[9] === Zx[9] && gx[10] === Zx[10] && gx[11] === Zx[11] && gx[12] === Zx[12] && gx[13] === Zx[13] && gx[14] === Zx[14] && gx[15] === Zx[15]
      }
      equalsWithEpsilon(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gx = this._m,
          Zx = xx.m;
        for (let Px = 0; Px < 16; Px++)
          if (!(0, Fx.WithinEpsilon)(gx[Px], Zx[Px], px)) return !1;
        return !0
      }
      rzx() {
        const xx = this._m;
        for (let px = 0; px < 16; px++)
          if (xx[px] != (px < 0 || arguments.length <= px ? void 0 : arguments[px])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new lx)
      }
      floorToRef(xx) {
        const px = this._m,
          gx = xx._m;
        for (let Zx = 0; Zx < 16; Zx++) gx[Zx] = Math.floor(px[Zx]);
        return xx.markAsUpdated(), xx
      }
      fract() {
        return this.fractToRef(new lx)
      }
      fractToRef(xx) {
        const px = this._m,
          gx = xx._m;
        for (let Zx = 0; Zx < 16; Zx++) gx[Zx] = px[Zx] - Math.floor(px[Zx]);
        return xx.markAsUpdated(), xx
      }
      clone() {
        const xx = new lx;
        return xx.iJ(this), xx
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let xx = kx(this._m[0]);
        for (let px = 1; px < 16; px++) xx = 397 * xx ^ kx(this._m[px]);
        return xx
      }
      decomposeToTransformNode(xx) {
        return xx.rotationQuaternion = xx.rotationQuaternion || new Nx, this.decompose(xx.os, xx.rotationQuaternion, xx.position)
      }
      decompose(xx, px, gx, Zx) {
        let Px = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return gx && gx.dgx(0), xx && xx.dgx(1), px && px.Egx(0, 0, 0, 1), !0;
        const Ux = this._m;
        if (gx && gx.Egx(Ux[12], Ux[13], Ux[14]), (xx = xx || Ix.rN[0]).x = Math.sqrt(Ux[0] * Ux[0] + Ux[1] * Ux[1] + Ux[2] * Ux[2]), xx.y = Math.sqrt(Ux[4] * Ux[4] + Ux[5] * Ux[5] + Ux[6] * Ux[6]), xx.z = Math.sqrt(Ux[8] * Ux[8] + Ux[9] * Ux[9] + Ux[10] * Ux[10]), Zx) {
          const px = (Px ? Zx.absoluteScaling.x : Zx.os.x) < 0 ? -1 : 1,
            gx = (Px ? Zx.absoluteScaling.y : Zx.os.y) < 0 ? -1 : 1,
            Ux = (Px ? Zx.absoluteScaling.z : Zx.os.z) < 0 ? -1 : 1;
          xx.x *= px, xx.y *= gx, xx.z *= Ux
        } else this.determinant() <= 0 && (xx.y *= -1);
        if (0 === xx._x || 0 === xx._y || 0 === xx._z) return px && px.Egx(0, 0, 0, 1), !1;
        if (px) {
          const gx = 1 / xx._x,
            Zx = 1 / xx._y,
            Px = 1 / xx._z;
          lx.FromValuesToRef(Ux[0] * gx, Ux[1] * gx, Ux[2] * gx, 0, Ux[4] * Zx, Ux[5] * Zx, Ux[6] * Zx, 0, Ux[8] * Px, Ux[9] * Px, Ux[10] * Px, 0, 0, 0, 0, 1, Ix.Matrix[0]), Nx.FromRotationMatrixToRef(Ix.Matrix[0], px)
        }
        return !0
      }
      getRow(xx) {
        if (xx < 0 || xx > 3) return null;
        const px = 4 * xx;
        return new wx(this._m[px + 0], this._m[px + 1], this._m[px + 2], this._m[px + 3])
      }
      getRowToRef(xx, px) {
        if (xx >= 0 && xx <= 3) {
          const gx = 4 * xx;
          px.x = this._m[gx + 0], px.y = this._m[gx + 1], px.z = this._m[gx + 2], px.w = this._m[gx + 3]
        }
        return px
      }
      setRow(xx, px) {
        return this.setRowFromFloats(xx, px.x, px.y, px.z, px.w)
      }
      transpose() {
        const xx = new lx;
        return lx.TransposeToRef(this, xx), xx
      }
      transposeToRef(xx) {
        return lx.TransposeToRef(this, xx), xx
      }
      setRowFromFloats(xx, px, gx, Zx, Px) {
        if (xx < 0 || xx > 3) return this;
        const Ux = 4 * xx;
        return this._m[Ux + 0] = px, this._m[Ux + 1] = gx, this._m[Ux + 2] = Zx, this._m[Ux + 3] = Px, this.markAsUpdated(), this
      }
      scale(xx) {
        const px = new lx;
        return this.scaleToRef(xx, px), px
      }
      scaleToRef(xx, px) {
        for (let gx = 0; gx < 16; gx++) px._m[gx] = this._m[gx] * xx;
        return px.markAsUpdated(), px
      }
      scaleAndAddToRef(xx, px) {
        for (let gx = 0; gx < 16; gx++) px._m[gx] += this._m[gx] * xx;
        return px.markAsUpdated(), px
      }
      scaleInPlace(xx) {
        const px = this._m;
        for (let gx = 0; gx < 16; gx++) px[gx] *= xx;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(xx) {
        const px = Ix.Matrix[0];
        this.invertToRef(px), px.transposeToRef(xx);
        const gx = xx._m;
        return lx.FromValuesToRef(gx[0], gx[1], gx[2], 0, gx[4], gx[5], gx[6], 0, gx[8], gx[9], gx[10], 0, 0, 0, 0, 1, xx), xx
      }
      getRotationMatrix() {
        const xx = new lx;
        return this.getRotationMatrixToRef(xx), xx
      }
      getRotationMatrixToRef(xx) {
        const px = Ix.rN[0];
        if (!this.decompose(px)) return lx.IdentityToRef(xx), xx;
        const gx = this._m,
          Zx = 1 / px._x,
          Px = 1 / px._y,
          Ux = 1 / px._z;
        return lx.FromValuesToRef(gx[0] * Zx, gx[1] * Zx, gx[2] * Zx, 0, gx[4] * Px, gx[5] * Px, gx[6] * Px, 0, gx[8] * Ux, gx[9] * Ux, gx[10] * Ux, 0, 0, 0, 0, 1, xx), xx
      }
      toggleModelMatrixHandInPlace() {
        const xx = this._m;
        return xx[2] *= -1, xx[6] *= -1, xx[8] *= -1, xx[9] *= -1, xx[14] *= -1, this.markAsUpdated(), this
      }
      toggleProjectionMatrixHandInPlace() {
        const xx = this._m;
        return xx[8] *= -1, xx[9] *= -1, xx[10] *= -1, xx[11] *= -1, this.markAsUpdated(), this
      }
      _convertProjectionToHalfZRangeInPlace() {
        return this.multiplyToRef(vx, this), this
      }
      static FromArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const gx = new lx;
        return lx.FromArrayToRef(xx, px, gx), gx
      }
      static FromArrayToRef(xx, px, gx) {
        for (let Zx = 0; Zx < 16; Zx++) gx._m[Zx] = xx[Zx + px];
        return gx.markAsUpdated(), gx
      }
      static FromFloat32ArrayToRefScaled(xx, px, gx, Zx) {
        return Zx._m[0] = xx[0 + px] * gx, Zx._m[1] = xx[1 + px] * gx, Zx._m[2] = xx[2 + px] * gx, Zx._m[3] = xx[3 + px] * gx, Zx._m[4] = xx[4 + px] * gx, Zx._m[5] = xx[5 + px] * gx, Zx._m[6] = xx[6 + px] * gx, Zx._m[7] = xx[7 + px] * gx, Zx._m[8] = xx[8 + px] * gx, Zx._m[9] = xx[9 + px] * gx, Zx._m[10] = xx[10 + px] * gx, Zx._m[11] = xx[11 + px] * gx, Zx._m[12] = xx[12 + px] * gx, Zx._m[13] = xx[13 + px] * gx, Zx._m[14] = xx[14 + px] * gx, Zx._m[15] = xx[15 + px] * gx, Zx.markAsUpdated(), Zx
      }
      static get IdentityReadOnly() {
        return lx._IdentityReadOnly
      }
      static FromValuesToRef(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, lx, Ix) {
        const cx = Ix._m;
        cx[0] = xx, cx[1] = px, cx[2] = gx, cx[3] = Zx, cx[4] = Px, cx[5] = Ux, cx[6] = bx, cx[7] = Fx, cx[8] = fx, cx[9] = zx, cx[10] = kx, cx[11] = sx, cx[12] = ax, cx[13] = wx, cx[14] = Nx, cx[15] = lx, Ix.markAsUpdated()
      }
      static FromValues(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx, sx, ax, wx, Nx, Ix) {
        const cx = new lx,
          vx = cx._m;
        return vx[0] = xx, vx[1] = px, vx[2] = gx, vx[3] = Zx, vx[4] = Px, vx[5] = Ux, vx[6] = bx, vx[7] = Fx, vx[8] = fx, vx[9] = zx, vx[10] = kx, vx[11] = sx, vx[12] = ax, vx[13] = wx, vx[14] = Nx, vx[15] = Ix, cx.markAsUpdated(), cx
      }
      static Compose(xx, px, gx) {
        const Zx = new lx;
        return lx.ComposeToRef(xx, px, gx, Zx), Zx
      }
      static ComposeToRef(xx, px, gx, Zx) {
        const Px = Zx._m,
          Ux = px._x,
          bx = px._y,
          Fx = px._z,
          fx = px._w,
          zx = Ux + Ux,
          kx = bx + bx,
          sx = Fx + Fx,
          ax = Ux * zx,
          wx = Ux * kx,
          Nx = Ux * sx,
          lx = bx * kx,
          Ix = bx * sx,
          cx = Fx * sx,
          vx = fx * zx,
          dx = fx * kx,
          Yx = fx * sx,
          qx = xx._x,
          hx = xx._y,
          nx = xx._z;
        return Px[0] = (1 - (lx + cx)) * qx, Px[1] = (wx + Yx) * qx, Px[2] = (Nx - dx) * qx, Px[3] = 0, Px[4] = (wx - Yx) * hx, Px[5] = (1 - (ax + cx)) * hx, Px[6] = (Ix + vx) * hx, Px[7] = 0, Px[8] = (Nx + dx) * nx, Px[9] = (Ix - vx) * nx, Px[10] = (1 - (ax + lx)) * nx, Px[11] = 0, Px[12] = gx._x, Px[13] = gx._y, Px[14] = gx._z, Px[15] = 1, Zx.markAsUpdated(), Zx
      }
      static Identity() {
        const xx = lx.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return xx._updateIdentityStatus(!0), xx
      }
      static IdentityToRef(xx) {
        return lx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, xx), xx._updateIdentityStatus(!0), xx
      }
      static Zero() {
        const xx = lx.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return xx._updateIdentityStatus(!1), xx
      }
      static RotationX(xx) {
        const px = new lx;
        return lx.RotationXToRef(xx, px), px
      }
      static Invert(xx) {
        const px = new lx;
        return xx.invertToRef(px), px
      }
      static RotationXToRef(xx, px) {
        const gx = Math.sin(xx),
          Zx = Math.cos(xx);
        return lx.FromValuesToRef(1, 0, 0, 0, 0, Zx, gx, 0, 0, -gx, Zx, 0, 0, 0, 0, 1, px), px._updateIdentityStatus(1 === Zx && 0 === gx), px
      }
      static RotationY(xx) {
        const px = new lx;
        return lx.RotationYToRef(xx, px), px
      }
      static RotationYToRef(xx, px) {
        const gx = Math.sin(xx),
          Zx = Math.cos(xx);
        return lx.FromValuesToRef(Zx, 0, -gx, 0, 0, 1, 0, 0, gx, 0, Zx, 0, 0, 0, 0, 1, px), px._updateIdentityStatus(1 === Zx && 0 === gx), px
      }
      static RotationZ(xx) {
        const px = new lx;
        return lx.RotationZToRef(xx, px), px
      }
      static RotationZToRef(xx, px) {
        const gx = Math.sin(xx),
          Zx = Math.cos(xx);
        return lx.FromValuesToRef(Zx, gx, 0, 0, -gx, Zx, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, px), px._updateIdentityStatus(1 === Zx && 0 === gx), px
      }
      static RotationAxis(xx, px) {
        const gx = new lx;
        return lx.RotationAxisToRef(xx, px, gx), gx
      }
      static RotationAxisToRef(xx, px, gx) {
        const Zx = Math.sin(-px),
          Px = Math.cos(-px),
          Ux = 1 - Px;
        xx = xx.normalizeToRef(Ix.rN[0]);
        const bx = gx._m;
        return bx[0] = xx._x * xx._x * Ux + Px, bx[1] = xx._x * xx._y * Ux - xx._z * Zx, bx[2] = xx._x * xx._z * Ux + xx._y * Zx, bx[3] = 0, bx[4] = xx._y * xx._x * Ux + xx._z * Zx, bx[5] = xx._y * xx._y * Ux + Px, bx[6] = xx._y * xx._z * Ux - xx._x * Zx, bx[7] = 0, bx[8] = xx._z * xx._x * Ux - xx._y * Zx, bx[9] = xx._z * xx._y * Ux + xx._x * Zx, bx[10] = xx._z * xx._z * Ux + Px, bx[11] = 0, bx[12] = 0, bx[13] = 0, bx[14] = 0, bx[15] = 1, gx.markAsUpdated(), gx
      }
      static RotationAlignToRef(xx, px, gx) {
        let Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const Ux = ax.Dot(px, xx),
          bx = gx._m;
        if (Ux < -1 + Zx.e) bx[0] = -1, bx[1] = 0, bx[2] = 0, bx[3] = 0, bx[4] = 0, bx[5] = Px ? 1 : -1, bx[6] = 0, bx[7] = 0, bx[8] = 0, bx[9] = 0, bx[10] = Px ? -1 : 1, bx[11] = 0;
        else {
          const gx = ax.Cross(px, xx),
            Zx = 1 / (1 + Ux);
          bx[0] = gx._x * gx._x * Zx + Ux, bx[1] = gx._y * gx._x * Zx - gx._z, bx[2] = gx._z * gx._x * Zx + gx._y, bx[3] = 0, bx[4] = gx._x * gx._y * Zx + gx._z, bx[5] = gx._y * gx._y * Zx + Ux, bx[6] = gx._z * gx._y * Zx - gx._x, bx[7] = 0, bx[8] = gx._x * gx._z * Zx - gx._y, bx[9] = gx._y * gx._z * Zx + gx._x, bx[10] = gx._z * gx._z * Zx + Ux, bx[11] = 0
        }
        return bx[12] = 0, bx[13] = 0, bx[14] = 0, bx[15] = 1, gx.markAsUpdated(), gx
      }
      static RotationYawPitchRoll(xx, px, gx) {
        const Zx = new lx;
        return lx.RotationYawPitchRollToRef(xx, px, gx, Zx), Zx
      }
      static RotationYawPitchRollToRef(xx, px, gx, Zx) {
        return Nx.RotationYawPitchRollToRef(xx, px, gx, Ix.Quaternion[0]), Ix.Quaternion[0].toRotationMatrix(Zx), Zx
      }
      static Scaling(xx, px, gx) {
        const Zx = new lx;
        return lx.ScalingToRef(xx, px, gx, Zx), Zx
      }
      static ScalingToRef(xx, px, gx, Zx) {
        return lx.FromValuesToRef(xx, 0, 0, 0, 0, px, 0, 0, 0, 0, gx, 0, 0, 0, 0, 1, Zx), Zx._updateIdentityStatus(1 === xx && 1 === px && 1 === gx), Zx
      }
      static Translation(xx, px, gx) {
        const Zx = new lx;
        return lx.TranslationToRef(xx, px, gx, Zx), Zx
      }
      static TranslationToRef(xx, px, gx, Zx) {
        return lx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, xx, px, gx, 1, Zx), Zx._updateIdentityStatus(0 === xx && 0 === px && 0 === gx), Zx
      }
      static Lerp(xx, px, gx) {
        const Zx = new lx;
        return lx.LerpToRef(xx, px, gx, Zx), Zx
      }
      static LerpToRef(xx, px, gx, Zx) {
        const Px = Zx._m,
          Ux = xx.m,
          bx = px.m;
        for (let Fx = 0; Fx < 16; Fx++) Px[Fx] = Ux[Fx] * (1 - gx) + bx[Fx] * gx;
        return Zx.markAsUpdated(), Zx
      }
      static DecomposeLerp(xx, px, gx) {
        const Zx = new lx;
        return lx.DecomposeLerpToRef(xx, px, gx, Zx), Zx
      }
      static DecomposeLerpToRef(xx, px, gx, Zx) {
        const Px = Ix.rN[0],
          Ux = Ix.Quaternion[0],
          bx = Ix.rN[1];
        xx.decompose(Px, Ux, bx);
        const Fx = Ix.rN[2],
          fx = Ix.Quaternion[1],
          zx = Ix.rN[3];
        px.decompose(Fx, fx, zx);
        const kx = Ix.rN[4];
        ax.LerpToRef(Px, Fx, gx, kx);
        const sx = Ix.Quaternion[2];
        Nx.SlerpToRef(Ux, fx, gx, sx);
        const wx = Ix.rN[5];
        return ax.LerpToRef(bx, zx, gx, wx), lx.ComposeToRef(kx, sx, wx, Zx), Zx
      }
      static LookAtLH(xx, px, gx) {
        const Zx = new lx;
        return lx.LookAtLHToRef(xx, px, gx, Zx), Zx
      }
      static LookAtLHToRef(xx, px, gx, Zx) {
        const Px = Ix.rN[0],
          Ux = Ix.rN[1],
          bx = Ix.rN[2];
        px.subtractToRef(xx, bx), bx.normalize(), ax.CrossToRef(gx, bx, Px);
        const Fx = Px.lengthSquared();
        0 === Fx ? Px.x = 1 : Px.normalizeFromLength(Math.sqrt(Fx)), ax.CrossToRef(bx, Px, Ux), Ux.normalize();
        const fx = -ax.Dot(Px, xx),
          zx = -ax.Dot(Ux, xx),
          kx = -ax.Dot(bx, xx);
        return lx.FromValuesToRef(Px._x, Ux._x, bx._x, 0, Px._y, Ux._y, bx._y, 0, Px._z, Ux._z, bx._z, 0, fx, zx, kx, 1, Zx), Zx
      }
      static LookAtRH(xx, px, gx) {
        const Zx = new lx;
        return lx.LookAtRHToRef(xx, px, gx, Zx), Zx
      }
      static LookAtRHToRef(xx, px, gx, Zx) {
        const Px = Ix.rN[0],
          Ux = Ix.rN[1],
          bx = Ix.rN[2];
        xx.subtractToRef(px, bx), bx.normalize(), ax.CrossToRef(gx, bx, Px);
        const Fx = Px.lengthSquared();
        0 === Fx ? Px.x = 1 : Px.normalizeFromLength(Math.sqrt(Fx)), ax.CrossToRef(bx, Px, Ux), Ux.normalize();
        const fx = -ax.Dot(Px, xx),
          zx = -ax.Dot(Ux, xx),
          kx = -ax.Dot(bx, xx);
        return lx.FromValuesToRef(Px._x, Ux._x, bx._x, 0, Px._y, Ux._y, bx._y, 0, Px._z, Ux._z, bx._z, 0, fx, zx, kx, 1, Zx), Zx
      }
      static LookDirectionLH(xx, px) {
        const gx = new lx;
        return lx.LookDirectionLHToRef(xx, px, gx), gx
      }
      static LookDirectionLHToRef(xx, px, gx) {
        const Zx = Ix.rN[0];
        Zx.iJ(xx), Zx.scaleInPlace(-1);
        const Px = Ix.rN[1];
        return ax.CrossToRef(px, Zx, Px), lx.FromValuesToRef(Px._x, Px._y, Px._z, 0, px._x, px._y, px._z, 0, Zx._x, Zx._y, Zx._z, 0, 0, 0, 0, 1, gx), gx
      }
      static LookDirectionRH(xx, px) {
        const gx = new lx;
        return lx.LookDirectionRHToRef(xx, px, gx), gx
      }
      static LookDirectionRHToRef(xx, px, gx) {
        const Zx = Ix.rN[2];
        return ax.CrossToRef(px, xx, Zx), lx.FromValuesToRef(Zx._x, Zx._y, Zx._z, 0, px._x, px._y, px._z, 0, xx._x, xx._y, xx._z, 0, 0, 0, 0, 1, gx), gx
      }
      static OrthoLH(xx, px, gx, Zx, Px) {
        const Ux = new lx;
        return lx.OrthoLHToRef(xx, px, gx, Zx, Ux, Px), Ux
      }
      static OrthoLHToRef(xx, px, gx, Zx, Px, Ux) {
        const bx = 2 / xx,
          Fx = 2 / px,
          fx = 2 / (Zx - gx),
          zx = -(Zx + gx) / (Zx - gx);
        return lx.FromValuesToRef(bx, 0, 0, 0, 0, Fx, 0, 0, 0, 0, fx, 0, 0, 0, zx, 1, Px), Ux && Px.multiplyToRef(vx, Px), Px._updateIdentityStatus(1 === bx && 1 === Fx && 1 === fx && 0 === zx), Px
      }
      static OrthoOffCenterLH(xx, px, gx, Zx, Px, Ux, bx) {
        const Fx = new lx;
        return lx.OrthoOffCenterLHToRef(xx, px, gx, Zx, Px, Ux, Fx, bx), Fx
      }
      static OrthoOffCenterLHToRef(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        const fx = 2 / (px - xx),
          zx = 2 / (Zx - gx),
          kx = 2 / (Ux - Px),
          sx = -(Ux + Px) / (Ux - Px),
          ax = (xx + px) / (xx - px),
          wx = (Zx + gx) / (gx - Zx);
        return lx.FromValuesToRef(fx, 0, 0, 0, 0, zx, 0, 0, 0, 0, kx, 0, ax, wx, sx, 1, bx), Fx && bx.multiplyToRef(vx, bx), bx.markAsUpdated(), bx
      }
      static ObliqueOffCenterLHToRef(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
        const sx = -bx * Math.cos(Fx),
          ax = -bx * Math.sin(Fx);
        return lx.TranslationToRef(0, 0, -fx, Ix.Matrix[1]), lx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, sx, ax, 1, 0, 0, 0, 0, 1, Ix.Matrix[0]), Ix.Matrix[1].multiplyToRef(Ix.Matrix[0], Ix.Matrix[0]), lx.TranslationToRef(0, 0, fx, Ix.Matrix[1]), Ix.Matrix[0].multiplyToRef(Ix.Matrix[1], Ix.Matrix[0]), lx.OrthoOffCenterLHToRef(xx, px, gx, Zx, Px, Ux, zx, kx), Ix.Matrix[0].multiplyToRef(zx, zx), zx
      }
      static OrthoOffCenterRH(xx, px, gx, Zx, Px, Ux, bx) {
        const Fx = new lx;
        return lx.OrthoOffCenterRHToRef(xx, px, gx, Zx, Px, Ux, Fx, bx), Fx
      }
      static OrthoOffCenterRHToRef(xx, px, gx, Zx, Px, Ux, bx, Fx) {
        return lx.OrthoOffCenterLHToRef(xx, px, gx, Zx, Px, Ux, bx, Fx), bx._m[10] *= -1, bx
      }
      static ObliqueOffCenterRHToRef(xx, px, gx, Zx, Px, Ux, bx, Fx, fx, zx, kx) {
        const sx = bx * Math.cos(Fx),
          ax = bx * Math.sin(Fx);
        return lx.TranslationToRef(0, 0, fx, Ix.Matrix[1]), lx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, sx, ax, 1, 0, 0, 0, 0, 1, Ix.Matrix[0]), Ix.Matrix[1].multiplyToRef(Ix.Matrix[0], Ix.Matrix[0]), lx.TranslationToRef(0, 0, -fx, Ix.Matrix[1]), Ix.Matrix[0].multiplyToRef(Ix.Matrix[1], Ix.Matrix[0]), lx.OrthoOffCenterRHToRef(xx, px, gx, Zx, Px, Ux, zx, kx), Ix.Matrix[0].multiplyToRef(zx, zx), zx
      }
      static PerspectiveLH(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const bx = new lx,
          Fx = 2 * gx / xx,
          fx = 2 * gx / px,
          zx = (Zx + gx) / (Zx - gx),
          kx = -2 * Zx * gx / (Zx - gx),
          sx = Math.tan(Ux);
        return lx.FromValuesToRef(Fx, 0, 0, 0, 0, fx, 0, sx, 0, 0, zx, 1, 0, 0, kx, 0, bx), Px && bx.multiplyToRef(vx, bx), bx._updateIdentityStatus(!1), bx
      }
      static PerspectiveFovLH(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Fx = new lx;
        return lx.PerspectiveFovLHToRef(xx, px, gx, Zx, Fx, !0, Px, Ux, bx), Fx
      }
      static PerspectiveFovLHToRef(xx, px, gx, Zx, Px) {
        let Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bx = arguments.length > 6 ? arguments[6] : void 0,
          Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const zx = gx,
          kx = Zx,
          sx = 1 / Math.tan(.5 * xx),
          ax = Ux ? sx / px : sx,
          wx = Ux ? sx : sx * px,
          Nx = fx && 0 === zx ? -1 : 0 !== kx ? (kx + zx) / (kx - zx) : 1,
          Ix = fx && 0 === zx ? 2 * kx : 0 !== kx ? -2 * kx * zx / (kx - zx) : -2 * zx,
          cx = Math.tan(Fx);
        return lx.FromValuesToRef(ax, 0, 0, 0, 0, wx, 0, cx, 0, 0, Nx, 1, 0, 0, Ix, 0, Px), bx && Px.multiplyToRef(vx, Px), Px._updateIdentityStatus(!1), Px
      }
      static PerspectiveFovReverseLHToRef(xx, px, gx, Zx, Px) {
        let Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bx = arguments.length > 6 ? arguments[6] : void 0,
          Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const fx = 1 / Math.tan(.5 * xx),
          zx = Ux ? fx / px : fx,
          kx = Ux ? fx : fx * px,
          sx = Math.tan(Fx);
        return lx.FromValuesToRef(zx, 0, 0, 0, 0, kx, 0, sx, 0, 0, -gx, 1, 0, 0, 1, 0, Px), bx && Px.multiplyToRef(vx, Px), Px._updateIdentityStatus(!1), Px
      }
      static PerspectiveFovRH(xx, px, gx, Zx, Px) {
        let Ux = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          bx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Fx = new lx;
        return lx.PerspectiveFovRHToRef(xx, px, gx, Zx, Fx, !0, Px, Ux, bx), Fx
      }
      static PerspectiveFovRHToRef(xx, px, gx, Zx, Px) {
        let Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bx = arguments.length > 6 ? arguments[6] : void 0,
          Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          fx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const zx = gx,
          kx = Zx,
          sx = 1 / Math.tan(.5 * xx),
          ax = Ux ? sx / px : sx,
          wx = Ux ? sx : sx * px,
          Nx = fx && 0 === zx ? 1 : 0 !== kx ? -(kx + zx) / (kx - zx) : -1,
          Ix = fx && 0 === zx ? 2 * kx : 0 !== kx ? -2 * kx * zx / (kx - zx) : -2 * zx,
          cx = Math.tan(Fx);
        return lx.FromValuesToRef(ax, 0, 0, 0, 0, wx, 0, cx, 0, 0, Nx, -1, 0, 0, Ix, 0, Px), bx && Px.multiplyToRef(vx, Px), Px._updateIdentityStatus(!1), Px
      }
      static PerspectiveFovReverseRHToRef(xx, px, gx, Zx, Px) {
        let Ux = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          bx = arguments.length > 6 ? arguments[6] : void 0,
          Fx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const fx = 1 / Math.tan(.5 * xx),
          zx = Ux ? fx / px : fx,
          kx = Ux ? fx : fx * px,
          sx = Math.tan(Fx);
        return lx.FromValuesToRef(zx, 0, 0, 0, 0, kx, 0, sx, 0, 0, -gx, -1, 0, 0, -1, 0, Px), bx && Px.multiplyToRef(vx, Px), Px._updateIdentityStatus(!1), Px
      }
      static GetFinalMatrix(xx, px, gx, Zx, Px, Ux) {
        const bx = xx.width,
          Fx = xx.height,
          fx = xx.x,
          zx = xx.y,
          kx = lx.FromValues(bx / 2, 0, 0, 0, 0, -Fx / 2, 0, 0, 0, 0, Ux - Px, 0, fx + bx / 2, Fx / 2 + zx, Px, 1),
          sx = new lx;
        return px.multiplyToRef(gx, sx), sx.multiplyToRef(Zx, sx), sx.multiplyToRef(kx, sx)
      }
      static GetAsMatrix2x2(xx) {
        const px = xx.m,
          gx = [px[0], px[1], px[4], px[5]];
        return Ux.e.MatrixUse64Bits ? gx : new Float32Array(gx)
      }
      static GetAsMatrix3x3(xx) {
        const px = xx.m,
          gx = [px[0], px[1], px[2], px[4], px[5], px[6], px[8], px[9], px[10]];
        return Ux.e.MatrixUse64Bits ? gx : new Float32Array(gx)
      }
      static Transpose(xx) {
        const px = new lx;
        return lx.TransposeToRef(xx, px), px
      }
      static TransposeToRef(xx, px) {
        const gx = xx.m,
          Zx = gx[0],
          Px = gx[4],
          Ux = gx[8],
          bx = gx[12],
          Fx = gx[1],
          fx = gx[5],
          zx = gx[9],
          kx = gx[13],
          sx = gx[2],
          ax = gx[6],
          wx = gx[10],
          Nx = gx[14],
          lx = gx[3],
          Ix = gx[7],
          cx = gx[11],
          vx = gx[15],
          dx = px._m;
        return dx[0] = Zx, dx[1] = Px, dx[2] = Ux, dx[3] = bx, dx[4] = Fx, dx[5] = fx, dx[6] = zx, dx[7] = kx, dx[8] = sx, dx[9] = ax, dx[10] = wx, dx[11] = Nx, dx[12] = lx, dx[13] = Ix, dx[14] = cx, dx[15] = vx, px.markAsUpdated(), px._updateIdentityStatus(xx._isIdentity, xx._isIdentityDirty), px
      }
      static Reflection(xx) {
        const px = new lx;
        return lx.ReflectionToRef(xx, px), px
      }
      static ReflectionToRef(xx, px) {
        xx.normalize();
        const gx = xx.normal.x,
          Zx = xx.normal.y,
          Px = xx.normal.z,
          Ux = -2 * gx,
          bx = -2 * Zx,
          Fx = -2 * Px;
        return lx.FromValuesToRef(Ux * gx + 1, bx * gx, Fx * gx, 0, Ux * Zx, bx * Zx + 1, Fx * Zx, 0, Ux * Px, bx * Px, Fx * Px + 1, 0, Ux * xx.d, bx * xx.d, Fx * xx.d, 1, px), px
      }
      static FromXYZAxesToRef(xx, px, gx, Zx) {
        return lx.FromValuesToRef(xx._x, xx._y, xx._z, 0, px._x, px._y, px._z, 0, gx._x, gx._y, gx._z, 0, 0, 0, 0, 1, Zx), Zx
      }
      static FromQuaternionToRef(xx, px) {
        const gx = xx._x * xx._x,
          Zx = xx._y * xx._y,
          Px = xx._z * xx._z,
          Ux = xx._x * xx._y,
          bx = xx._z * xx._w,
          Fx = xx._z * xx._x,
          fx = xx._y * xx._w,
          zx = xx._y * xx._z,
          kx = xx._x * xx._w;
        return px._m[0] = 1 - 2 * (Zx + Px), px._m[1] = 2 * (Ux + bx), px._m[2] = 2 * (Fx - fx), px._m[3] = 0, px._m[4] = 2 * (Ux - bx), px._m[5] = 1 - 2 * (Px + gx), px._m[6] = 2 * (zx + kx), px._m[7] = 0, px._m[8] = 2 * (Fx + fx), px._m[9] = 2 * (zx - kx), px._m[10] = 1 - 2 * (Zx + gx), px._m[11] = 0, px._m[12] = 0, px._m[13] = 0, px._m[14] = 0, px._m[15] = 1, px.markAsUpdated(), px
      }
    }
    lx._IdentityReadOnly = lx.Identity();
    class Ix {}
    Ix.rN = (0, Px.f)(11, ax.Zero), Ix.Matrix = (0, Px.f)(2, lx.Identity), Ix.Quaternion = (0, Px.f)(3, Nx.Zero);
    class cx {}
    cx.Vector2 = (0, Px.f)(3, sx.Zero), cx.rN = (0, Px.f)(13, ax.Zero), cx.Vector4 = (0, Px.f)(3, wx.Zero), cx.Quaternion = (0, Px.f)(3, Nx.Zero), cx.Matrix = (0, Px.f)(8, lx.Identity);
    const vx = lx.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let dx = !1;

    function Yx() {
      dx || (dx = !0, Object.defineProperties(sx.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ax.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(wx.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Nx.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(lx.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, zx.f)("BABYLON.Vector2", sx), (0, zx.f)("BABYLON.Vector3", ax), (0, zx.f)("BABYLON.Vector4", wx), (0, zx.f)("BABYLON.Matrix", lx))
    }
  },
  40693: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx
    });
    const Zx = "undefined" !== typeof WeakRef;
    class Px {
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(xx, px, gx, Zx)
      }
      initialize(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = xx, this.skipNextObservers = px, this.target = gx, this.currentTarget = Zx, this
      }
    }
    class Ux {
      constructor(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = xx, this.mask = px, this.scope = gx, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(xx)
      }
    }
    class bx {
      static FromPromise(xx, px) {
        const gx = new bx;
        return xx.then((xx => {
          gx.notifyObservers(xx)
        })).catch((xx => {
          if (!px) throw xx;
          px.notifyObservers(xx)
        })), gx
      }
      get observers() {
        return this._observers
      }
      constructor(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = px, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Px(0), xx && (this._onObserverAdded = xx)
      }
      add(xx) {
        let px = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          gx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!xx) return null;
        const Px = new Ux(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Px.unregisterOnNextCall = gx, px ? this._observers.unshift(Px) : this._observers.push(Px), this._onObserverAdded && this._onObserverAdded(Px), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Px, this._lastNotifiedValue);
        const bx = Zx ? new WeakRef(this) : {
          deref: () => this
        };
        return Px._remove = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const px = bx.deref();
          px && (xx ? px.remove(Px) : px._remove(Px))
        }, Px
      }
      addOnce(xx) {
        return this.add(xx, void 0, void 0, void 0, !0)
      }
      remove(xx) {
        if (!xx) return !1;
        xx._remove = null;
        return -1 !== this._observers.indexOf(xx) && (this._deferUnregister(xx), !0)
      }
      removeCallback(xx, px) {
        for (let gx = 0; gx < this._observers.length; gx++) {
          const Zx = this._observers[gx];
          if (!Zx._willBeUnregistered && (Zx.callback === xx && (!px || px === Zx.scope))) return this._deferUnregister(Zx), !0
        }
        return !1
      }
      _deferUnregister(xx) {
        xx._willBeUnregistered || (this._numObserversMarkedAsDeleted++, xx.unregisterOnNextCall = !1, xx._willBeUnregistered = !0, setTimeout((() => {
          this._remove(xx)
        }), 0))
      }
      _remove(xx) {
        let px = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!xx) return !1;
        const gx = this._observers.indexOf(xx);
        return -1 !== gx && (px && this._numObserversMarkedAsDeleted--, this._observers.splice(gx, 1), !0)
      }
      makeObserverTopPriority(xx) {
        this._remove(xx, !1), this._observers.unshift(xx)
      }
      makeObserverBottomPriority(xx) {
        this._remove(xx, !1), this._observers.push(xx)
      }
      notifyObservers(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          gx = arguments.length > 2 ? arguments[2] : void 0,
          Zx = arguments.length > 3 ? arguments[3] : void 0,
          Px = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = xx), !this._observers.length) return !0;
        const Ux = this._eventState;
        Ux.mask = px, Ux.target = gx, Ux.currentTarget = Zx, Ux.skipNextObservers = !1, Ux.lastReturnValue = xx, Ux.userInfo = Px;
        for (const bx of this._observers)
          if (!bx._willBeUnregistered && (bx.mask & px && (bx.unregisterOnNextCall && this._deferUnregister(bx), bx.scope ? Ux.lastReturnValue = bx.callback.apply(bx.scope, [xx, Ux]) : Ux.lastReturnValue = bx.callback(xx, Ux)), Ux.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(xx, px) {
        let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = px), xx._willBeUnregistered) return;
        const Zx = this._eventState;
        Zx.mask = gx, Zx.skipNextObservers = !1, xx.unregisterOnNextCall && this._deferUnregister(xx), xx.callback(px, Zx)
      }
      hasObservers() {
        return this._observers.length - this._numObserversMarkedAsDeleted > 0
      }
      clear() {
        for (; this._observers.length;) {
          const xx = this._observers.pop();
          xx && (xx._remove = null)
        }
        this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
      }
      cleanLastNotifiedState() {
        this._hasNotified = !1, this._lastNotifiedValue = void 0
      }
      clone() {
        const xx = new bx;
        return xx._observers = this._observers.slice(0), xx
      }
      hasSpecificMask() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const px of this._observers)
          if (px.mask & xx || px.mask === xx) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);