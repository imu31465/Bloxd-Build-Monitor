export const id = 271;
export const ids = [271];
export const modules = {
  39456: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(39463);
    class Kx {
      static get LastCreatedEngine() {
        return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
      }
      static get LastCreatedScene() {
        return this._LastCreatedScene
      }
    }
    Kx.Instances = [], Kx.OnEnginesDisposedObservable = new rx.c, Kx._LastCreatedScene = null, Kx.UseFallbackTexture = !0, Kx.FallbackTexture = ""
  },
  39450: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => rx
    });
    class rx {
      static SetMatrixPrecision(xx) {
        if (rx.MatrixTrackPrecisionChange = !1, xx && !rx.MatrixUse64Bits && rx.MatrixTrackedMatrices)
          for (let Hx = 0; Hx < rx.MatrixTrackedMatrices.length; ++Hx) {
            const xx = rx.MatrixTrackedMatrices[Hx],
              Ox = xx._m;
            xx._m = new Array(16);
            for (let Hx = 0; Hx < 16; ++Hx) xx._m[Hx] = Ox[Hx]
          }
        rx.MatrixUse64Bits = xx, rx.MatrixCurrentType = rx.MatrixUse64Bits ? Array : Float32Array, rx.MatrixTrackedMatrices = null
      }
    }
    rx.MatrixUse64Bits = !1, rx.MatrixTrackPrecisionChange = !0, rx.MatrixCurrentType = Float32Array, rx.MatrixTrackedMatrices = []
  },
  39475: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Jx,
      e: () => Sx,
      g: () => tx,
      h: () => rx,
      k: () => hx,
      o: () => cx
    });
    class rx {}

    function Kx(xx) {
      xx.updateFlag = rx._UpdateFlagSeed++
    }

    function hx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      const Kx = xx.Jhx(),
        hx = Hx.Jhx(),
        cx = Kx[0],
        Jx = Kx[1],
        tx = Kx[2],
        Sx = Kx[3],
        Dx = Kx[4],
        ox = Kx[5],
        ix = Kx[6],
        Xx = Kx[7],
        Ix = Kx[8],
        jx = Kx[9],
        Nx = Kx[10],
        Ax = Kx[11],
        fx = Kx[12],
        Tx = Kx[13],
        ax = Kx[14],
        Px = Kx[15],
        zx = hx[0],
        Wx = hx[1],
        Yx = hx[2],
        Fx = hx[3],
        ux = hx[4],
        dx = hx[5],
        Gx = hx[6],
        bx = hx[7],
        Mx = hx[8],
        Qx = hx[9],
        mx = hx[10],
        sx = hx[11],
        nx = hx[12],
        lx = hx[13],
        ex = hx[14],
        px = hx[15];
      Ox[rx] = cx * zx + Jx * ux + tx * Mx + Sx * nx, Ox[rx + 1] = cx * Wx + Jx * dx + tx * Qx + Sx * lx, Ox[rx + 2] = cx * Yx + Jx * Gx + tx * mx + Sx * ex, Ox[rx + 3] = cx * Fx + Jx * bx + tx * sx + Sx * px, Ox[rx + 4] = Dx * zx + ox * ux + ix * Mx + Xx * nx, Ox[rx + 5] = Dx * Wx + ox * dx + ix * Qx + Xx * lx, Ox[rx + 6] = Dx * Yx + ox * Gx + ix * mx + Xx * ex, Ox[rx + 7] = Dx * Fx + ox * bx + ix * sx + Xx * px, Ox[rx + 8] = Ix * zx + jx * ux + Nx * Mx + Ax * nx, Ox[rx + 9] = Ix * Wx + jx * dx + Nx * Qx + Ax * lx, Ox[rx + 10] = Ix * Yx + jx * Gx + Nx * mx + Ax * ex, Ox[rx + 11] = Ix * Fx + jx * bx + Nx * sx + Ax * px, Ox[rx + 12] = fx * zx + Tx * ux + ax * Mx + Px * nx, Ox[rx + 13] = fx * Wx + Tx * dx + ax * Qx + Px * lx, Ox[rx + 14] = fx * Yx + Tx * Gx + ax * mx + Px * ex, Ox[rx + 15] = fx * Fx + Tx * bx + ax * sx + Px * px
    }

    function cx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
      hx(xx, Hx, Ox.Jhx(), rx), Kx(Ox)
    }

    function Jx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      const rx = xx.Jhx();
      Hx[Ox] = rx[0], Hx[Ox + 1] = rx[1], Hx[Ox + 2] = rx[2], Hx[Ox + 3] = rx[3], Hx[Ox + 4] = rx[4], Hx[Ox + 5] = rx[5], Hx[Ox + 6] = rx[6], Hx[Ox + 7] = rx[7], Hx[Ox + 8] = rx[8], Hx[Ox + 9] = rx[9], Hx[Ox + 10] = rx[10], Hx[Ox + 11] = rx[11], Hx[Ox + 12] = rx[12], Hx[Ox + 13] = rx[13], Hx[Ox + 14] = rx[14], Hx[Ox + 15] = rx[15]
    }

    function tx(xx, Hx) {
      const Ox = Sx(xx, Hx.Jhx());
      return Ox && Kx(Hx), Ox
    }

    function Sx(xx, Hx) {
      const Ox = xx.Jhx(),
        rx = Ox[0],
        Kx = Ox[1],
        hx = Ox[2],
        cx = Ox[3],
        Jx = Ox[4],
        tx = Ox[5],
        Sx = Ox[6],
        Dx = Ox[7],
        ox = Ox[8],
        ix = Ox[9],
        Xx = Ox[10],
        Ix = Ox[11],
        jx = Ox[12],
        Nx = Ox[13],
        Ax = Ox[14],
        fx = Ox[15],
        Tx = Xx * fx - Ax * Ix,
        ax = ix * fx - Nx * Ix,
        Px = ix * Ax - Nx * Xx,
        zx = ox * fx - jx * Ix,
        Wx = ox * Ax - Xx * jx,
        Yx = ox * Nx - jx * ix,
        Fx = +(tx * Tx - Sx * ax + Dx * Px),
        ux = -(Jx * Tx - Sx * zx + Dx * Wx),
        dx = +(Jx * ax - tx * zx + Dx * Yx),
        Gx = -(Jx * Px - tx * Wx + Sx * Yx),
        bx = rx * Fx + Kx * ux + hx * dx + cx * Gx;
      if (0 === bx) return !1;
      const Mx = 1 / bx,
        Qx = Sx * fx - Ax * Dx,
        mx = tx * fx - Nx * Dx,
        sx = tx * Ax - Nx * Sx,
        nx = Jx * fx - jx * Dx,
        lx = Jx * Ax - jx * Sx,
        ex = Jx * Nx - jx * tx,
        px = Sx * Ix - Xx * Dx,
        Ex = tx * Ix - ix * Dx,
        Rx = tx * Xx - ix * Sx,
        Ux = Jx * Ix - ox * Dx,
        qx = Jx * Xx - ox * Sx,
        Lx = Jx * ix - ox * tx,
        Vx = -(Kx * Tx - hx * ax + cx * Px),
        wx = +(rx * Tx - hx * zx + cx * Wx),
        Bx = -(rx * ax - Kx * zx + cx * Yx),
        Zx = +(rx * Px - Kx * Wx + hx * Yx),
        gx = +(Kx * Qx - hx * mx + cx * sx),
        Cx = -(rx * Qx - hx * nx + cx * lx),
        kx = +(rx * mx - Kx * nx + cx * ex),
        yx = -(rx * sx - Kx * lx + hx * ex),
        vx = -(Kx * px - hx * Ex + cx * Rx),
        xH = +(rx * px - hx * Ux + cx * qx),
        HH = -(rx * Ex - Kx * Ux + cx * Lx),
        OH = +(rx * Rx - Kx * qx + hx * Lx);
      return Hx[0] = Fx * Mx, Hx[1] = Vx * Mx, Hx[2] = gx * Mx, Hx[3] = vx * Mx, Hx[4] = ux * Mx, Hx[5] = wx * Mx, Hx[6] = Cx * Mx, Hx[7] = xH * Mx, Hx[8] = dx * Mx, Hx[9] = Bx * Mx, Hx[10] = kx * Mx, Hx[11] = HH * Mx, Hx[12] = Gx * Mx, Hx[13] = Zx * Mx, Hx[14] = yx * Mx, Hx[15] = OH * Mx, !0
    }
    rx._UpdateFlagSeed = 0
  },
  39428: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => jx,
      f: () => Ix,
      i: () => ax,
      j: () => Ax,
      m: () => ox,
      n: () => ix,
      o: () => Xx
    });
    var rx = Ox(39437),
      Kx = Ox(39444),
      hx = Ox(39450),
      cx = Ox(39456),
      Jx = Ox(39472),
      tx = Ox(39475),
      Sx = Ox(39478);
    const Dx = xx => parseInt(xx.toString().replace(/\W/g, ""));
    class ox {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        this.x = xx, this.y = Hx
      }
      toString() {
        return `{X: ${this.x} Y: ${this.y}}`
      }
      getClassName() {
        return "Vector2"
      }
      getHashCode() {
        let xx = Dx(this.x);
        return xx = 397 * xx ^ Dx(this.y), xx
      }
      toArray(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xx[Hx] = this.x, xx[Hx + 1] = this.y, this
      }
      zo(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ox.FromArrayToRef(xx, Hx, this), this
      }
      Jhx() {
        return [this.x, this.y]
      }
      xR(xx) {
        return this.x = xx.x, this.y = xx.y, this
      }
      BHx(xx, Hx) {
        return this.x = xx, this.y = Hx, this
      }
      set(xx, Hx) {
        return this.BHx(xx, Hx)
      }
      NHx(xx) {
        return this.BHx(xx, xx)
      }
      add(xx) {
        return new ox(this.x + xx.x, this.y + xx.y)
      }
      addToRef(xx, Hx) {
        return Hx.x = this.x + xx.x, Hx.y = this.y + xx.y, Hx
      }
      addInPlace(xx) {
        return this.x += xx.x, this.y += xx.y, this
      }
      addInPlaceFromFloats(xx, Hx) {
        return this.x += xx, this.y += Hx, this
      }
      addVector3(xx) {
        return new ox(this.x + xx.x, this.y + xx.y)
      }
      subtract(xx) {
        return new ox(this.x - xx.x, this.y - xx.y)
      }
      subtractToRef(xx, Hx) {
        return Hx.x = this.x - xx.x, Hx.y = this.y - xx.y, Hx
      }
      htx(xx) {
        return this.x -= xx.x, this.y -= xx.y, this
      }
      multiplyInPlace(xx) {
        return this.x *= xx.x, this.y *= xx.y, this
      }
      multiply(xx) {
        return new ox(this.x * xx.x, this.y * xx.y)
      }
      multiplyToRef(xx, Hx) {
        return Hx.x = this.x * xx.x, Hx.y = this.y * xx.y, Hx
      }
      multiplyByFloats(xx, Hx) {
        return new ox(this.x * xx, this.y * Hx)
      }
      divide(xx) {
        return new ox(this.x / xx.x, this.y / xx.y)
      }
      divideToRef(xx, Hx) {
        return Hx.x = this.x / xx.x, Hx.y = this.y / xx.y, Hx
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
      minimizeInPlaceFromFloats(xx, Hx) {
        return this.x = Math.min(xx, this.x), this.y = Math.min(Hx, this.y), this
      }
      maximizeInPlaceFromFloats(xx, Hx) {
        return this.x = Math.max(xx, this.x), this.y = Math.max(Hx, this.y), this
      }
      subtractFromFloats(xx, Hx) {
        return new ox(this.x - xx, this.y - Hx)
      }
      subtractFromFloatsToRef(xx, Hx, Ox) {
        return Ox.x = this.x - xx, Ox.y = this.y - Hx, Ox
      }
      wi() {
        return new ox(-this.x, -this.y)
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
        return new ox(this.x * xx, this.y * xx)
      }
      scaleToRef(xx, Hx) {
        return Hx.x = this.x * xx, Hx.y = this.y * xx, Hx
      }
      scaleAndAddToRef(xx, Hx) {
        return Hx.x += this.x * xx, Hx.y += this.y * xx, Hx
      }
      equals(xx) {
        return xx && this.x === xx.x && this.y === xx.y
      }
      equalsWithEpsilon(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.c;
        return xx && (0, Jx.WithinEpsilon)(this.x, xx.x, Hx) && (0, Jx.WithinEpsilon)(this.y, xx.y, Hx)
      }
      Ctx(xx, Hx) {
        return this.x === xx && this.y === Hx
      }
      floor() {
        return new ox(Math.floor(this.x), Math.floor(this.y))
      }
      floorToRef(xx) {
        return xx.x = Math.floor(this.x), xx.y = Math.floor(this.y), xx
      }
      fract() {
        return new ox(this.x - Math.floor(this.x), this.y - Math.floor(this.y))
      }
      fractToRef(xx) {
        return xx.x = this.x - Math.floor(this.x), xx.y = this.y - Math.floor(this.y), xx
      }
      rotate(xx) {
        return this.rotateToRef(xx, new ox)
      }
      rotateToRef(xx, Hx) {
        const Ox = Math.cos(xx),
          rx = Math.sin(xx);
        return Hx.x = Ox * this.x - rx * this.y, Hx.y = rx * this.x + Ox * this.y, Hx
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
        const xx = new ox;
        return this.normalizeToRef(xx), xx
      }
      normalizeToRef(xx) {
        const Hx = this.length();
        return 0 === Hx || 1 === Hx ? (xx.x = this.x, xx.y = this.y, xx) : this.scaleToRef(1 / Hx, xx)
      }
      clone() {
        return new ox(this.x, this.y)
      }
      dot(xx) {
        return this.x * xx.x + this.y * xx.y
      }
      static Zero() {
        return new ox(0, 0)
      }
      static One() {
        return new ox(1, 1)
      }
      static Random() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ox((0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx))
      }
      static RandomToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).BHx((0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx))
      }
      static get ZeroReadOnly() {
        return ox._ZeroReadOnly
      }
      static FromArray(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ox(xx[Hx], xx[Hx + 1])
      }
      static FromArrayToRef(xx, Hx, Ox) {
        return Ox.x = xx[Hx], Ox.y = xx[Hx + 1], Ox
      }
      static FromFloatsToRef(xx, Hx, Ox) {
        return Ox.BHx(xx, Hx), Ox
      }
      static CatmullRom(xx, Hx, Ox, rx, Kx) {
        const hx = Kx * Kx,
          cx = Kx * hx,
          Jx = .5 * (2 * Hx.x + (-xx.x + Ox.x) * Kx + (2 * xx.x - 5 * Hx.x + 4 * Ox.x - rx.x) * hx + (-xx.x + 3 * Hx.x - 3 * Ox.x + rx.x) * cx),
          tx = .5 * (2 * Hx.y + (-xx.y + Ox.y) * Kx + (2 * xx.y - 5 * Hx.y + 4 * Ox.y - rx.y) * hx + (-xx.y + 3 * Hx.y - 3 * Ox.y + rx.y) * cx);
        return new ox(Jx, tx)
      }
      static ClampToRef(xx, Hx, Ox, rx) {
        return rx.x = (0, Jx.Clamp)(xx.x, Hx.x, Ox.x), rx.y = (0, Jx.Clamp)(xx.y, Hx.y, Ox.y), rx
      }
      static Clamp(xx, Hx, Ox) {
        const rx = (0, Jx.Clamp)(xx.x, Hx.x, Ox.x),
          Kx = (0, Jx.Clamp)(xx.y, Hx.y, Ox.y);
        return new ox(rx, Kx)
      }
      static Hermite(xx, Hx, Ox, rx, Kx) {
        const hx = Kx * Kx,
          cx = Kx * hx,
          Jx = 2 * cx - 3 * hx + 1,
          tx = -2 * cx + 3 * hx,
          Sx = cx - 2 * hx + Kx,
          Dx = cx - hx,
          ix = xx.x * Jx + Ox.x * tx + Hx.x * Sx + rx.x * Dx,
          Xx = xx.y * Jx + Ox.y * tx + Hx.y * Sx + rx.y * Dx;
        return new ox(ix, Xx)
      }
      static Hermite1stDerivative(xx, Hx, Ox, rx, Kx) {
        return this.Hermite1stDerivativeToRef(xx, Hx, Ox, rx, Kx, new ox)
      }
      static Hermite1stDerivativeToRef(xx, Hx, Ox, rx, Kx, hx) {
        const cx = Kx * Kx;
        return hx.x = 6 * (cx - Kx) * xx.x + (3 * cx - 4 * Kx + 1) * Hx.x + 6 * (-cx + Kx) * Ox.x + (3 * cx - 2 * Kx) * rx.x, hx.y = 6 * (cx - Kx) * xx.y + (3 * cx - 4 * Kx + 1) * Hx.y + 6 * (-cx + Kx) * Ox.y + (3 * cx - 2 * Kx) * rx.y, hx
      }
      static Lerp(xx, Hx, Ox) {
        return ox.LerpToRef(xx, Hx, Ox, new ox)
      }
      static LerpToRef(xx, Hx, Ox, rx) {
        return rx.x = xx.x + (Hx.x - xx.x) * Ox, rx.y = xx.y + (Hx.y - xx.y) * Ox, rx
      }
      static Dot(xx, Hx) {
        return xx.x * Hx.x + xx.y * Hx.y
      }
      static Normalize(xx) {
        return ox.NormalizeToRef(xx, new ox)
      }
      static NormalizeToRef(xx, Hx) {
        return xx.normalizeToRef(Hx), Hx
      }
      static Minimize(xx, Hx) {
        const Ox = xx.x < Hx.x ? xx.x : Hx.x,
          rx = xx.y < Hx.y ? xx.y : Hx.y;
        return new ox(Ox, rx)
      }
      static Maximize(xx, Hx) {
        const Ox = xx.x > Hx.x ? xx.x : Hx.x,
          rx = xx.y > Hx.y ? xx.y : Hx.y;
        return new ox(Ox, rx)
      }
      static Transform(xx, Hx) {
        return ox.TransformToRef(xx, Hx, new ox)
      }
      static TransformToRef(xx, Hx, Ox) {
        const rx = Hx.m,
          Kx = xx.x * rx[0] + xx.y * rx[4] + rx[12],
          hx = xx.x * rx[1] + xx.y * rx[5] + rx[13];
        return Ox.x = Kx, Ox.y = hx, Ox
      }
      static PointInTriangle(xx, Hx, Ox, rx) {
        const Kx = .5 * (-Ox.y * rx.x + Hx.y * (-Ox.x + rx.x) + Hx.x * (Ox.y - rx.y) + Ox.x * rx.y),
          hx = Kx < 0 ? -1 : 1,
          cx = (Hx.y * rx.x - Hx.x * rx.y + (rx.y - Hx.y) * xx.x + (Hx.x - rx.x) * xx.y) * hx,
          Jx = (Hx.x * Ox.y - Hx.y * Ox.x + (Hx.y - Ox.y) * xx.x + (Ox.x - Hx.x) * xx.y) * hx;
        return cx > 0 && Jx > 0 && cx + Jx < 2 * Kx * hx
      }
      static Distance(xx, Hx) {
        return Math.sqrt(ox.DistanceSquared(xx, Hx))
      }
      static DistanceSquared(xx, Hx) {
        const Ox = xx.x - Hx.x,
          rx = xx.y - Hx.y;
        return Ox * Ox + rx * rx
      }
      static Center(xx, Hx) {
        return ox.CenterToRef(xx, Hx, new ox)
      }
      static CenterToRef(xx, Hx, Ox) {
        return Ox.BHx((xx.x + Hx.x) / 2, (xx.y + Hx.y) / 2)
      }
      static DistanceOfPointFromSegment(xx, Hx, Ox) {
        const rx = ox.DistanceSquared(Hx, Ox);
        if (0 === rx) return ox.Distance(xx, Hx);
        const Kx = Ox.subtract(Hx),
          hx = Math.max(0, Math.min(1, ox.Dot(xx.subtract(Hx), Kx) / rx)),
          cx = Hx.add(Kx.multiplyByFloats(hx, hx));
        return ox.Distance(xx, cx)
      }
    }
    ox._V8PerformanceHack = new ox(.5, .5), ox._ZeroReadOnly = ox.Zero();
    class ix {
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
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this._isDirty = !0, this._x = xx, this._y = Hx, this._z = Ox
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z}}`
      }
      getClassName() {
        return "hj"
      }
      getHashCode() {
        let xx = Dx(this._x);
        return xx = 397 * xx ^ Dx(this._y), xx = 397 * xx ^ Dx(this._z), xx
      }
      Jhx() {
        return [this._x, this._y, this._z]
      }
      toArray(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xx[Hx] = this._x, xx[Hx + 1] = this._y, xx[Hx + 2] = this._z, this
      }
      zo(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ix.FromArrayToRef(xx, Hx, this), this
      }
      toQuaternion() {
        return Ix.RotationYawPitchRoll(this._y, this._x, this._z)
      }
      addInPlace(xx) {
        return this._x += xx._x, this._y += xx._y, this._z += xx._z, this._isDirty = !0, this
      }
      addInPlaceFromFloats(xx, Hx, Ox) {
        return this._x += xx, this._y += Hx, this._z += Ox, this._isDirty = !0, this
      }
      add(xx) {
        return new ix(this._x + xx._x, this._y + xx._y, this._z + xx._z)
      }
      addToRef(xx, Hx) {
        return Hx._x = this._x + xx._x, Hx._y = this._y + xx._y, Hx._z = this._z + xx._z, Hx._isDirty = !0, Hx
      }
      htx(xx) {
        return this._x -= xx._x, this._y -= xx._y, this._z -= xx._z, this._isDirty = !0, this
      }
      subtract(xx) {
        return new ix(this._x - xx._x, this._y - xx._y, this._z - xx._z)
      }
      subtractToRef(xx, Hx) {
        return this.subtractFromFloatsToRef(xx._x, xx._y, xx._z, Hx)
      }
      subtractFromFloats(xx, Hx, Ox) {
        return new ix(this._x - xx, this._y - Hx, this._z - Ox)
      }
      subtractFromFloatsToRef(xx, Hx, Ox, rx) {
        return rx._x = this._x - xx, rx._y = this._y - Hx, rx._z = this._z - Ox, rx._isDirty = !0, rx
      }
      wi() {
        return new ix(-this._x, -this._y, -this._z)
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
        return new ix(this._x * xx, this._y * xx, this._z * xx)
      }
      scaleToRef(xx, Hx) {
        return Hx._x = this._x * xx, Hx._y = this._y * xx, Hx._z = this._z * xx, Hx._isDirty = !0, Hx
      }
      getNormalToRef(xx) {
        const Hx = this.length();
        let Ox = Math.acos(this._y / Hx);
        const rx = Math.atan2(this._z, this._x);
        Ox > Math.PI / 2 ? Ox -= Math.PI / 2 : Ox += Math.PI / 2;
        const Kx = Hx * Math.sin(Ox) * Math.cos(rx),
          hx = Hx * Math.cos(Ox),
          cx = Hx * Math.sin(Ox) * Math.sin(rx);
        return xx.set(Kx, hx, cx), xx
      }
      applyRotationQuaternionToRef(xx, Hx) {
        const Ox = this._x,
          rx = this._y,
          Kx = this._z,
          hx = xx._x,
          cx = xx._y,
          Jx = xx._z,
          tx = xx._w,
          Sx = 2 * (cx * Kx - Jx * rx),
          Dx = 2 * (Jx * Ox - hx * Kx),
          ox = 2 * (hx * rx - cx * Ox);
        return Hx._x = Ox + tx * Sx + cx * ox - Jx * Dx, Hx._y = rx + tx * Dx + Jx * Sx - hx * ox, Hx._z = Kx + tx * ox + hx * Dx - cx * Sx, Hx._isDirty = !0, Hx
      }
      applyRotationQuaternionInPlace(xx) {
        return this.applyRotationQuaternionToRef(xx, this)
      }
      applyRotationQuaternion(xx) {
        return this.applyRotationQuaternionToRef(xx, new ix)
      }
      scaleAndAddToRef(xx, Hx) {
        return Hx._x += this._x * xx, Hx._y += this._y * xx, Hx._z += this._z * xx, Hx._isDirty = !0, Hx
      }
      projectOnPlane(xx, Hx) {
        return this.projectOnPlaneToRef(xx, Hx, new ix)
      }
      projectOnPlaneToRef(xx, Hx, Ox) {
        const rx = xx.normal,
          Kx = xx.d,
          hx = Nx.hj[0];
        this.subtractToRef(Hx, hx), hx.normalize();
        const cx = ix.Dot(hx, rx);
        if (Math.abs(cx) < 1e-10) Ox.NHx(1 / 0);
        else {
          const xx = -(ix.Dot(Hx, rx) + Kx) / cx,
            Jx = hx.scaleInPlace(xx);
          Hx.addToRef(Jx, Ox)
        }
        return Ox
      }
      equals(xx) {
        return xx && this._x === xx._x && this._y === xx._y && this._z === xx._z
      }
      equalsWithEpsilon(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.c;
        return xx && (0, Jx.WithinEpsilon)(this._x, xx._x, Hx) && (0, Jx.WithinEpsilon)(this._y, xx._y, Hx) && (0, Jx.WithinEpsilon)(this._z, xx._z, Hx)
      }
      Ctx(xx, Hx, Ox) {
        return this._x === xx && this._y === Hx && this._z === Ox
      }
      multiplyInPlace(xx) {
        return this._x *= xx._x, this._y *= xx._y, this._z *= xx._z, this._isDirty = !0, this
      }
      multiply(xx) {
        return this.multiplyByFloats(xx._x, xx._y, xx._z)
      }
      multiplyToRef(xx, Hx) {
        return Hx._x = this._x * xx._x, Hx._y = this._y * xx._y, Hx._z = this._z * xx._z, Hx._isDirty = !0, Hx
      }
      multiplyByFloats(xx, Hx, Ox) {
        return new ix(this._x * xx, this._y * Hx, this._z * Ox)
      }
      divide(xx) {
        return new ix(this._x / xx._x, this._y / xx._y, this._z / xx._z)
      }
      divideToRef(xx, Hx) {
        return Hx._x = this._x / xx._x, Hx._y = this._y / xx._y, Hx._z = this._z / xx._z, Hx._isDirty = !0, Hx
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
      minimizeInPlaceFromFloats(xx, Hx, Ox) {
        return xx < this._x && (this.x = xx), Hx < this._y && (this.y = Hx), Ox < this._z && (this.z = Ox), this
      }
      maximizeInPlaceFromFloats(xx, Hx, Ox) {
        return xx > this._x && (this.x = xx), Hx > this._y && (this.y = Hx), Ox > this._z && (this.z = Ox), this
      }
      isNonUniformWithinEpsilon(xx) {
        const Hx = Math.abs(this._x),
          Ox = Math.abs(this._y);
        if (!(0, Jx.WithinEpsilon)(Hx, Ox, xx)) return !0;
        const rx = Math.abs(this._z);
        return !(0, Jx.WithinEpsilon)(Hx, rx, xx) || !(0, Jx.WithinEpsilon)(Ox, rx, xx)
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
        return new ix(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z))
      }
      fractToRef(xx) {
        return xx._x = this._x - Math.floor(this._x), xx._y = this._y - Math.floor(this._y), xx._z = this._z - Math.floor(this._z), xx._isDirty = !0, xx
      }
      fract() {
        return new ix(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z))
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
        const Hx = Nx.hj[0].xR(this);
        return this.x = Hx[xx[0]], this.y = Hx[xx[1]], this.z = Hx[xx[2]], this
      }
      rotateByQuaternionToRef(xx, Hx) {
        return xx.toRotationMatrix(Nx.Matrix[0]), ix.TransformCoordinatesToRef(this, Nx.Matrix[0], Hx), Hx
      }
      rotateByQuaternionAroundPointToRef(xx, Hx, Ox) {
        return this.subtractToRef(Hx, Nx.hj[0]), Nx.hj[0].rotateByQuaternionToRef(xx, Nx.hj[0]), Hx.addToRef(Nx.hj[0], Ox), Ox
      }
      cross(xx) {
        return ix.CrossToRef(this, xx, new ix)
      }
      normalizeFromLength(xx) {
        return 0 === xx || 1 === xx ? this : this.scaleInPlace(1 / xx)
      }
      normalizeToNew() {
        return this.normalizeToRef(new ix)
      }
      normalizeToRef(xx) {
        const Hx = this.length();
        return 0 === Hx || 1 === Hx ? (xx._x = this._x, xx._y = this._y, xx._z = this._z, xx._isDirty = !0, xx) : this.scaleToRef(1 / Hx, xx)
      }
      clone() {
        return new ix(this._x, this._y, this._z)
      }
      xR(xx) {
        return this.BHx(xx._x, xx._y, xx._z)
      }
      BHx(xx, Hx, Ox) {
        return this._x = xx, this._y = Hx, this._z = Ox, this._isDirty = !0, this
      }
      set(xx, Hx, Ox) {
        return this.BHx(xx, Hx, Ox)
      }
      NHx(xx) {
        return this._x = this._y = this._z = xx, this._isDirty = !0, this
      }
      static GetClipFactor(xx, Hx, Ox, rx) {
        const Kx = ix.Dot(xx, Ox);
        return (Kx - rx) / (Kx - ix.Dot(Hx, Ox))
      }
      static GetAngleBetweenVectors(xx, Hx, Ox) {
        const rx = xx.normalizeToRef(Nx.hj[1]),
          Kx = Hx.normalizeToRef(Nx.hj[2]);
        let hx = ix.Dot(rx, Kx);
        hx = (0, Jx.Clamp)(hx, -1, 1);
        const cx = Math.acos(hx),
          tx = Nx.hj[3];
        return ix.CrossToRef(rx, Kx, tx), ix.Dot(tx, Ox) > 0 ? isNaN(cx) ? 0 : cx : isNaN(cx) ? -Math.PI : -Math.acos(hx)
      }
      static GetAngleBetweenVectorsOnPlane(xx, Hx, Ox) {
        Nx.hj[0].xR(xx);
        const rx = Nx.hj[0];
        Nx.hj[1].xR(Hx);
        const Kx = Nx.hj[1];
        Nx.hj[2].xR(Ox);
        const hx = Nx.hj[2],
          cx = Nx.hj[3],
          tx = Nx.hj[4];
        rx.normalize(), Kx.normalize(), hx.normalize(), ix.CrossToRef(hx, rx, cx), ix.CrossToRef(cx, hx, tx);
        const Sx = Math.atan2(ix.Dot(Kx, cx), ix.Dot(Kx, tx));
        return (0, Jx.NormalizeRadians)(Sx)
      }
      static PitchYawRollToMoveBetweenPointsToRef(xx, Hx, Ox) {
        const rx = Ax.hj[0];
        return Hx.subtractToRef(xx, rx), Ox._y = Math.atan2(rx.x, rx.z) || 0, Ox._x = Math.atan2(Math.sqrt(rx.x ** 2 + rx.z ** 2), rx.y) || 0, Ox._z = 0, Ox._isDirty = !0, Ox
      }
      static PitchYawRollToMoveBetweenPoints(xx, Hx) {
        const Ox = ix.Zero();
        return ix.PitchYawRollToMoveBetweenPointsToRef(xx, Hx, Ox)
      }
      static SlerpToRef(xx, Hx, Ox, Kx) {
        Ox = (0, Jx.Clamp)(Ox, 0, 1);
        const hx = Nx.hj[0],
          cx = Nx.hj[1];
        hx.xR(xx);
        const tx = hx.length();
        hx.normalizeFromLength(tx), cx.xR(Hx);
        const Sx = cx.length();
        cx.normalizeFromLength(Sx);
        const Dx = ix.Dot(hx, cx);
        let ox, Xx;
        if (Dx < 1 - rx.c) {
          const xx = Math.acos(Dx),
            Hx = 1 / Math.sin(xx);
          ox = Math.sin((1 - Ox) * xx) * Hx, Xx = Math.sin(Ox * xx) * Hx
        } else ox = 1 - Ox, Xx = Ox;
        return hx.scaleInPlace(ox), cx.scaleInPlace(Xx), Kx.xR(hx).addInPlace(cx), Kx.scaleInPlace((0, Jx.Lerp)(tx, Sx, Ox)), Kx
      }
      static SmoothToRef(xx, Hx, Ox, rx, Kx) {
        return ix.SlerpToRef(xx, Hx, 0 === rx ? 1 : Ox / rx, Kx), Kx
      }
      static FromArray(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ix(xx[Hx], xx[Hx + 1], xx[Hx + 2])
      }
      static FromFloatArray(xx, Hx) {
        return ix.FromArray(xx, Hx)
      }
      static FromArrayToRef(xx, Hx, Ox) {
        return Ox._x = xx[Hx], Ox._y = xx[Hx + 1], Ox._z = xx[Hx + 2], Ox._isDirty = !0, Ox
      }
      static FromFloatArrayToRef(xx, Hx, Ox) {
        return ix.FromArrayToRef(xx, Hx, Ox)
      }
      static FromFloatsToRef(xx, Hx, Ox, rx) {
        return rx.BHx(xx, Hx, Ox), rx
      }
      static Zero() {
        return new ix(0, 0, 0)
      }
      static One() {
        return new ix(1, 1, 1)
      }
      static Up() {
        return new ix(0, 1, 0)
      }
      static get UpReadOnly() {
        return ix._UpReadOnly
      }
      static get DownReadOnly() {
        return ix._DownReadOnly
      }
      static get RightReadOnly() {
        return ix._RightReadOnly
      }
      static get LeftReadOnly() {
        return ix._LeftReadOnly
      }
      static get LeftHandedForwardReadOnly() {
        return ix._LeftHandedForwardReadOnly
      }
      static get RightHandedForwardReadOnly() {
        return ix._RightHandedForwardReadOnly
      }
      static get LeftHandedBackwardReadOnly() {
        return ix._LeftHandedBackwardReadOnly
      }
      static get RightHandedBackwardReadOnly() {
        return ix._RightHandedBackwardReadOnly
      }
      static get ZeroReadOnly() {
        return ix._ZeroReadOnly
      }
      static get OneReadOnly() {
        return ix._OneReadOnly
      }
      static Down() {
        return new ix(0, -1, 0)
      }
      static Forward() {
        return new ix(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? -1 : 1)
      }
      static Backward() {
        return new ix(0, 0, arguments.length > 0 && void 0 !== arguments[0] && arguments[0] ? 1 : -1)
      }
      static Right() {
        return new ix(1, 0, 0)
      }
      static Left() {
        return new ix(-1, 0, 0)
      }
      static Random() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ix((0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx))
      }
      static RandomToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).BHx((0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx))
      }
      static TransformCoordinates(xx, Hx) {
        const Ox = ix.Zero();
        return ix.TransformCoordinatesToRef(xx, Hx, Ox), Ox
      }
      static TransformCoordinatesToRef(xx, Hx, Ox) {
        return ix.TransformCoordinatesFromFloatsToRef(xx._x, xx._y, xx._z, Hx, Ox), Ox
      }
      static TransformCoordinatesFromFloatsToRef(xx, Hx, Ox, rx, Kx) {
        const hx = rx.m,
          cx = xx * hx[0] + Hx * hx[4] + Ox * hx[8] + hx[12],
          Jx = xx * hx[1] + Hx * hx[5] + Ox * hx[9] + hx[13],
          tx = xx * hx[2] + Hx * hx[6] + Ox * hx[10] + hx[14],
          Sx = 1 / (xx * hx[3] + Hx * hx[7] + Ox * hx[11] + hx[15]);
        return Kx._x = cx * Sx, Kx._y = Jx * Sx, Kx._z = tx * Sx, Kx._isDirty = !0, Kx
      }
      static TransformNormal(xx, Hx) {
        const Ox = ix.Zero();
        return ix.TransformNormalToRef(xx, Hx, Ox), Ox
      }
      static TransformNormalToRef(xx, Hx, Ox) {
        return this.TransformNormalFromFloatsToRef(xx._x, xx._y, xx._z, Hx, Ox), Ox
      }
      static TransformNormalFromFloatsToRef(xx, Hx, Ox, rx, Kx) {
        const hx = rx.m;
        return Kx._x = xx * hx[0] + Hx * hx[4] + Ox * hx[8], Kx._y = xx * hx[1] + Hx * hx[5] + Ox * hx[9], Kx._z = xx * hx[2] + Hx * hx[6] + Ox * hx[10], Kx._isDirty = !0, Kx
      }
      static CatmullRom(xx, Hx, Ox, rx, Kx) {
        const hx = Kx * Kx,
          cx = Kx * hx,
          Jx = .5 * (2 * Hx._x + (-xx._x + Ox._x) * Kx + (2 * xx._x - 5 * Hx._x + 4 * Ox._x - rx._x) * hx + (-xx._x + 3 * Hx._x - 3 * Ox._x + rx._x) * cx),
          tx = .5 * (2 * Hx._y + (-xx._y + Ox._y) * Kx + (2 * xx._y - 5 * Hx._y + 4 * Ox._y - rx._y) * hx + (-xx._y + 3 * Hx._y - 3 * Ox._y + rx._y) * cx),
          Sx = .5 * (2 * Hx._z + (-xx._z + Ox._z) * Kx + (2 * xx._z - 5 * Hx._z + 4 * Ox._z - rx._z) * hx + (-xx._z + 3 * Hx._z - 3 * Ox._z + rx._z) * cx);
        return new ix(Jx, tx, Sx)
      }
      static Clamp(xx, Hx, Ox) {
        const rx = new ix;
        return ix.ClampToRef(xx, Hx, Ox, rx), rx
      }
      static ClampToRef(xx, Hx, Ox, rx) {
        let Kx = xx._x;
        Kx = Kx > Ox._x ? Ox._x : Kx, Kx = Kx < Hx._x ? Hx._x : Kx;
        let hx = xx._y;
        hx = hx > Ox._y ? Ox._y : hx, hx = hx < Hx._y ? Hx._y : hx;
        let cx = xx._z;
        return cx = cx > Ox._z ? Ox._z : cx, cx = cx < Hx._z ? Hx._z : cx, rx.BHx(Kx, hx, cx), rx
      }
      static CheckExtends(xx, Hx, Ox) {
        Hx.minimizeInPlace(xx), Ox.maximizeInPlace(xx)
      }
      static Hermite(xx, Hx, Ox, rx, Kx) {
        const hx = Kx * Kx,
          cx = Kx * hx,
          Jx = 2 * cx - 3 * hx + 1,
          tx = -2 * cx + 3 * hx,
          Sx = cx - 2 * hx + Kx,
          Dx = cx - hx,
          ox = xx._x * Jx + Ox._x * tx + Hx._x * Sx + rx._x * Dx,
          Xx = xx._y * Jx + Ox._y * tx + Hx._y * Sx + rx._y * Dx,
          Ix = xx._z * Jx + Ox._z * tx + Hx._z * Sx + rx._z * Dx;
        return new ix(ox, Xx, Ix)
      }
      static Hermite1stDerivative(xx, Hx, Ox, rx, Kx) {
        const hx = new ix;
        return this.Hermite1stDerivativeToRef(xx, Hx, Ox, rx, Kx, hx), hx
      }
      static Hermite1stDerivativeToRef(xx, Hx, Ox, rx, Kx, hx) {
        const cx = Kx * Kx;
        return hx._x = 6 * (cx - Kx) * xx._x + (3 * cx - 4 * Kx + 1) * Hx._x + 6 * (-cx + Kx) * Ox._x + (3 * cx - 2 * Kx) * rx._x, hx._y = 6 * (cx - Kx) * xx._y + (3 * cx - 4 * Kx + 1) * Hx._y + 6 * (-cx + Kx) * Ox._y + (3 * cx - 2 * Kx) * rx._y, hx._z = 6 * (cx - Kx) * xx._z + (3 * cx - 4 * Kx + 1) * Hx._z + 6 * (-cx + Kx) * Ox._z + (3 * cx - 2 * Kx) * rx._z, hx._isDirty = !0, hx
      }
      static Lerp(xx, Hx, Ox) {
        const rx = new ix(0, 0, 0);
        return ix.LerpToRef(xx, Hx, Ox, rx), rx
      }
      static LerpToRef(xx, Hx, Ox, rx) {
        return rx._x = xx._x + (Hx._x - xx._x) * Ox, rx._y = xx._y + (Hx._y - xx._y) * Ox, rx._z = xx._z + (Hx._z - xx._z) * Ox, rx._isDirty = !0, rx
      }
      static Dot(xx, Hx) {
        return xx._x * Hx._x + xx._y * Hx._y + xx._z * Hx._z
      }
      dot(xx) {
        return this._x * xx._x + this._y * xx._y + this._z * xx._z
      }
      static Cross(xx, Hx) {
        const Ox = new ix;
        return ix.CrossToRef(xx, Hx, Ox), Ox
      }
      static CrossToRef(xx, Hx, Ox) {
        const rx = xx._y * Hx._z - xx._z * Hx._y,
          Kx = xx._z * Hx._x - xx._x * Hx._z,
          hx = xx._x * Hx._y - xx._y * Hx._x;
        return Ox.BHx(rx, Kx, hx), Ox
      }
      static Normalize(xx) {
        const Hx = ix.Zero();
        return ix.NormalizeToRef(xx, Hx), Hx
      }
      static NormalizeToRef(xx, Hx) {
        return xx.normalizeToRef(Hx), Hx
      }
      static Project(xx, Hx, Ox, rx) {
        const Kx = new ix;
        return ix.ProjectToRef(xx, Hx, Ox, rx, Kx), Kx
      }
      static ProjectToRef(xx, Hx, Ox, rx, Kx) {
        const hx = rx.width,
          Jx = rx.height,
          tx = rx.x,
          Sx = rx.y,
          Dx = Nx.Matrix[1],
          ox = cx.c.LastCreatedEngine?.isNDCHalfZRange,
          Xx = ox ? 1 : .5,
          Ix = ox ? 0 : .5;
        jx.FromValuesToRef(hx / 2, 0, 0, 0, 0, -Jx / 2, 0, 0, 0, 0, Xx, 0, tx + hx / 2, Jx / 2 + Sx, Ix, 1, Dx);
        const Ax = Nx.Matrix[0];
        return Hx.multiplyToRef(Ox, Ax), Ax.multiplyToRef(Dx, Ax), ix.TransformCoordinatesToRef(xx, Ax, Kx), Kx
      }
      static Reflect(xx, Hx) {
        return this.ReflectToRef(xx, Hx, new ix)
      }
      static ReflectToRef(xx, Hx, Ox) {
        const rx = Ax.hj[0];
        return rx.xR(Hx).scaleInPlace(2 * ix.Dot(xx, Hx)), Ox.xR(xx).htx(rx)
      }
      static UnprojectFromTransform(xx, Hx, Ox, rx, Kx) {
        return this.Unproject(xx, Hx, Ox, rx, Kx, jx.IdentityReadOnly)
      }
      static Unproject(xx, Hx, Ox, rx, Kx, hx) {
        const cx = new ix;
        return ix.UnprojectToRef(xx, Hx, Ox, rx, Kx, hx, cx), cx
      }
      static UnprojectToRef(xx, Hx, Ox, rx, Kx, hx, cx) {
        return ix.UnprojectFloatsToRef(xx._x, xx._y, xx._z, Hx, Ox, rx, Kx, hx, cx), cx
      }
      static UnprojectFloatsToRef(xx, Hx, Ox, rx, Kx, hx, Jx, tx, Sx) {
        const Dx = Nx.Matrix[0];
        hx.multiplyToRef(Jx, Dx), Dx.multiplyToRef(tx, Dx), Dx.invert();
        const ox = Nx.hj[0];
        return ox.x = xx / rx * 2 - 1, ox.y = -(Hx / Kx * 2 - 1), cx.c.LastCreatedEngine?.isNDCHalfZRange ? ox.z = Ox : ox.z = 2 * Ox - 1, ix.TransformCoordinatesToRef(ox, Dx, Sx), Sx
      }
      static Minimize(xx, Hx) {
        const Ox = new ix;
        return Ox.xR(xx), Ox.minimizeInPlace(Hx), Ox
      }
      static Maximize(xx, Hx) {
        const Ox = new ix;
        return Ox.xR(xx), Ox.maximizeInPlace(Hx), Ox
      }
      static Distance(xx, Hx) {
        return Math.sqrt(ix.DistanceSquared(xx, Hx))
      }
      static DistanceSquared(xx, Hx) {
        const Ox = xx._x - Hx._x,
          rx = xx._y - Hx._y,
          Kx = xx._z - Hx._z;
        return Ox * Ox + rx * rx + Kx * Kx
      }
      static ProjectOnTriangleToRef(xx, Hx, Ox, Kx, hx) {
        const cx = Nx.hj[0],
          tx = Nx.hj[1],
          Sx = Nx.hj[2],
          Dx = Nx.hj[3],
          ox = Nx.hj[4];
        Ox.subtractToRef(Hx, cx), Kx.subtractToRef(Hx, tx), Kx.subtractToRef(Ox, Sx);
        const Xx = cx.length(),
          Ix = tx.length(),
          jx = Sx.length();
        if (Xx < rx.c || Ix < rx.c || jx < rx.c) return hx.xR(Hx), ix.Distance(xx, Hx);
        xx.subtractToRef(Hx, ox), ix.CrossToRef(cx, tx, Dx);
        const Ax = Dx.length();
        if (Ax < rx.c) return hx.xR(Hx), ix.Distance(xx, Hx);
        Dx.normalizeFromLength(Ax);
        let fx = ox.length();
        if (fx < rx.c) return hx.xR(Hx), 0;
        ox.normalizeFromLength(fx);
        const Tx = ix.Dot(Dx, ox),
          ax = Nx.hj[5],
          Px = Nx.hj[6];
        ax.xR(Dx).scaleInPlace(-fx * Tx), Px.xR(xx).addInPlace(ax);
        const zx = Nx.hj[4],
          Wx = Nx.hj[5],
          Yx = Nx.hj[7],
          Fx = Nx.hj[8];
        zx.xR(cx).scaleInPlace(1 / Xx), Fx.xR(tx).scaleInPlace(1 / Ix), zx.addInPlace(Fx).scaleInPlace(-1), Wx.xR(cx).scaleInPlace(-1 / Xx), Fx.xR(Sx).scaleInPlace(1 / jx), Wx.addInPlace(Fx).scaleInPlace(-1), Yx.xR(Sx).scaleInPlace(-1 / jx), Fx.xR(tx).scaleInPlace(-1 / Ix), Yx.addInPlace(Fx).scaleInPlace(-1);
        const ux = Nx.hj[9];
        let dx;
        ux.xR(Px).htx(Hx), ix.CrossToRef(zx, ux, Fx), dx = ix.Dot(Fx, Dx);
        const Gx = dx;
        ux.xR(Px).htx(Ox), ix.CrossToRef(Wx, ux, Fx), dx = ix.Dot(Fx, Dx);
        const bx = dx;
        ux.xR(Px).htx(Kx), ix.CrossToRef(Yx, ux, Fx), dx = ix.Dot(Fx, Dx);
        const Mx = dx,
          Qx = Nx.hj[10];
        let mx, sx;
        Gx > 0 && bx < 0 ? (Qx.xR(cx), mx = Hx, sx = Ox) : bx > 0 && Mx < 0 ? (Qx.xR(Sx), mx = Ox, sx = Kx) : (Qx.xR(tx).scaleInPlace(-1), mx = Kx, sx = Hx);
        const nx = Nx.hj[9],
          lx = Nx.hj[4];
        mx.subtractToRef(Px, Fx), sx.subtractToRef(Px, nx), ix.CrossToRef(Fx, nx, lx);
        if (!(ix.Dot(lx, Dx) < 0)) return hx.xR(Px), Math.abs(fx * Tx);
        const ex = Nx.hj[5];
        ix.CrossToRef(Qx, lx, ex), ex.normalize();
        const px = Nx.hj[9];
        px.xR(mx).htx(Px);
        const Ex = px.length();
        if (Ex < rx.c) return hx.xR(mx), ix.Distance(xx, mx);
        px.normalizeFromLength(Ex);
        const Rx = ix.Dot(ex, px),
          Ux = Nx.hj[7];
        Ux.xR(Px).addInPlace(ex.scaleInPlace(Ex * Rx)), Fx.xR(Ux).htx(mx), fx = Qx.length(), Qx.normalizeFromLength(fx);
        let qx = ix.Dot(Fx, Qx) / Math.max(fx, rx.c);
        return qx = (0, Jx.Clamp)(qx, 0, 1), Ux.xR(mx).addInPlace(Qx.scaleInPlace(qx * fx)), hx.xR(Ux), ix.Distance(xx, Ux)
      }
      static Center(xx, Hx) {
        return ix.CenterToRef(xx, Hx, ix.Zero())
      }
      static CenterToRef(xx, Hx, Ox) {
        return Ox.BHx((xx._x + Hx._x) / 2, (xx._y + Hx._y) / 2, (xx._z + Hx._z) / 2)
      }
      static RotationFromAxis(xx, Hx, Ox) {
        const rx = new ix;
        return ix.RotationFromAxisToRef(xx, Hx, Ox, rx), rx
      }
      static RotationFromAxisToRef(xx, Hx, Ox, rx) {
        const Kx = Nx.Quaternion[0];
        return Ix.RotationQuaternionFromAxisToRef(xx, Hx, Ox, Kx), Kx.toEulerAnglesToRef(rx), rx
      }
    }
    ix._V8PerformanceHack = new ix(.5, .5, .5), ix._UpReadOnly = ix.Up(), ix._DownReadOnly = ix.Down(), ix._LeftHandedForwardReadOnly = ix.Forward(!1), ix._RightHandedForwardReadOnly = ix.Forward(!0), ix._LeftHandedBackwardReadOnly = ix.Backward(!1), ix._RightHandedBackwardReadOnly = ix.Backward(!0), ix._RightReadOnly = ix.Right(), ix._LeftReadOnly = ix.Left(), ix._ZeroReadOnly = ix.Zero(), ix._OneReadOnly = ix.One();
    class Xx {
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
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this._isDirty = !0, this._x = xx, this._y = Hx, this._z = Ox, this._w = rx
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Vector4"
      }
      getHashCode() {
        let xx = Dx(this._x);
        return xx = 397 * xx ^ Dx(this._y), xx = 397 * xx ^ Dx(this._z), xx = 397 * xx ^ Dx(this._w), xx
      }
      Jhx() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(xx, Hx) {
        return void 0 === Hx && (Hx = 0), xx[Hx] = this._x, xx[Hx + 1] = this._y, xx[Hx + 2] = this._z, xx[Hx + 3] = this._w, this
      }
      zo(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Xx.FromArrayToRef(xx, Hx, this), this
      }
      addInPlace(xx) {
        return this.x += xx._x, this.y += xx._y, this.z += xx._z, this.w += xx._w, this
      }
      addInPlaceFromFloats(xx, Hx, Ox, rx) {
        return this.x += xx, this.y += Hx, this.z += Ox, this.w += rx, this
      }
      add(xx) {
        return new Xx(this._x + xx.x, this._y + xx.y, this._z + xx.z, this._w + xx.w)
      }
      addToRef(xx, Hx) {
        return Hx.x = this._x + xx.x, Hx.y = this._y + xx.y, Hx.z = this._z + xx.z, Hx.w = this._w + xx.w, Hx
      }
      htx(xx) {
        return this.x -= xx.x, this.y -= xx.y, this.z -= xx.z, this.w -= xx.w, this
      }
      subtract(xx) {
        return new Xx(this._x - xx.x, this._y - xx.y, this._z - xx.z, this._w - xx.w)
      }
      subtractToRef(xx, Hx) {
        return Hx.x = this._x - xx.x, Hx.y = this._y - xx.y, Hx.z = this._z - xx.z, Hx.w = this._w - xx.w, Hx
      }
      subtractFromFloats(xx, Hx, Ox, rx) {
        return new Xx(this._x - xx, this._y - Hx, this._z - Ox, this._w - rx)
      }
      subtractFromFloatsToRef(xx, Hx, Ox, rx, Kx) {
        return Kx.x = this._x - xx, Kx.y = this._y - Hx, Kx.z = this._z - Ox, Kx.w = this._w - rx, Kx
      }
      wi() {
        return new Xx(-this._x, -this._y, -this._z, -this._w)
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
        return new Xx(this._x * xx, this._y * xx, this._z * xx, this._w * xx)
      }
      scaleToRef(xx, Hx) {
        return Hx.x = this._x * xx, Hx.y = this._y * xx, Hx.z = this._z * xx, Hx.w = this._w * xx, Hx
      }
      scaleAndAddToRef(xx, Hx) {
        return Hx.x += this._x * xx, Hx.y += this._y * xx, Hx.z += this._z * xx, Hx.w += this._w * xx, Hx
      }
      equals(xx) {
        return xx && this._x === xx.x && this._y === xx.y && this._z === xx.z && this._w === xx.w
      }
      equalsWithEpsilon(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.c;
        return xx && (0, Jx.WithinEpsilon)(this._x, xx.x, Hx) && (0, Jx.WithinEpsilon)(this._y, xx.y, Hx) && (0, Jx.WithinEpsilon)(this._z, xx.z, Hx) && (0, Jx.WithinEpsilon)(this._w, xx.w, Hx)
      }
      Ctx(xx, Hx, Ox, rx) {
        return this._x === xx && this._y === Hx && this._z === Ox && this._w === rx
      }
      multiplyInPlace(xx) {
        return this.x *= xx.x, this.y *= xx.y, this.z *= xx.z, this.w *= xx.w, this
      }
      multiply(xx) {
        return new Xx(this._x * xx.x, this._y * xx.y, this._z * xx.z, this._w * xx.w)
      }
      multiplyToRef(xx, Hx) {
        return Hx.x = this._x * xx.x, Hx.y = this._y * xx.y, Hx.z = this._z * xx.z, Hx.w = this._w * xx.w, Hx
      }
      multiplyByFloats(xx, Hx, Ox, rx) {
        return new Xx(this._x * xx, this._y * Hx, this._z * Ox, this._w * rx)
      }
      divide(xx) {
        return new Xx(this._x / xx.x, this._y / xx.y, this._z / xx.z, this._w / xx.w)
      }
      divideToRef(xx, Hx) {
        return Hx.x = this._x / xx.x, Hx.y = this._y / xx.y, Hx.z = this._z / xx.z, Hx.w = this._w / xx.w, Hx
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
      minimizeInPlaceFromFloats(xx, Hx, Ox, rx) {
        return this.x = Math.min(xx, this._x), this.y = Math.min(Hx, this._y), this.z = Math.min(Ox, this._z), this.w = Math.min(rx, this._w), this
      }
      maximizeInPlaceFromFloats(xx, Hx, Ox, rx) {
        return this.x = Math.max(xx, this._x), this.y = Math.max(Hx, this._y), this.z = Math.max(Ox, this._z), this.w = Math.max(rx, this._w), this
      }
      floorToRef(xx) {
        return xx.x = Math.floor(this._x), xx.y = Math.floor(this._y), xx.z = Math.floor(this._z), xx.w = Math.floor(this._w), xx
      }
      floor() {
        return new Xx(Math.floor(this._x), Math.floor(this._y), Math.floor(this._z), Math.floor(this._w))
      }
      fractToRef(xx) {
        return xx.x = this._x - Math.floor(this._x), xx.y = this._y - Math.floor(this._y), xx.z = this._z - Math.floor(this._z), xx.w = this._w - Math.floor(this._w), xx
      }
      fract() {
        return new Xx(this._x - Math.floor(this._x), this._y - Math.floor(this._y), this._z - Math.floor(this._z), this._w - Math.floor(this._w))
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
        return this.normalizeToRef(new Xx)
      }
      normalizeToRef(xx) {
        const Hx = this.length();
        return 0 === Hx || 1 === Hx ? (xx.x = this._x, xx.y = this._y, xx.z = this._z, xx.w = this._w, xx) : this.scaleToRef(1 / Hx, xx)
      }
      toVector3() {
        return new ix(this._x, this._y, this._z)
      }
      clone() {
        return new Xx(this._x, this._y, this._z, this._w)
      }
      xR(xx) {
        return this.x = xx.x, this.y = xx.y, this.z = xx.z, this.w = xx.w, this
      }
      BHx(xx, Hx, Ox, rx) {
        return this.x = xx, this.y = Hx, this.z = Ox, this.w = rx, this
      }
      set(xx, Hx, Ox, rx) {
        return this.BHx(xx, Hx, Ox, rx)
      }
      NHx(xx) {
        return this.x = this.y = this.z = this.w = xx, this
      }
      dot(xx) {
        return this._x * xx.x + this._y * xx.y + this._z * xx.z + this._w * xx.w
      }
      static FromArray(xx, Hx) {
        return Hx || (Hx = 0), new Xx(xx[Hx], xx[Hx + 1], xx[Hx + 2], xx[Hx + 3])
      }
      static FromArrayToRef(xx, Hx, Ox) {
        return Ox.x = xx[Hx], Ox.y = xx[Hx + 1], Ox.z = xx[Hx + 2], Ox.w = xx[Hx + 3], Ox
      }
      static FromFloatArrayToRef(xx, Hx, Ox) {
        return Xx.FromArrayToRef(xx, Hx, Ox), Ox
      }
      static FromFloatsToRef(xx, Hx, Ox, rx, Kx) {
        return Kx.x = xx, Kx.y = Hx, Kx.z = Ox, Kx.w = rx, Kx
      }
      static Zero() {
        return new Xx(0, 0, 0, 0)
      }
      static One() {
        return new Xx(1, 1, 1, 1)
      }
      static Random() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Xx((0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx))
      }
      static RandomToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        return Ox.x = (0, Jx.RandomRange)(xx, Hx), Ox.y = (0, Jx.RandomRange)(xx, Hx), Ox.z = (0, Jx.RandomRange)(xx, Hx), Ox.w = (0, Jx.RandomRange)(xx, Hx), Ox
      }
      static Clamp(xx, Hx, Ox) {
        return Xx.ClampToRef(xx, Hx, Ox, new Xx)
      }
      static ClampToRef(xx, Hx, Ox, rx) {
        return rx.x = (0, Jx.Clamp)(xx.x, Hx.x, Ox.x), rx.y = (0, Jx.Clamp)(xx.y, Hx.y, Ox.y), rx.z = (0, Jx.Clamp)(xx.z, Hx.z, Ox.z), rx.w = (0, Jx.Clamp)(xx.w, Hx.w, Ox.w), rx
      }
      static CheckExtends(xx, Hx, Ox) {
        Hx.minimizeInPlace(xx), Ox.maximizeInPlace(xx)
      }
      static get ZeroReadOnly() {
        return Xx._ZeroReadOnly
      }
      static Normalize(xx) {
        return Xx.NormalizeToRef(xx, new Xx)
      }
      static NormalizeToRef(xx, Hx) {
        return xx.normalizeToRef(Hx), Hx
      }
      static Minimize(xx, Hx) {
        const Ox = new Xx;
        return Ox.xR(xx), Ox.minimizeInPlace(Hx), Ox
      }
      static Maximize(xx, Hx) {
        const Ox = new Xx;
        return Ox.xR(xx), Ox.maximizeInPlace(Hx), Ox
      }
      static Distance(xx, Hx) {
        return Math.sqrt(Xx.DistanceSquared(xx, Hx))
      }
      static DistanceSquared(xx, Hx) {
        const Ox = xx.x - Hx.x,
          rx = xx.y - Hx.y,
          Kx = xx.z - Hx.z,
          hx = xx.w - Hx.w;
        return Ox * Ox + rx * rx + Kx * Kx + hx * hx
      }
      static Center(xx, Hx) {
        return Xx.CenterToRef(xx, Hx, new Xx)
      }
      static CenterToRef(xx, Hx, Ox) {
        return Ox.x = (xx.x + Hx.x) / 2, Ox.y = (xx.y + Hx.y) / 2, Ox.z = (xx.z + Hx.z) / 2, Ox.w = (xx.w + Hx.w) / 2, Ox
      }
      static TransformCoordinates(xx, Hx) {
        return Xx.TransformCoordinatesToRef(xx, Hx, new Xx)
      }
      static TransformCoordinatesToRef(xx, Hx, Ox) {
        return Xx.TransformCoordinatesFromFloatsToRef(xx._x, xx._y, xx._z, Hx, Ox), Ox
      }
      static TransformCoordinatesFromFloatsToRef(xx, Hx, Ox, rx, Kx) {
        const hx = rx.m,
          cx = xx * hx[0] + Hx * hx[4] + Ox * hx[8] + hx[12],
          Jx = xx * hx[1] + Hx * hx[5] + Ox * hx[9] + hx[13],
          tx = xx * hx[2] + Hx * hx[6] + Ox * hx[10] + hx[14],
          Sx = xx * hx[3] + Hx * hx[7] + Ox * hx[11] + hx[15];
        return Kx.x = cx, Kx.y = Jx, Kx.z = tx, Kx.w = Sx, Kx
      }
      static TransformNormal(xx, Hx) {
        return Xx.TransformNormalToRef(xx, Hx, new Xx)
      }
      static TransformNormalToRef(xx, Hx, Ox) {
        const rx = Hx.m,
          Kx = xx.x * rx[0] + xx.y * rx[4] + xx.z * rx[8],
          hx = xx.x * rx[1] + xx.y * rx[5] + xx.z * rx[9],
          cx = xx.x * rx[2] + xx.y * rx[6] + xx.z * rx[10];
        return Ox.x = Kx, Ox.y = hx, Ox.z = cx, Ox.w = xx.w, Ox
      }
      static TransformNormalFromFloatsToRef(xx, Hx, Ox, rx, Kx, hx) {
        const cx = Kx.m;
        return hx.x = xx * cx[0] + Hx * cx[4] + Ox * cx[8], hx.y = xx * cx[1] + Hx * cx[5] + Ox * cx[9], hx.z = xx * cx[2] + Hx * cx[6] + Ox * cx[10], hx.w = rx, hx
      }
      static FromVector3(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Xx(xx._x, xx._y, xx._z, Hx)
      }
      static Dot(xx, Hx) {
        return xx.x * Hx.x + xx.y * Hx.y + xx.z * Hx.z + xx.w * Hx.w
      }
    }
    Xx._V8PerformanceHack = new Xx(.5, .5, .5, .5), Xx._ZeroReadOnly = Xx.Zero();
    class Ix {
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
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this._isDirty = !0, this._x = xx, this._y = Hx, this._z = Ox, this._w = rx
      }
      toString() {
        return `{X: ${this._x} Y: ${this._y} Z: ${this._z} W: ${this._w}}`
      }
      getClassName() {
        return "Quaternion"
      }
      getHashCode() {
        let xx = Dx(this._x);
        return xx = 397 * xx ^ Dx(this._y), xx = 397 * xx ^ Dx(this._z), xx = 397 * xx ^ Dx(this._w), xx
      }
      Jhx() {
        return [this._x, this._y, this._z, this._w]
      }
      toArray(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xx[Hx] = this._x, xx[Hx + 1] = this._y, xx[Hx + 2] = this._z, xx[Hx + 3] = this._w, this
      }
      zo(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ix.FromArrayToRef(xx, Hx, this)
      }
      equals(xx) {
        return xx && this._x === xx._x && this._y === xx._y && this._z === xx._z && this._w === xx._w
      }
      equalsWithEpsilon(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.c;
        return xx && (0, Jx.WithinEpsilon)(this._x, xx._x, Hx) && (0, Jx.WithinEpsilon)(this._y, xx._y, Hx) && (0, Jx.WithinEpsilon)(this._z, xx._z, Hx) && (0, Jx.WithinEpsilon)(this._w, xx._w, Hx)
      }
      isApprox(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rx.c;
        return xx && ((0, Jx.WithinEpsilon)(this._x, xx._x, Hx) && (0, Jx.WithinEpsilon)(this._y, xx._y, Hx) && (0, Jx.WithinEpsilon)(this._z, xx._z, Hx) && (0, Jx.WithinEpsilon)(this._w, xx._w, Hx) || (0, Jx.WithinEpsilon)(this._x, -xx._x, Hx) && (0, Jx.WithinEpsilon)(this._y, -xx._y, Hx) && (0, Jx.WithinEpsilon)(this._z, -xx._z, Hx) && (0, Jx.WithinEpsilon)(this._w, -xx._w, Hx))
      }
      clone() {
        return new Ix(this._x, this._y, this._z, this._w)
      }
      xR(xx) {
        return this._x = xx._x, this._y = xx._y, this._z = xx._z, this._w = xx._w, this._isDirty = !0, this
      }
      BHx(xx, Hx, Ox, rx) {
        return this._x = xx, this._y = Hx, this._z = Ox, this._w = rx, this._isDirty = !0, this
      }
      set(xx, Hx, Ox, rx) {
        return this.BHx(xx, Hx, Ox, rx)
      }
      NHx(xx) {
        return this.BHx(xx, xx, xx, xx)
      }
      add(xx) {
        return new Ix(this._x + xx._x, this._y + xx._y, this._z + xx._z, this._w + xx._w)
      }
      addInPlace(xx) {
        return this._x += xx._x, this._y += xx._y, this._z += xx._z, this._w += xx._w, this._isDirty = !0, this
      }
      addToRef(xx, Hx) {
        return Hx._x = this._x + xx._x, Hx._y = this._y + xx._y, Hx._z = this._z + xx._z, Hx._w = this._w + xx._w, Hx._isDirty = !0, Hx
      }
      addInPlaceFromFloats(xx, Hx, Ox, rx) {
        return this._x += xx, this._y += Hx, this._z += Ox, this._w += rx, this._isDirty = !0, this
      }
      subtractToRef(xx, Hx) {
        return Hx._x = this._x - xx._x, Hx._y = this._y - xx._y, Hx._z = this._z - xx._z, Hx._w = this._w - xx._w, Hx._isDirty = !0, Hx
      }
      subtractFromFloats(xx, Hx, Ox, rx) {
        return this.subtractFromFloatsToRef(xx, Hx, Ox, rx, new Ix)
      }
      subtractFromFloatsToRef(xx, Hx, Ox, rx, Kx) {
        return Kx._x = this._x - xx, Kx._y = this._y - Hx, Kx._z = this._z - Ox, Kx._w = this._w - rx, Kx._isDirty = !0, Kx
      }
      subtract(xx) {
        return new Ix(this._x - xx._x, this._y - xx._y, this._z - xx._z, this._w - xx._w)
      }
      htx(xx) {
        return this._x -= xx._x, this._y -= xx._y, this._z -= xx._z, this._w -= xx._w, this._isDirty = !0, this
      }
      scale(xx) {
        return new Ix(this._x * xx, this._y * xx, this._z * xx, this._w * xx)
      }
      scaleToRef(xx, Hx) {
        return Hx._x = this._x * xx, Hx._y = this._y * xx, Hx._z = this._z * xx, Hx._w = this._w * xx, Hx._isDirty = !0, Hx
      }
      scaleInPlace(xx) {
        return this._x *= xx, this._y *= xx, this._z *= xx, this._w *= xx, this._isDirty = !0, this
      }
      scaleAndAddToRef(xx, Hx) {
        return Hx._x += this._x * xx, Hx._y += this._y * xx, Hx._z += this._z * xx, Hx._w += this._w * xx, Hx._isDirty = !0, Hx
      }
      multiply(xx) {
        const Hx = new Ix(0, 0, 0, 1);
        return this.multiplyToRef(xx, Hx), Hx
      }
      multiplyToRef(xx, Hx) {
        const Ox = this._x * xx._w + this._y * xx._z - this._z * xx._y + this._w * xx._x,
          rx = -this._x * xx._z + this._y * xx._w + this._z * xx._x + this._w * xx._y,
          Kx = this._x * xx._y - this._y * xx._x + this._z * xx._w + this._w * xx._z,
          hx = -this._x * xx._x - this._y * xx._y - this._z * xx._z + this._w * xx._w;
        return Hx.BHx(Ox, rx, Kx, hx), Hx
      }
      multiplyInPlace(xx) {
        return this.multiplyToRef(xx, this)
      }
      multiplyByFloats(xx, Hx, Ox, rx) {
        return this._x *= xx, this._y *= Hx, this._z *= Ox, this._w *= rx, this._isDirty = !0, this
      }
      divide(xx) {
        throw new ReferenceError("Can not divide a quaternion")
      }
      divideToRef(xx, Hx) {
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
      wi() {
        return this.negateToRef(new Ix)
      }
      negateInPlace() {
        return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
      }
      negateToRef(xx) {
        return xx._x = -this._x, xx._y = -this._y, xx._z = -this._z, xx._w = -this._w, xx._isDirty = !0, xx
      }
      Ctx(xx, Hx, Ox, rx) {
        return this._x === xx && this._y === Hx && this._z === Ox && this._w === rx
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
        return xx.BHx(-this._x, -this._y, -this._z, this._w), xx
      }
      conjugateInPlace() {
        return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
      }
      conjugate() {
        return new Ix(-this._x, -this._y, -this._z, this._w)
      }
      invert() {
        const xx = this.conjugate(),
          Hx = this.lengthSquared();
        return 0 == Hx || 1 == Hx || xx.scaleInPlace(1 / Hx), xx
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
        const xx = new Ix(0, 0, 0, 1);
        return this.normalizeToRef(xx), xx
      }
      normalizeToRef(xx) {
        const Hx = this.length();
        return 0 === Hx || 1 === Hx ? xx.BHx(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / Hx, xx)
      }
      toEulerAngles() {
        const xx = ix.Zero();
        return this.toEulerAnglesToRef(xx), xx
      }
      toEulerAnglesToRef(xx) {
        const Hx = this._z,
          Ox = this._x,
          rx = this._y,
          Kx = this._w,
          hx = rx * Hx - Ox * Kx,
          cx = .4999999;
        if (hx < -cx) xx._y = 2 * Math.atan2(rx, Kx), xx._x = Math.PI / 2, xx._z = 0, xx._isDirty = !0;
        else if (hx > cx) xx._y = 2 * Math.atan2(rx, Kx), xx._x = -Math.PI / 2, xx._z = 0, xx._isDirty = !0;
        else {
          const cx = Kx * Kx,
            Jx = Hx * Hx,
            tx = Ox * Ox,
            Sx = rx * rx;
          xx._z = Math.atan2(2 * (Ox * rx + Hx * Kx), -Jx - tx + Sx + cx), xx._x = Math.asin(-2 * hx), xx._y = Math.atan2(2 * (Hx * Ox + rx * Kx), Jx - tx - Sx + cx), xx._isDirty = !0
        }
        return xx
      }
      toAlphaBetaGammaToRef(xx) {
        const Hx = this._z,
          Ox = this._x,
          rx = this._y,
          Kx = this._w,
          hx = Math.sqrt(Ox * Ox + rx * rx),
          cx = Math.sqrt(Hx * Hx + Kx * Kx),
          Jx = 2 * Math.atan2(hx, cx),
          tx = 2 * Math.atan2(Hx, Kx),
          Sx = 2 * Math.atan2(rx, Ox),
          Dx = (tx + Sx) / 2,
          ox = (tx - Sx) / 2;
        return xx.set(ox, Jx, Dx), xx
      }
      toRotationMatrix(xx) {
        return jx.FromQuaternionToRef(this, xx), xx
      }
      fromRotationMatrix(xx) {
        return Ix.FromRotationMatrixToRef(xx, this), this
      }
      dot(xx) {
        return this._x * xx._x + this._y * xx._y + this._z * xx._z + this._w * xx._w
      }
      toAxisAngle() {
        const xx = ix.Zero();
        return {
          axis: xx,
          angle: this.toAxisAngleToRef(xx)
        }
      }
      toAxisAngleToRef(xx) {
        let Hx;
        const Ox = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
          rx = this._w;
        return Ox > 0 ? (Hx = 2 * Math.atan2(Ox, rx), xx.set(this._x / Ox, this._y / Ox, this._z / Ox)) : (Hx = 0, xx.set(1, 0, 0)), Hx
      }
      static FromRotationMatrix(xx) {
        const Hx = new Ix;
        return Ix.FromRotationMatrixToRef(xx, Hx), Hx
      }
      static FromRotationMatrixToRef(xx, Hx) {
        const Ox = xx.m,
          rx = Ox[0],
          Kx = Ox[4],
          hx = Ox[8],
          cx = Ox[1],
          Jx = Ox[5],
          tx = Ox[9],
          Sx = Ox[2],
          Dx = Ox[6],
          ox = Ox[10],
          ix = rx + Jx + ox;
        let Xx;
        return ix > 0 ? (Xx = .5 / Math.sqrt(ix + 1), Hx._w = .25 / Xx, Hx._x = (Dx - tx) * Xx, Hx._y = (hx - Sx) * Xx, Hx._z = (cx - Kx) * Xx, Hx._isDirty = !0) : rx > Jx && rx > ox ? (Xx = 2 * Math.sqrt(1 + rx - Jx - ox), Hx._w = (Dx - tx) / Xx, Hx._x = .25 * Xx, Hx._y = (Kx + cx) / Xx, Hx._z = (hx + Sx) / Xx, Hx._isDirty = !0) : Jx > ox ? (Xx = 2 * Math.sqrt(1 + Jx - rx - ox), Hx._w = (hx - Sx) / Xx, Hx._x = (Kx + cx) / Xx, Hx._y = .25 * Xx, Hx._z = (tx + Dx) / Xx, Hx._isDirty = !0) : (Xx = 2 * Math.sqrt(1 + ox - rx - Jx), Hx._w = (cx - Kx) / Xx, Hx._x = (hx + Sx) / Xx, Hx._y = (tx + Dx) / Xx, Hx._z = .25 * Xx, Hx._isDirty = !0), Hx
      }
      static Dot(xx, Hx) {
        return xx._x * Hx._x + xx._y * Hx._y + xx._z * Hx._z + xx._w * Hx._w
      }
      static AreClose(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .1;
        const rx = Ix.Dot(xx, Hx);
        return 1 - rx * rx <= Ox
      }
      static SmoothToRef(xx, Hx, Ox, rx, Kx) {
        let hx = 0 === rx ? 1 : Ox / rx;
        return hx = (0, Jx.Clamp)(hx, 0, 1), Ix.SlerpToRef(xx, Hx, hx, Kx), Kx
      }
      static Zero() {
        return new Ix(0, 0, 0, 0)
      }
      static Inverse(xx) {
        return new Ix(-xx._x, -xx._y, -xx._z, xx._w)
      }
      static InverseToRef(xx, Hx) {
        return Hx.set(-xx._x, -xx._y, -xx._z, xx._w), Hx
      }
      static Identity() {
        return new Ix(0, 0, 0, 1)
      }
      static IsIdentity(xx) {
        return xx && 0 === xx._x && 0 === xx._y && 0 === xx._z && 1 === xx._w
      }
      static RotationAxis(xx, Hx) {
        return Ix.RotationAxisToRef(xx, Hx, new Ix)
      }
      static RotationAxisToRef(xx, Hx, Ox) {
        Ox._w = Math.cos(Hx / 2);
        const rx = Math.sin(Hx / 2) / xx.length();
        return Ox._x = xx._x * rx, Ox._y = xx._y * rx, Ox._z = xx._z * rx, Ox._isDirty = !0, Ox
      }
      static FromArray(xx, Hx) {
        return Hx || (Hx = 0), new Ix(xx[Hx], xx[Hx + 1], xx[Hx + 2], xx[Hx + 3])
      }
      static FromArrayToRef(xx, Hx, Ox) {
        return Ox._x = xx[Hx], Ox._y = xx[Hx + 1], Ox._z = xx[Hx + 2], Ox._w = xx[Hx + 3], Ox._isDirty = !0, Ox
      }
      static FromFloatsToRef(xx, Hx, Ox, rx, Kx) {
        return Kx.BHx(xx, Hx, Ox, rx), Kx
      }
      static FromEulerAngles(xx, Hx, Ox) {
        const rx = new Ix;
        return Ix.RotationYawPitchRollToRef(Hx, xx, Ox, rx), rx
      }
      static FromEulerAnglesToRef(xx, Hx, Ox, rx) {
        return Ix.RotationYawPitchRollToRef(Hx, xx, Ox, rx), rx
      }
      static FromEulerVector(xx) {
        const Hx = new Ix;
        return Ix.RotationYawPitchRollToRef(xx._y, xx._x, xx._z, Hx), Hx
      }
      static FromEulerVectorToRef(xx, Hx) {
        return Ix.RotationYawPitchRollToRef(xx._y, xx._x, xx._z, Hx), Hx
      }
      static FromUnitVectorsToRef(xx, Hx, Ox) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : rx.c;
        const hx = ix.Dot(xx, Hx) + 1;
        return hx < Kx ? Math.abs(xx.x) > Math.abs(xx.z) ? Ox.set(-xx.y, xx.x, 0, 0) : Ox.set(0, -xx.z, xx.y, 0) : (ix.CrossToRef(xx, Hx, Ax.hj[0]), Ox.set(Ax.hj[0].x, Ax.hj[0].y, Ax.hj[0].z, hx)), Ox.normalize()
      }
      static RotationYawPitchRoll(xx, Hx, Ox) {
        const rx = new Ix;
        return Ix.RotationYawPitchRollToRef(xx, Hx, Ox, rx), rx
      }
      static RotationYawPitchRollToRef(xx, Hx, Ox, rx) {
        const Kx = .5 * Ox,
          hx = .5 * Hx,
          cx = .5 * xx,
          Jx = Math.sin(Kx),
          tx = Math.cos(Kx),
          Sx = Math.sin(hx),
          Dx = Math.cos(hx),
          ox = Math.sin(cx),
          ix = Math.cos(cx);
        return rx._x = ix * Sx * tx + ox * Dx * Jx, rx._y = ox * Dx * tx - ix * Sx * Jx, rx._z = ix * Dx * Jx - ox * Sx * tx, rx._w = ix * Dx * tx + ox * Sx * Jx, rx._isDirty = !0, rx
      }
      static RotationAlphaBetaGamma(xx, Hx, Ox) {
        const rx = new Ix;
        return Ix.RotationAlphaBetaGammaToRef(xx, Hx, Ox, rx), rx
      }
      static RotationAlphaBetaGammaToRef(xx, Hx, Ox, rx) {
        const Kx = .5 * (Ox + xx),
          hx = .5 * (Ox - xx),
          cx = .5 * Hx;
        return rx._x = Math.cos(hx) * Math.sin(cx), rx._y = Math.sin(hx) * Math.sin(cx), rx._z = Math.sin(Kx) * Math.cos(cx), rx._w = Math.cos(Kx) * Math.cos(cx), rx._isDirty = !0, rx
      }
      static RotationQuaternionFromAxis(xx, Hx, Ox) {
        const rx = new Ix(0, 0, 0, 0);
        return Ix.RotationQuaternionFromAxisToRef(xx, Hx, Ox, rx), rx
      }
      static RotationQuaternionFromAxisToRef(xx, Hx, Ox, rx) {
        const Kx = Nx.Matrix[0];
        return xx = xx.normalizeToRef(Nx.hj[0]), Hx = Hx.normalizeToRef(Nx.hj[1]), Ox = Ox.normalizeToRef(Nx.hj[2]), jx.FromXYZAxesToRef(xx, Hx, Ox, Kx), Ix.FromRotationMatrixToRef(Kx, rx), rx
      }
      static FromLookDirectionLH(xx, Hx) {
        const Ox = new Ix;
        return Ix.FromLookDirectionLHToRef(xx, Hx, Ox), Ox
      }
      static FromLookDirectionLHToRef(xx, Hx, Ox) {
        const rx = Nx.Matrix[0];
        return jx.LookDirectionLHToRef(xx, Hx, rx), Ix.FromRotationMatrixToRef(rx, Ox), Ox
      }
      static FromLookDirectionRH(xx, Hx) {
        const Ox = new Ix;
        return Ix.FromLookDirectionRHToRef(xx, Hx, Ox), Ox
      }
      static FromLookDirectionRHToRef(xx, Hx, Ox) {
        const rx = Nx.Matrix[0];
        return jx.LookDirectionRHToRef(xx, Hx, rx), Ix.FromRotationMatrixToRef(rx, Ox)
      }
      static Slerp(xx, Hx, Ox) {
        const rx = Ix.Identity();
        return Ix.SlerpToRef(xx, Hx, Ox, rx), rx
      }
      static SlerpToRef(xx, Hx, Ox, rx) {
        let Kx, hx, cx = xx._x * Hx._x + xx._y * Hx._y + xx._z * Hx._z + xx._w * Hx._w,
          Jx = !1;
        if (cx < 0 && (Jx = !0, cx = -cx), cx > .999999) hx = 1 - Ox, Kx = Jx ? -Ox : Ox;
        else {
          const xx = Math.acos(cx),
            Hx = 1 / Math.sin(xx);
          hx = Math.sin((1 - Ox) * xx) * Hx, Kx = Jx ? -Math.sin(Ox * xx) * Hx : Math.sin(Ox * xx) * Hx
        }
        return rx._x = hx * xx._x + Kx * Hx._x, rx._y = hx * xx._y + Kx * Hx._y, rx._z = hx * xx._z + Kx * Hx._z, rx._w = hx * xx._w + Kx * Hx._w, rx._isDirty = !0, rx
      }
      static Hermite(xx, Hx, Ox, rx, Kx) {
        const hx = Kx * Kx,
          cx = Kx * hx,
          Jx = 2 * cx - 3 * hx + 1,
          tx = -2 * cx + 3 * hx,
          Sx = cx - 2 * hx + Kx,
          Dx = cx - hx,
          ox = xx._x * Jx + Ox._x * tx + Hx._x * Sx + rx._x * Dx,
          ix = xx._y * Jx + Ox._y * tx + Hx._y * Sx + rx._y * Dx,
          Xx = xx._z * Jx + Ox._z * tx + Hx._z * Sx + rx._z * Dx,
          jx = xx._w * Jx + Ox._w * tx + Hx._w * Sx + rx._w * Dx;
        return new Ix(ox, ix, Xx, jx)
      }
      static Hermite1stDerivative(xx, Hx, Ox, rx, Kx) {
        const hx = new Ix;
        return this.Hermite1stDerivativeToRef(xx, Hx, Ox, rx, Kx, hx), hx
      }
      static Hermite1stDerivativeToRef(xx, Hx, Ox, rx, Kx, hx) {
        const cx = Kx * Kx;
        return hx._x = 6 * (cx - Kx) * xx._x + (3 * cx - 4 * Kx + 1) * Hx._x + 6 * (-cx + Kx) * Ox._x + (3 * cx - 2 * Kx) * rx._x, hx._y = 6 * (cx - Kx) * xx._y + (3 * cx - 4 * Kx + 1) * Hx._y + 6 * (-cx + Kx) * Ox._y + (3 * cx - 2 * Kx) * rx._y, hx._z = 6 * (cx - Kx) * xx._z + (3 * cx - 4 * Kx + 1) * Hx._z + 6 * (-cx + Kx) * Ox._z + (3 * cx - 2 * Kx) * rx._z, hx._w = 6 * (cx - Kx) * xx._w + (3 * cx - 4 * Kx + 1) * Hx._w + 6 * (-cx + Kx) * Ox._w + (3 * cx - 2 * Kx) * rx._w, hx._isDirty = !0, hx
      }
      static Normalize(xx) {
        const Hx = Ix.Zero();
        return Ix.NormalizeToRef(xx, Hx), Hx
      }
      static NormalizeToRef(xx, Hx) {
        return xx.normalizeToRef(Hx), Hx
      }
      static Clamp(xx, Hx, Ox) {
        const rx = new Ix;
        return Ix.ClampToRef(xx, Hx, Ox, rx), rx
      }
      static ClampToRef(xx, Hx, Ox, rx) {
        return rx.BHx((0, Jx.Clamp)(xx.x, Hx.x, Ox.x), (0, Jx.Clamp)(xx.y, Hx.y, Ox.y), (0, Jx.Clamp)(xx.z, Hx.z, Ox.z), (0, Jx.Clamp)(xx.w, Hx.w, Ox.w))
      }
      static Random() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ix((0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx))
      }
      static RandomToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return (arguments.length > 2 ? arguments[2] : void 0).BHx((0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx), (0, Jx.RandomRange)(xx, Hx))
      }
      static Minimize() {
        throw new ReferenceError("Quaternion.Minimize does not make sense")
      }
      static Maximize() {
        throw new ReferenceError("Quaternion.Maximize does not make sense")
      }
      static Distance(xx, Hx) {
        return Math.sqrt(Ix.DistanceSquared(xx, Hx))
      }
      static DistanceSquared(xx, Hx) {
        const Ox = xx.x - Hx.x,
          rx = xx.y - Hx.y,
          Kx = xx.z - Hx.z,
          hx = xx.w - Hx.w;
        return Ox * Ox + rx * rx + Kx * Kx + hx * hx
      }
      static Center(xx, Hx) {
        return Ix.CenterToRef(xx, Hx, Ix.Zero())
      }
      static CenterToRef(xx, Hx, Ox) {
        return Ox.BHx((xx.x + Hx.x) / 2, (xx.y + Hx.y) / 2, (xx.z + Hx.z) / 2, (xx.w + Hx.w) / 2)
      }
    }
    Ix._V8PerformanceHack = new Ix(.5, .5, .5, .5);
    class jx {
      static get Use64Bits() {
        return hx.e.MatrixUse64Bits
      }
      get m() {
        return this._m
      }
      markAsUpdated() {
        this.updateFlag = tx.h._UpdateFlagSeed++, this._isIdentity = !1, this._isIdentity3x2 = !1, this._isIdentityDirty = !0, this._isIdentity3x2Dirty = !0
      }
      _updateIdentityStatus(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          rx = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this._isIdentity = xx, this._isIdentity3x2 = xx || Ox, this._isIdentityDirty = !this._isIdentity && Hx, this._isIdentity3x2Dirty = !this._isIdentity3x2 && rx
      }
      constructor() {
        this._isIdentity = !1, this._isIdentityDirty = !0, this._isIdentity3x2 = !0, this._isIdentity3x2Dirty = !0, this.updateFlag = -1, hx.e.MatrixTrackPrecisionChange && hx.e.MatrixTrackedMatrices.push(this), this._m = new hx.e.MatrixCurrentType(16), this.markAsUpdated()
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
          Hx = xx[0],
          Ox = xx[1],
          rx = xx[2],
          Kx = xx[3],
          hx = xx[4],
          cx = xx[5],
          Jx = xx[6],
          tx = xx[7],
          Sx = xx[8],
          Dx = xx[9],
          ox = xx[10],
          ix = xx[11],
          Xx = xx[12],
          Ix = xx[13],
          jx = xx[14],
          Nx = xx[15],
          Ax = ox * Nx - jx * ix,
          fx = Dx * Nx - Ix * ix,
          Tx = Dx * jx - Ix * ox,
          ax = Sx * Nx - Xx * ix,
          Px = Sx * jx - ox * Xx,
          zx = Sx * Ix - Xx * Dx;
        return Hx * +(cx * Ax - Jx * fx + tx * Tx) + Ox * -(hx * Ax - Jx * ax + tx * Px) + rx * +(hx * fx - cx * ax + tx * zx) + Kx * -(hx * Tx - cx * Px + Jx * zx)
      }
      toString() {
        return `{${this.m[0]}, ${this.m[1]}, ${this.m[2]}, ${this.m[3]}\n${this.m[4]}, ${this.m[5]}, ${this.m[6]}, ${this.m[7]}\n${this.m[8]}, ${this.m[9]}, ${this.m[10]}, ${this.m[11]}\n${this.m[12]}, ${this.m[13]}, ${this.m[14]}, ${this.m[15]}}`
      }
      toArray() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!xx) return this._m;
        const Ox = this._m;
        for (let rx = 0; rx < 16; rx++) xx[Hx + rx] = Ox[rx];
        return this
      }
      Jhx() {
        return this._m
      }
      zo(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return jx.FromArrayToRef(xx, Hx, this)
      }
      BHx() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        return jx.FromArrayToRef(Hx, 0, this)
      }
      set() {
        const xx = this._m;
        for (let Hx = 0; Hx < 16; Hx++) xx[Hx] = Hx < 0 || arguments.length <= Hx ? void 0 : arguments[Hx];
        return this.markAsUpdated(), this
      }
      NHx(xx) {
        const Hx = this._m;
        for (let Ox = 0; Ox < 16; Ox++) Hx[Ox] = xx;
        return this.markAsUpdated(), this
      }
      invert() {
        return this.invertToRef(this), this
      }
      reset() {
        return jx.FromValuesToRef(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, this), this._updateIdentityStatus(!1), this
      }
      add(xx) {
        const Hx = new jx;
        return this.addToRef(xx, Hx), Hx
      }
      addToRef(xx, Hx) {
        const Ox = this._m,
          rx = Hx._m,
          Kx = xx.m;
        for (let hx = 0; hx < 16; hx++) rx[hx] = Ox[hx] + Kx[hx];
        return Hx.markAsUpdated(), Hx
      }
      addToSelf(xx) {
        const Hx = this._m,
          Ox = xx.m;
        return Hx[0] += Ox[0], Hx[1] += Ox[1], Hx[2] += Ox[2], Hx[3] += Ox[3], Hx[4] += Ox[4], Hx[5] += Ox[5], Hx[6] += Ox[6], Hx[7] += Ox[7], Hx[8] += Ox[8], Hx[9] += Ox[9], Hx[10] += Ox[10], Hx[11] += Ox[11], Hx[12] += Ox[12], Hx[13] += Ox[13], Hx[14] += Ox[14], Hx[15] += Ox[15], this.markAsUpdated(), this
      }
      addInPlace(xx) {
        const Hx = this._m,
          Ox = xx.m;
        for (let rx = 0; rx < 16; rx++) Hx[rx] += Ox[rx];
        return this.markAsUpdated(), this
      }
      addInPlaceFromFloats() {
        const xx = this._m;
        for (let Hx = 0; Hx < 16; Hx++) xx[Hx] += Hx < 0 || arguments.length <= Hx ? void 0 : arguments[Hx];
        return this.markAsUpdated(), this
      }
      subtract(xx) {
        const Hx = this._m,
          Ox = xx.m;
        for (let rx = 0; rx < 16; rx++) Hx[rx] -= Ox[rx];
        return this.markAsUpdated(), this
      }
      subtractToRef(xx, Hx) {
        const Ox = this._m,
          rx = xx.m,
          Kx = Hx._m;
        for (let hx = 0; hx < 16; hx++) Kx[hx] = Ox[hx] - rx[hx];
        return Hx.markAsUpdated(), Hx
      }
      htx(xx) {
        const Hx = this._m,
          Ox = xx.m;
        for (let rx = 0; rx < 16; rx++) Hx[rx] -= Ox[rx];
        return this.markAsUpdated(), this
      }
      subtractFromFloats() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        return this.subtractFromFloatsToRef(...Hx, new jx)
      }
      subtractFromFloatsToRef() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        const rx = Hx.pop(),
          Kx = this._m,
          hx = rx._m,
          cx = Hx;
        for (let Jx = 0; Jx < 16; Jx++) hx[Jx] = Kx[Jx] - cx[Jx];
        return rx.markAsUpdated(), rx
      }
      invertToRef(xx) {
        return !0 === this._isIdentity ? (jx.IdentityToRef(xx), xx) : ((0, tx.e)(this, xx.Jhx()) ? xx.markAsUpdated() : xx.xR(this), xx)
      }
      addAtIndex(xx, Hx) {
        return this._m[xx] += Hx, this.markAsUpdated(), this
      }
      multiplyAtIndex(xx, Hx) {
        return this._m[xx] *= Hx, this.markAsUpdated(), this
      }
      setTranslationFromFloats(xx, Hx, Ox) {
        return this._m[12] = xx, this._m[13] = Hx, this._m[14] = Ox, this.markAsUpdated(), this
      }
      addTranslationFromFloats(xx, Hx, Ox) {
        return this._m[12] += xx, this._m[13] += Hx, this._m[14] += Ox, this.markAsUpdated(), this
      }
      setTranslation(xx) {
        return this.setTranslationFromFloats(xx._x, xx._y, xx._z)
      }
      getTranslation() {
        return new ix(this._m[12], this._m[13], this._m[14])
      }
      getTranslationToRef(xx) {
        return xx.x = this._m[12], xx.y = this._m[13], xx.z = this._m[14], xx
      }
      removeRotationAndScaling() {
        const xx = this.m;
        return jx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, xx[12], xx[13], xx[14], xx[15], this), this._updateIdentityStatus(0 === xx[12] && 0 === xx[13] && 0 === xx[14] && 1 === xx[15]), this
      }
      xR(xx) {
        xx.copyToArray(this._m);
        const Hx = xx;
        return this.updateFlag = Hx.updateFlag, this._updateIdentityStatus(Hx._isIdentity, Hx._isIdentityDirty, Hx._isIdentity3x2, Hx._isIdentity3x2Dirty), this
      }
      copyToArray(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return (0, tx.c)(this, xx, Hx), this
      }
      multiply(xx) {
        const Hx = new jx;
        return this.multiplyToRef(xx, Hx), Hx
      }
      multiplyInPlace(xx) {
        const Hx = this._m,
          Ox = xx.m;
        for (let rx = 0; rx < 16; rx++) Hx[rx] *= Ox[rx];
        return this.markAsUpdated(), this
      }
      multiplyByFloats() {
        const xx = this._m;
        for (let Hx = 0; Hx < 16; Hx++) xx[Hx] *= Hx < 0 || arguments.length <= Hx ? void 0 : arguments[Hx];
        return this.markAsUpdated(), this
      }
      multiplyByFloatsToRef() {
        for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
        const rx = Hx.pop(),
          Kx = this._m,
          hx = rx._m,
          cx = Hx;
        for (let Jx = 0; Jx < 16; Jx++) hx[Jx] = Kx[Jx] * cx[Jx];
        return rx.markAsUpdated(), rx
      }
      multiplyToRef(xx, Hx) {
        return this._isIdentity ? (Hx.xR(xx), Hx) : xx._isIdentity ? (Hx.xR(this), Hx) : (this.multiplyToArray(xx, Hx._m, 0), Hx.markAsUpdated(), Hx)
      }
      multiplyToArray(xx, Hx, Ox) {
        return (0, tx.k)(this, xx, Hx, Ox), this
      }
      divide(xx) {
        return this.divideToRef(xx, new jx)
      }
      divideToRef(xx, Hx) {
        const Ox = this._m,
          rx = xx.m,
          Kx = Hx._m;
        for (let hx = 0; hx < 16; hx++) Kx[hx] = Ox[hx] / rx[hx];
        return Hx.markAsUpdated(), Hx
      }
      divideInPlace(xx) {
        const Hx = this._m,
          Ox = xx.m;
        for (let rx = 0; rx < 16; rx++) Hx[rx] /= Ox[rx];
        return this.markAsUpdated(), this
      }
      minimizeInPlace(xx) {
        const Hx = this._m,
          Ox = xx.m;
        for (let rx = 0; rx < 16; rx++) Hx[rx] = Math.min(Hx[rx], Ox[rx]);
        return this.markAsUpdated(), this
      }
      minimizeInPlaceFromFloats() {
        const xx = this._m;
        for (let Hx = 0; Hx < 16; Hx++) xx[Hx] = Math.min(xx[Hx], Hx < 0 || arguments.length <= Hx ? void 0 : arguments[Hx]);
        return this.markAsUpdated(), this
      }
      maximizeInPlace(xx) {
        const Hx = this._m,
          Ox = xx.m;
        for (let rx = 0; rx < 16; rx++) Hx[rx] = Math.max(Hx[rx], Ox[rx]);
        return this.markAsUpdated(), this
      }
      maximizeInPlaceFromFloats() {
        const xx = this._m;
        for (let Hx = 0; Hx < 16; Hx++) xx[Hx] = Math.max(xx[Hx], Hx < 0 || arguments.length <= Hx ? void 0 : arguments[Hx]);
        return this.markAsUpdated(), this
      }
      wi() {
        return this.negateToRef(new jx)
      }
      negateInPlace() {
        const xx = this._m;
        for (let Hx = 0; Hx < 16; Hx++) xx[Hx] = -xx[Hx];
        return this.markAsUpdated(), this
      }
      negateToRef(xx) {
        const Hx = this._m,
          Ox = xx._m;
        for (let rx = 0; rx < 16; rx++) Ox[rx] = -Hx[rx];
        return xx.markAsUpdated(), xx
      }
      equals(xx) {
        const Hx = xx;
        if (!Hx) return !1;
        if ((this._isIdentity || Hx._isIdentity) && !this._isIdentityDirty && !Hx._isIdentityDirty) return this._isIdentity && Hx._isIdentity;
        const Ox = this.m,
          rx = Hx.m;
        return Ox[0] === rx[0] && Ox[1] === rx[1] && Ox[2] === rx[2] && Ox[3] === rx[3] && Ox[4] === rx[4] && Ox[5] === rx[5] && Ox[6] === rx[6] && Ox[7] === rx[7] && Ox[8] === rx[8] && Ox[9] === rx[9] && Ox[10] === rx[10] && Ox[11] === rx[11] && Ox[12] === rx[12] && Ox[13] === rx[13] && Ox[14] === rx[14] && Ox[15] === rx[15]
      }
      equalsWithEpsilon(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ox = this._m,
          rx = xx.m;
        for (let Kx = 0; Kx < 16; Kx++)
          if (!(0, Jx.WithinEpsilon)(Ox[Kx], rx[Kx], Hx)) return !1;
        return !0
      }
      Ctx() {
        const xx = this._m;
        for (let Hx = 0; Hx < 16; Hx++)
          if (xx[Hx] != (Hx < 0 || arguments.length <= Hx ? void 0 : arguments[Hx])) return !1;
        return !0
      }
      floor() {
        return this.floorToRef(new jx)
      }
      floorToRef(xx) {
        const Hx = this._m,
          Ox = xx._m;
        for (let rx = 0; rx < 16; rx++) Ox[rx] = Math.floor(Hx[rx]);
        return xx.markAsUpdated(), xx
      }
      fract() {
        return this.fractToRef(new jx)
      }
      fractToRef(xx) {
        const Hx = this._m,
          Ox = xx._m;
        for (let rx = 0; rx < 16; rx++) Ox[rx] = Hx[rx] - Math.floor(Hx[rx]);
        return xx.markAsUpdated(), xx
      }
      clone() {
        const xx = new jx;
        return xx.xR(this), xx
      }
      getClassName() {
        return "Matrix"
      }
      getHashCode() {
        let xx = Dx(this._m[0]);
        for (let Hx = 1; Hx < 16; Hx++) xx = 397 * xx ^ Dx(this._m[Hx]);
        return xx
      }
      decomposeToTransformNode(xx) {
        return xx.rotationQuaternion = xx.rotationQuaternion || new Ix, this.decompose(xx.Co, xx.rotationQuaternion, xx.position)
      }
      decompose(xx, Hx, Ox, rx) {
        let Kx = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
        if (this._isIdentity) return Ox && Ox.NHx(0), xx && xx.NHx(1), Hx && Hx.BHx(0, 0, 0, 1), !0;
        const hx = this._m;
        if (Ox && Ox.BHx(hx[12], hx[13], hx[14]), (xx = xx || Nx.hj[0]).x = Math.sqrt(hx[0] * hx[0] + hx[1] * hx[1] + hx[2] * hx[2]), xx.y = Math.sqrt(hx[4] * hx[4] + hx[5] * hx[5] + hx[6] * hx[6]), xx.z = Math.sqrt(hx[8] * hx[8] + hx[9] * hx[9] + hx[10] * hx[10]), rx) {
          const Hx = (Kx ? rx.absoluteScaling.x : rx.Co.x) < 0 ? -1 : 1,
            Ox = (Kx ? rx.absoluteScaling.y : rx.Co.y) < 0 ? -1 : 1,
            hx = (Kx ? rx.absoluteScaling.z : rx.Co.z) < 0 ? -1 : 1;
          xx.x *= Hx, xx.y *= Ox, xx.z *= hx
        } else this.determinant() <= 0 && (xx.y *= -1);
        if (0 === xx._x || 0 === xx._y || 0 === xx._z) return Hx && Hx.BHx(0, 0, 0, 1), !1;
        if (Hx) {
          const Ox = 1 / xx._x,
            rx = 1 / xx._y,
            Kx = 1 / xx._z;
          jx.FromValuesToRef(hx[0] * Ox, hx[1] * Ox, hx[2] * Ox, 0, hx[4] * rx, hx[5] * rx, hx[6] * rx, 0, hx[8] * Kx, hx[9] * Kx, hx[10] * Kx, 0, 0, 0, 0, 1, Nx.Matrix[0]), Ix.FromRotationMatrixToRef(Nx.Matrix[0], Hx)
        }
        return !0
      }
      getRow(xx) {
        if (xx < 0 || xx > 3) return null;
        const Hx = 4 * xx;
        return new Xx(this._m[Hx + 0], this._m[Hx + 1], this._m[Hx + 2], this._m[Hx + 3])
      }
      getRowToRef(xx, Hx) {
        if (xx >= 0 && xx <= 3) {
          const Ox = 4 * xx;
          Hx.x = this._m[Ox + 0], Hx.y = this._m[Ox + 1], Hx.z = this._m[Ox + 2], Hx.w = this._m[Ox + 3]
        }
        return Hx
      }
      setRow(xx, Hx) {
        return this.setRowFromFloats(xx, Hx.x, Hx.y, Hx.z, Hx.w)
      }
      transpose() {
        const xx = new jx;
        return jx.TransposeToRef(this, xx), xx
      }
      transposeToRef(xx) {
        return jx.TransposeToRef(this, xx), xx
      }
      setRowFromFloats(xx, Hx, Ox, rx, Kx) {
        if (xx < 0 || xx > 3) return this;
        const hx = 4 * xx;
        return this._m[hx + 0] = Hx, this._m[hx + 1] = Ox, this._m[hx + 2] = rx, this._m[hx + 3] = Kx, this.markAsUpdated(), this
      }
      scale(xx) {
        const Hx = new jx;
        return this.scaleToRef(xx, Hx), Hx
      }
      scaleToRef(xx, Hx) {
        for (let Ox = 0; Ox < 16; Ox++) Hx._m[Ox] = this._m[Ox] * xx;
        return Hx.markAsUpdated(), Hx
      }
      scaleAndAddToRef(xx, Hx) {
        for (let Ox = 0; Ox < 16; Ox++) Hx._m[Ox] += this._m[Ox] * xx;
        return Hx.markAsUpdated(), Hx
      }
      scaleInPlace(xx) {
        const Hx = this._m;
        for (let Ox = 0; Ox < 16; Ox++) Hx[Ox] *= xx;
        return this.markAsUpdated(), this
      }
      toNormalMatrix(xx) {
        const Hx = Nx.Matrix[0];
        this.invertToRef(Hx), Hx.transposeToRef(xx);
        const Ox = xx._m;
        return jx.FromValuesToRef(Ox[0], Ox[1], Ox[2], 0, Ox[4], Ox[5], Ox[6], 0, Ox[8], Ox[9], Ox[10], 0, 0, 0, 0, 1, xx), xx
      }
      getRotationMatrix() {
        const xx = new jx;
        return this.getRotationMatrixToRef(xx), xx
      }
      getRotationMatrixToRef(xx) {
        const Hx = Nx.hj[0];
        if (!this.decompose(Hx)) return jx.IdentityToRef(xx), xx;
        const Ox = this._m,
          rx = 1 / Hx._x,
          Kx = 1 / Hx._y,
          hx = 1 / Hx._z;
        return jx.FromValuesToRef(Ox[0] * rx, Ox[1] * rx, Ox[2] * rx, 0, Ox[4] * Kx, Ox[5] * Kx, Ox[6] * Kx, 0, Ox[8] * hx, Ox[9] * hx, Ox[10] * hx, 0, 0, 0, 0, 1, xx), xx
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
        return this.multiplyToRef(fx, this), this
      }
      static FromArray(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        const Ox = new jx;
        return jx.FromArrayToRef(xx, Hx, Ox), Ox
      }
      static FromArrayToRef(xx, Hx, Ox) {
        for (let rx = 0; rx < 16; rx++) Ox._m[rx] = xx[rx + Hx];
        return Ox.markAsUpdated(), Ox
      }
      static FromFloat32ArrayToRefScaled(xx, Hx, Ox, rx) {
        return rx._m[0] = xx[0 + Hx] * Ox, rx._m[1] = xx[1 + Hx] * Ox, rx._m[2] = xx[2 + Hx] * Ox, rx._m[3] = xx[3 + Hx] * Ox, rx._m[4] = xx[4 + Hx] * Ox, rx._m[5] = xx[5 + Hx] * Ox, rx._m[6] = xx[6 + Hx] * Ox, rx._m[7] = xx[7 + Hx] * Ox, rx._m[8] = xx[8 + Hx] * Ox, rx._m[9] = xx[9 + Hx] * Ox, rx._m[10] = xx[10 + Hx] * Ox, rx._m[11] = xx[11 + Hx] * Ox, rx._m[12] = xx[12 + Hx] * Ox, rx._m[13] = xx[13 + Hx] * Ox, rx._m[14] = xx[14 + Hx] * Ox, rx._m[15] = xx[15 + Hx] * Ox, rx.markAsUpdated(), rx
      }
      static get IdentityReadOnly() {
        return jx._IdentityReadOnly
      }
      static FromValuesToRef(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, jx, Nx) {
        const Ax = Nx._m;
        Ax[0] = xx, Ax[1] = Hx, Ax[2] = Ox, Ax[3] = rx, Ax[4] = Kx, Ax[5] = hx, Ax[6] = cx, Ax[7] = Jx, Ax[8] = tx, Ax[9] = Sx, Ax[10] = Dx, Ax[11] = ox, Ax[12] = ix, Ax[13] = Xx, Ax[14] = Ix, Ax[15] = jx, Nx.markAsUpdated()
      }
      static FromValues(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx, ox, ix, Xx, Ix, Nx) {
        const Ax = new jx,
          fx = Ax._m;
        return fx[0] = xx, fx[1] = Hx, fx[2] = Ox, fx[3] = rx, fx[4] = Kx, fx[5] = hx, fx[6] = cx, fx[7] = Jx, fx[8] = tx, fx[9] = Sx, fx[10] = Dx, fx[11] = ox, fx[12] = ix, fx[13] = Xx, fx[14] = Ix, fx[15] = Nx, Ax.markAsUpdated(), Ax
      }
      static Compose(xx, Hx, Ox) {
        const rx = new jx;
        return jx.ComposeToRef(xx, Hx, Ox, rx), rx
      }
      static ComposeToRef(xx, Hx, Ox, rx) {
        const Kx = rx._m,
          hx = Hx._x,
          cx = Hx._y,
          Jx = Hx._z,
          tx = Hx._w,
          Sx = hx + hx,
          Dx = cx + cx,
          ox = Jx + Jx,
          ix = hx * Sx,
          Xx = hx * Dx,
          Ix = hx * ox,
          jx = cx * Dx,
          Nx = cx * ox,
          Ax = Jx * ox,
          fx = tx * Sx,
          Tx = tx * Dx,
          ax = tx * ox,
          Px = xx._x,
          zx = xx._y,
          Wx = xx._z;
        return Kx[0] = (1 - (jx + Ax)) * Px, Kx[1] = (Xx + ax) * Px, Kx[2] = (Ix - Tx) * Px, Kx[3] = 0, Kx[4] = (Xx - ax) * zx, Kx[5] = (1 - (ix + Ax)) * zx, Kx[6] = (Nx + fx) * zx, Kx[7] = 0, Kx[8] = (Ix + Tx) * Wx, Kx[9] = (Nx - fx) * Wx, Kx[10] = (1 - (ix + jx)) * Wx, Kx[11] = 0, Kx[12] = Ox._x, Kx[13] = Ox._y, Kx[14] = Ox._z, Kx[15] = 1, rx.markAsUpdated(), rx
      }
      static Identity() {
        const xx = jx.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
        return xx._updateIdentityStatus(!0), xx
      }
      static IdentityToRef(xx) {
        return jx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, xx), xx._updateIdentityStatus(!0), xx
      }
      static Zero() {
        const xx = jx.FromValues(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
        return xx._updateIdentityStatus(!1), xx
      }
      static RotationX(xx) {
        const Hx = new jx;
        return jx.RotationXToRef(xx, Hx), Hx
      }
      static Invert(xx) {
        const Hx = new jx;
        return xx.invertToRef(Hx), Hx
      }
      static RotationXToRef(xx, Hx) {
        const Ox = Math.sin(xx),
          rx = Math.cos(xx);
        return jx.FromValuesToRef(1, 0, 0, 0, 0, rx, Ox, 0, 0, -Ox, rx, 0, 0, 0, 0, 1, Hx), Hx._updateIdentityStatus(1 === rx && 0 === Ox), Hx
      }
      static RotationY(xx) {
        const Hx = new jx;
        return jx.RotationYToRef(xx, Hx), Hx
      }
      static RotationYToRef(xx, Hx) {
        const Ox = Math.sin(xx),
          rx = Math.cos(xx);
        return jx.FromValuesToRef(rx, 0, -Ox, 0, 0, 1, 0, 0, Ox, 0, rx, 0, 0, 0, 0, 1, Hx), Hx._updateIdentityStatus(1 === rx && 0 === Ox), Hx
      }
      static RotationZ(xx) {
        const Hx = new jx;
        return jx.RotationZToRef(xx, Hx), Hx
      }
      static RotationZToRef(xx, Hx) {
        const Ox = Math.sin(xx),
          rx = Math.cos(xx);
        return jx.FromValuesToRef(rx, Ox, 0, 0, -Ox, rx, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, Hx), Hx._updateIdentityStatus(1 === rx && 0 === Ox), Hx
      }
      static RotationAxis(xx, Hx) {
        const Ox = new jx;
        return jx.RotationAxisToRef(xx, Hx, Ox), Ox
      }
      static RotationAxisToRef(xx, Hx, Ox) {
        const rx = Math.sin(-Hx),
          Kx = Math.cos(-Hx),
          hx = 1 - Kx;
        xx = xx.normalizeToRef(Nx.hj[0]);
        const cx = Ox._m;
        return cx[0] = xx._x * xx._x * hx + Kx, cx[1] = xx._x * xx._y * hx - xx._z * rx, cx[2] = xx._x * xx._z * hx + xx._y * rx, cx[3] = 0, cx[4] = xx._y * xx._x * hx + xx._z * rx, cx[5] = xx._y * xx._y * hx + Kx, cx[6] = xx._y * xx._z * hx - xx._x * rx, cx[7] = 0, cx[8] = xx._z * xx._x * hx - xx._y * rx, cx[9] = xx._z * xx._y * hx + xx._x * rx, cx[10] = xx._z * xx._z * hx + Kx, cx[11] = 0, cx[12] = 0, cx[13] = 0, cx[14] = 0, cx[15] = 1, Ox.markAsUpdated(), Ox
      }
      static RotationAlignToRef(xx, Hx, Ox) {
        let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        const hx = ix.Dot(Hx, xx),
          cx = Ox._m;
        if (hx < -1 + rx.c) cx[0] = -1, cx[1] = 0, cx[2] = 0, cx[3] = 0, cx[4] = 0, cx[5] = Kx ? 1 : -1, cx[6] = 0, cx[7] = 0, cx[8] = 0, cx[9] = 0, cx[10] = Kx ? -1 : 1, cx[11] = 0;
        else {
          const Ox = ix.Cross(Hx, xx),
            rx = 1 / (1 + hx);
          cx[0] = Ox._x * Ox._x * rx + hx, cx[1] = Ox._y * Ox._x * rx - Ox._z, cx[2] = Ox._z * Ox._x * rx + Ox._y, cx[3] = 0, cx[4] = Ox._x * Ox._y * rx + Ox._z, cx[5] = Ox._y * Ox._y * rx + hx, cx[6] = Ox._z * Ox._y * rx - Ox._x, cx[7] = 0, cx[8] = Ox._x * Ox._z * rx - Ox._y, cx[9] = Ox._y * Ox._z * rx + Ox._x, cx[10] = Ox._z * Ox._z * rx + hx, cx[11] = 0
        }
        return cx[12] = 0, cx[13] = 0, cx[14] = 0, cx[15] = 1, Ox.markAsUpdated(), Ox
      }
      static RotationYawPitchRoll(xx, Hx, Ox) {
        const rx = new jx;
        return jx.RotationYawPitchRollToRef(xx, Hx, Ox, rx), rx
      }
      static RotationYawPitchRollToRef(xx, Hx, Ox, rx) {
        return Ix.RotationYawPitchRollToRef(xx, Hx, Ox, Nx.Quaternion[0]), Nx.Quaternion[0].toRotationMatrix(rx), rx
      }
      static Scaling(xx, Hx, Ox) {
        const rx = new jx;
        return jx.ScalingToRef(xx, Hx, Ox, rx), rx
      }
      static ScalingToRef(xx, Hx, Ox, rx) {
        return jx.FromValuesToRef(xx, 0, 0, 0, 0, Hx, 0, 0, 0, 0, Ox, 0, 0, 0, 0, 1, rx), rx._updateIdentityStatus(1 === xx && 1 === Hx && 1 === Ox), rx
      }
      static Translation(xx, Hx, Ox) {
        const rx = new jx;
        return jx.TranslationToRef(xx, Hx, Ox, rx), rx
      }
      static TranslationToRef(xx, Hx, Ox, rx) {
        return jx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, xx, Hx, Ox, 1, rx), rx._updateIdentityStatus(0 === xx && 0 === Hx && 0 === Ox), rx
      }
      static Lerp(xx, Hx, Ox) {
        const rx = new jx;
        return jx.LerpToRef(xx, Hx, Ox, rx), rx
      }
      static LerpToRef(xx, Hx, Ox, rx) {
        const Kx = rx._m,
          hx = xx.m,
          cx = Hx.m;
        for (let Jx = 0; Jx < 16; Jx++) Kx[Jx] = hx[Jx] * (1 - Ox) + cx[Jx] * Ox;
        return rx.markAsUpdated(), rx
      }
      static DecomposeLerp(xx, Hx, Ox) {
        const rx = new jx;
        return jx.DecomposeLerpToRef(xx, Hx, Ox, rx), rx
      }
      static DecomposeLerpToRef(xx, Hx, Ox, rx) {
        const Kx = Nx.hj[0],
          hx = Nx.Quaternion[0],
          cx = Nx.hj[1];
        xx.decompose(Kx, hx, cx);
        const Jx = Nx.hj[2],
          tx = Nx.Quaternion[1],
          Sx = Nx.hj[3];
        Hx.decompose(Jx, tx, Sx);
        const Dx = Nx.hj[4];
        ix.LerpToRef(Kx, Jx, Ox, Dx);
        const ox = Nx.Quaternion[2];
        Ix.SlerpToRef(hx, tx, Ox, ox);
        const Xx = Nx.hj[5];
        return ix.LerpToRef(cx, Sx, Ox, Xx), jx.ComposeToRef(Dx, ox, Xx, rx), rx
      }
      static LookAtLH(xx, Hx, Ox) {
        const rx = new jx;
        return jx.LookAtLHToRef(xx, Hx, Ox, rx), rx
      }
      static LookAtLHToRef(xx, Hx, Ox, rx) {
        const Kx = Nx.hj[0],
          hx = Nx.hj[1],
          cx = Nx.hj[2];
        Hx.subtractToRef(xx, cx), cx.normalize(), ix.CrossToRef(Ox, cx, Kx);
        const Jx = Kx.lengthSquared();
        0 === Jx ? Kx.x = 1 : Kx.normalizeFromLength(Math.sqrt(Jx)), ix.CrossToRef(cx, Kx, hx), hx.normalize();
        const tx = -ix.Dot(Kx, xx),
          Sx = -ix.Dot(hx, xx),
          Dx = -ix.Dot(cx, xx);
        return jx.FromValuesToRef(Kx._x, hx._x, cx._x, 0, Kx._y, hx._y, cx._y, 0, Kx._z, hx._z, cx._z, 0, tx, Sx, Dx, 1, rx), rx
      }
      static LookAtRH(xx, Hx, Ox) {
        const rx = new jx;
        return jx.LookAtRHToRef(xx, Hx, Ox, rx), rx
      }
      static LookAtRHToRef(xx, Hx, Ox, rx) {
        const Kx = Nx.hj[0],
          hx = Nx.hj[1],
          cx = Nx.hj[2];
        xx.subtractToRef(Hx, cx), cx.normalize(), ix.CrossToRef(Ox, cx, Kx);
        const Jx = Kx.lengthSquared();
        0 === Jx ? Kx.x = 1 : Kx.normalizeFromLength(Math.sqrt(Jx)), ix.CrossToRef(cx, Kx, hx), hx.normalize();
        const tx = -ix.Dot(Kx, xx),
          Sx = -ix.Dot(hx, xx),
          Dx = -ix.Dot(cx, xx);
        return jx.FromValuesToRef(Kx._x, hx._x, cx._x, 0, Kx._y, hx._y, cx._y, 0, Kx._z, hx._z, cx._z, 0, tx, Sx, Dx, 1, rx), rx
      }
      static LookDirectionLH(xx, Hx) {
        const Ox = new jx;
        return jx.LookDirectionLHToRef(xx, Hx, Ox), Ox
      }
      static LookDirectionLHToRef(xx, Hx, Ox) {
        const rx = Nx.hj[0];
        rx.xR(xx), rx.scaleInPlace(-1);
        const Kx = Nx.hj[1];
        return ix.CrossToRef(Hx, rx, Kx), jx.FromValuesToRef(Kx._x, Kx._y, Kx._z, 0, Hx._x, Hx._y, Hx._z, 0, rx._x, rx._y, rx._z, 0, 0, 0, 0, 1, Ox), Ox
      }
      static LookDirectionRH(xx, Hx) {
        const Ox = new jx;
        return jx.LookDirectionRHToRef(xx, Hx, Ox), Ox
      }
      static LookDirectionRHToRef(xx, Hx, Ox) {
        const rx = Nx.hj[2];
        return ix.CrossToRef(Hx, xx, rx), jx.FromValuesToRef(rx._x, rx._y, rx._z, 0, Hx._x, Hx._y, Hx._z, 0, xx._x, xx._y, xx._z, 0, 0, 0, 0, 1, Ox), Ox
      }
      static OrthoLH(xx, Hx, Ox, rx, Kx) {
        const hx = new jx;
        return jx.OrthoLHToRef(xx, Hx, Ox, rx, hx, Kx), hx
      }
      static OrthoLHToRef(xx, Hx, Ox, rx, Kx, hx) {
        const cx = 2 / xx,
          Jx = 2 / Hx,
          tx = 2 / (rx - Ox),
          Sx = -(rx + Ox) / (rx - Ox);
        return jx.FromValuesToRef(cx, 0, 0, 0, 0, Jx, 0, 0, 0, 0, tx, 0, 0, 0, Sx, 1, Kx), hx && Kx.multiplyToRef(fx, Kx), Kx._updateIdentityStatus(1 === cx && 1 === Jx && 1 === tx && 0 === Sx), Kx
      }
      static OrthoOffCenterLH(xx, Hx, Ox, rx, Kx, hx, cx) {
        const Jx = new jx;
        return jx.OrthoOffCenterLHToRef(xx, Hx, Ox, rx, Kx, hx, Jx, cx), Jx
      }
      static OrthoOffCenterLHToRef(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        const tx = 2 / (Hx - xx),
          Sx = 2 / (rx - Ox),
          Dx = 2 / (hx - Kx),
          ox = -(hx + Kx) / (hx - Kx),
          ix = (xx + Hx) / (xx - Hx),
          Xx = (rx + Ox) / (Ox - rx);
        return jx.FromValuesToRef(tx, 0, 0, 0, 0, Sx, 0, 0, 0, 0, Dx, 0, ix, Xx, ox, 1, cx), Jx && cx.multiplyToRef(fx, cx), cx.markAsUpdated(), cx
      }
      static ObliqueOffCenterLHToRef(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
        const ox = -cx * Math.cos(Jx),
          ix = -cx * Math.sin(Jx);
        return jx.TranslationToRef(0, 0, -tx, Nx.Matrix[1]), jx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, ox, ix, 1, 0, 0, 0, 0, 1, Nx.Matrix[0]), Nx.Matrix[1].multiplyToRef(Nx.Matrix[0], Nx.Matrix[0]), jx.TranslationToRef(0, 0, tx, Nx.Matrix[1]), Nx.Matrix[0].multiplyToRef(Nx.Matrix[1], Nx.Matrix[0]), jx.OrthoOffCenterLHToRef(xx, Hx, Ox, rx, Kx, hx, Sx, Dx), Nx.Matrix[0].multiplyToRef(Sx, Sx), Sx
      }
      static OrthoOffCenterRH(xx, Hx, Ox, rx, Kx, hx, cx) {
        const Jx = new jx;
        return jx.OrthoOffCenterRHToRef(xx, Hx, Ox, rx, Kx, hx, Jx, cx), Jx
      }
      static OrthoOffCenterRHToRef(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
        return jx.OrthoOffCenterLHToRef(xx, Hx, Ox, rx, Kx, hx, cx, Jx), cx._m[10] *= -1, cx
      }
      static ObliqueOffCenterRHToRef(xx, Hx, Ox, rx, Kx, hx, cx, Jx, tx, Sx, Dx) {
        const ox = cx * Math.cos(Jx),
          ix = cx * Math.sin(Jx);
        return jx.TranslationToRef(0, 0, tx, Nx.Matrix[1]), jx.FromValuesToRef(1, 0, 0, 0, 0, 1, 0, 0, ox, ix, 1, 0, 0, 0, 0, 1, Nx.Matrix[0]), Nx.Matrix[1].multiplyToRef(Nx.Matrix[0], Nx.Matrix[0]), jx.TranslationToRef(0, 0, -tx, Nx.Matrix[1]), Nx.Matrix[0].multiplyToRef(Nx.Matrix[1], Nx.Matrix[0]), jx.OrthoOffCenterRHToRef(xx, Hx, Ox, rx, Kx, hx, Sx, Dx), Nx.Matrix[0].multiplyToRef(Sx, Sx), Sx
      }
      static PerspectiveLH(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
        const cx = new jx,
          Jx = 2 * Ox / xx,
          tx = 2 * Ox / Hx,
          Sx = (rx + Ox) / (rx - Ox),
          Dx = -2 * rx * Ox / (rx - Ox),
          ox = Math.tan(hx);
        return jx.FromValuesToRef(Jx, 0, 0, 0, 0, tx, 0, ox, 0, 0, Sx, 1, 0, 0, Dx, 0, cx), Kx && cx.multiplyToRef(fx, cx), cx._updateIdentityStatus(!1), cx
      }
      static PerspectiveFovLH(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Jx = new jx;
        return jx.PerspectiveFovLHToRef(xx, Hx, Ox, rx, Jx, !0, Kx, hx, cx), Jx
      }
      static PerspectiveFovLHToRef(xx, Hx, Ox, rx, Kx) {
        let hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          cx = arguments.length > 6 ? arguments[6] : void 0,
          Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          tx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Sx = Ox,
          Dx = rx,
          ox = 1 / Math.tan(.5 * xx),
          ix = hx ? ox / Hx : ox,
          Xx = hx ? ox : ox * Hx,
          Ix = tx && 0 === Sx ? -1 : 0 !== Dx ? (Dx + Sx) / (Dx - Sx) : 1,
          Nx = tx && 0 === Sx ? 2 * Dx : 0 !== Dx ? -2 * Dx * Sx / (Dx - Sx) : -2 * Sx,
          Ax = Math.tan(Jx);
        return jx.FromValuesToRef(ix, 0, 0, 0, 0, Xx, 0, Ax, 0, 0, Ix, 1, 0, 0, Nx, 0, Kx), cx && Kx.multiplyToRef(fx, Kx), Kx._updateIdentityStatus(!1), Kx
      }
      static PerspectiveFovReverseLHToRef(xx, Hx, Ox, rx, Kx) {
        let hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          cx = arguments.length > 6 ? arguments[6] : void 0,
          Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const tx = 1 / Math.tan(.5 * xx),
          Sx = hx ? tx / Hx : tx,
          Dx = hx ? tx : tx * Hx,
          ox = Math.tan(Jx);
        return jx.FromValuesToRef(Sx, 0, 0, 0, 0, Dx, 0, ox, 0, 0, -Ox, 1, 0, 0, 1, 0, Kx), cx && Kx.multiplyToRef(fx, Kx), Kx._updateIdentityStatus(!1), Kx
      }
      static PerspectiveFovRH(xx, Hx, Ox, rx, Kx) {
        let hx = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
          cx = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
        const Jx = new jx;
        return jx.PerspectiveFovRHToRef(xx, Hx, Ox, rx, Jx, !0, Kx, hx, cx), Jx
      }
      static PerspectiveFovRHToRef(xx, Hx, Ox, rx, Kx) {
        let hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          cx = arguments.length > 6 ? arguments[6] : void 0,
          Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0,
          tx = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
        const Sx = Ox,
          Dx = rx,
          ox = 1 / Math.tan(.5 * xx),
          ix = hx ? ox / Hx : ox,
          Xx = hx ? ox : ox * Hx,
          Ix = tx && 0 === Sx ? 1 : 0 !== Dx ? -(Dx + Sx) / (Dx - Sx) : -1,
          Nx = tx && 0 === Sx ? 2 * Dx : 0 !== Dx ? -2 * Dx * Sx / (Dx - Sx) : -2 * Sx,
          Ax = Math.tan(Jx);
        return jx.FromValuesToRef(ix, 0, 0, 0, 0, Xx, 0, Ax, 0, 0, Ix, -1, 0, 0, Nx, 0, Kx), cx && Kx.multiplyToRef(fx, Kx), Kx._updateIdentityStatus(!1), Kx
      }
      static PerspectiveFovReverseRHToRef(xx, Hx, Ox, rx, Kx) {
        let hx = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
          cx = arguments.length > 6 ? arguments[6] : void 0,
          Jx = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : 0;
        const tx = 1 / Math.tan(.5 * xx),
          Sx = hx ? tx / Hx : tx,
          Dx = hx ? tx : tx * Hx,
          ox = Math.tan(Jx);
        return jx.FromValuesToRef(Sx, 0, 0, 0, 0, Dx, 0, ox, 0, 0, -Ox, -1, 0, 0, -1, 0, Kx), cx && Kx.multiplyToRef(fx, Kx), Kx._updateIdentityStatus(!1), Kx
      }
      static GetFinalMatrix(xx, Hx, Ox, rx, Kx, hx) {
        const cx = xx.width,
          Jx = xx.height,
          tx = xx.x,
          Sx = xx.y,
          Dx = jx.FromValues(cx / 2, 0, 0, 0, 0, -Jx / 2, 0, 0, 0, 0, hx - Kx, 0, tx + cx / 2, Jx / 2 + Sx, Kx, 1),
          ox = new jx;
        return Hx.multiplyToRef(Ox, ox), ox.multiplyToRef(rx, ox), ox.multiplyToRef(Dx, ox)
      }
      static GetAsMatrix2x2(xx) {
        const Hx = xx.m,
          Ox = [Hx[0], Hx[1], Hx[4], Hx[5]];
        return hx.e.MatrixUse64Bits ? Ox : new Float32Array(Ox)
      }
      static GetAsMatrix3x3(xx) {
        const Hx = xx.m,
          Ox = [Hx[0], Hx[1], Hx[2], Hx[4], Hx[5], Hx[6], Hx[8], Hx[9], Hx[10]];
        return hx.e.MatrixUse64Bits ? Ox : new Float32Array(Ox)
      }
      static Transpose(xx) {
        const Hx = new jx;
        return jx.TransposeToRef(xx, Hx), Hx
      }
      static TransposeToRef(xx, Hx) {
        const Ox = xx.m,
          rx = Ox[0],
          Kx = Ox[4],
          hx = Ox[8],
          cx = Ox[12],
          Jx = Ox[1],
          tx = Ox[5],
          Sx = Ox[9],
          Dx = Ox[13],
          ox = Ox[2],
          ix = Ox[6],
          Xx = Ox[10],
          Ix = Ox[14],
          jx = Ox[3],
          Nx = Ox[7],
          Ax = Ox[11],
          fx = Ox[15],
          Tx = Hx._m;
        return Tx[0] = rx, Tx[1] = Kx, Tx[2] = hx, Tx[3] = cx, Tx[4] = Jx, Tx[5] = tx, Tx[6] = Sx, Tx[7] = Dx, Tx[8] = ox, Tx[9] = ix, Tx[10] = Xx, Tx[11] = Ix, Tx[12] = jx, Tx[13] = Nx, Tx[14] = Ax, Tx[15] = fx, Hx.markAsUpdated(), Hx._updateIdentityStatus(xx._isIdentity, xx._isIdentityDirty), Hx
      }
      static Reflection(xx) {
        const Hx = new jx;
        return jx.ReflectionToRef(xx, Hx), Hx
      }
      static ReflectionToRef(xx, Hx) {
        xx.normalize();
        const Ox = xx.normal.x,
          rx = xx.normal.y,
          Kx = xx.normal.z,
          hx = -2 * Ox,
          cx = -2 * rx,
          Jx = -2 * Kx;
        return jx.FromValuesToRef(hx * Ox + 1, cx * Ox, Jx * Ox, 0, hx * rx, cx * rx + 1, Jx * rx, 0, hx * Kx, cx * Kx, Jx * Kx + 1, 0, hx * xx.d, cx * xx.d, Jx * xx.d, 1, Hx), Hx
      }
      static FromXYZAxesToRef(xx, Hx, Ox, rx) {
        return jx.FromValuesToRef(xx._x, xx._y, xx._z, 0, Hx._x, Hx._y, Hx._z, 0, Ox._x, Ox._y, Ox._z, 0, 0, 0, 0, 1, rx), rx
      }
      static FromQuaternionToRef(xx, Hx) {
        const Ox = xx._x * xx._x,
          rx = xx._y * xx._y,
          Kx = xx._z * xx._z,
          hx = xx._x * xx._y,
          cx = xx._z * xx._w,
          Jx = xx._z * xx._x,
          tx = xx._y * xx._w,
          Sx = xx._y * xx._z,
          Dx = xx._x * xx._w;
        return Hx._m[0] = 1 - 2 * (rx + Kx), Hx._m[1] = 2 * (hx + cx), Hx._m[2] = 2 * (Jx - tx), Hx._m[3] = 0, Hx._m[4] = 2 * (hx - cx), Hx._m[5] = 1 - 2 * (Kx + Ox), Hx._m[6] = 2 * (Sx + Dx), Hx._m[7] = 0, Hx._m[8] = 2 * (Jx + tx), Hx._m[9] = 2 * (Sx - Dx), Hx._m[10] = 1 - 2 * (rx + Ox), Hx._m[11] = 0, Hx._m[12] = 0, Hx._m[13] = 0, Hx._m[14] = 0, Hx._m[15] = 1, Hx.markAsUpdated(), Hx
      }
    }
    jx._IdentityReadOnly = jx.Identity();
    class Nx {}
    Nx.hj = (0, Kx.c)(11, ix.Zero), Nx.Matrix = (0, Kx.c)(2, jx.Identity), Nx.Quaternion = (0, Kx.c)(3, Ix.Zero);
    class Ax {}
    Ax.Vector2 = (0, Kx.c)(3, ox.Zero), Ax.hj = (0, Kx.c)(13, ix.Zero), Ax.Vector4 = (0, Kx.c)(3, Xx.Zero), Ax.Quaternion = (0, Kx.c)(3, Ix.Zero), Ax.Matrix = (0, Kx.c)(8, jx.Identity);
    const fx = jx.FromValues(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, .5, 0, 0, 0, .5, 1);
    let Tx = !1;

    function ax() {
      Tx || (Tx = !0, Object.defineProperties(ox.prototype, {
        dimension: {
          value: [2]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ix.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Xx.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Ix.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(jx.prototype, {
        dimension: {
          value: [4, 4]
        },
        rank: {
          value: 2
        }
      }), (0, Sx.f)("BABYLON.Vector2", ox), (0, Sx.f)("BABYLON.Vector3", ix), (0, Sx.f)("BABYLON.Vector4", Xx), (0, Sx.f)("BABYLON.Matrix", jx))
    }
  },
  39463: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    const rx = "undefined" !== typeof WeakRef;
    class Kx {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        this.initialize(xx, Hx, Ox, rx)
      }
      initialize(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0;
        return this.mask = xx, this.skipNextObservers = Hx, this.target = Ox, this.currentTarget = rx, this
      }
    }
    class hx {
      constructor(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        this.callback = xx, this.mask = Hx, this.scope = Ox, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
      }
      remove() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        this._remove && this._remove(xx)
      }
    }
    class cx {
      static FromPromise(xx, Hx) {
        const Ox = new cx;
        return xx.then((xx => {
          Ox.notifyObservers(xx)
        })).catch((xx => {
          if (!Hx) throw xx;
          Hx.notifyObservers(xx)
        })), Ox
      }
      get observers() {
        return this._observers
      }
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        this.notifyIfTriggered = Hx, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Kx(0), xx && (this._onObserverAdded = xx)
      }
      add(xx) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          Ox = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (!xx) return null;
        const Kx = new hx(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
        Kx.unregisterOnNextCall = Ox, Hx ? this._observers.unshift(Kx) : this._observers.push(Kx), this._onObserverAdded && this._onObserverAdded(Kx), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Kx, this._lastNotifiedValue);
        const cx = rx ? new WeakRef(this) : {
          deref: () => this
        };
        return Kx._remove = function() {
          let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          const Hx = cx.deref();
          Hx && (xx ? Hx.remove(Kx) : Hx._remove(Kx))
        }, Kx
      }
      addOnce(xx) {
        return this.add(xx, void 0, void 0, void 0, !0)
      }
      remove(xx) {
        if (!xx) return !1;
        xx._remove = null;
        return -1 !== this._observers.indexOf(xx) && (this._deferUnregister(xx), !0)
      }
      removeCallback(xx, Hx) {
        for (let Ox = 0; Ox < this._observers.length; Ox++) {
          const rx = this._observers[Ox];
          if (!rx._willBeUnregistered && (rx.callback === xx && (!Hx || Hx === rx.scope))) return this._deferUnregister(rx), !0
        }
        return !1
      }
      _deferUnregister(xx) {
        xx._willBeUnregistered || (this._numObserversMarkedAsDeleted++, xx.unregisterOnNextCall = !1, xx._willBeUnregistered = !0, setTimeout((() => {
          this._remove(xx)
        }), 0))
      }
      _remove(xx) {
        let Hx = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        if (!xx) return !1;
        const Ox = this._observers.indexOf(xx);
        return -1 !== Ox && (Hx && this._numObserversMarkedAsDeleted--, this._observers.splice(Ox, 1), !0)
      }
      makeObserverTopPriority(xx) {
        this._remove(xx, !1), this._observers.unshift(xx)
      }
      makeObserverBottomPriority(xx) {
        this._remove(xx, !1), this._observers.push(xx)
      }
      notifyObservers(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
          Ox = arguments.length > 2 ? arguments[2] : void 0,
          rx = arguments.length > 3 ? arguments[3] : void 0,
          Kx = arguments.length > 4 ? arguments[4] : void 0;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = xx), !this._observers.length) return !0;
        const hx = this._eventState;
        hx.mask = Hx, hx.target = Ox, hx.currentTarget = rx, hx.skipNextObservers = !1, hx.lastReturnValue = xx, hx.userInfo = Kx;
        for (const cx of this._observers)
          if (!cx._willBeUnregistered && (cx.mask & Hx && (cx.unregisterOnNextCall && this._deferUnregister(cx), cx.scope ? hx.lastReturnValue = cx.callback.apply(cx.scope, [xx, hx]) : hx.lastReturnValue = cx.callback(xx, hx)), hx.skipNextObservers)) return !1;
        return !0
      }
      notifyObserver(xx, Hx) {
        let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
        if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = Hx), xx._willBeUnregistered) return;
        const rx = this._eventState;
        rx.mask = Ox, rx.skipNextObservers = !1, xx.unregisterOnNextCall && this._deferUnregister(xx), xx.callback(Hx, rx)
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
        const xx = new cx;
        return xx._observers = this._observers.slice(0), xx
      }
      hasSpecificMask() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
        for (const Hx of this._observers)
          if (Hx.mask & xx || Hx.mask === xx) return !0;
        return !1
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);