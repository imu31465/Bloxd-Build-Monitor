export const id = 298;
export const ids = [298];
export const modules = {
  40779: (xx, px, gx) => {
    gx.d(px, {
      b: () => sx,
      c: () => ax,
      d: () => lx,
      g: () => wx
    });
    var Zx = gx(40677),
      Px = gx(40670),
      Ux = gx(40700),
      bx = gx(40711);

    function Fx(xx) {
      return Math.pow(xx, Px.i)
    }

    function fx(xx) {
      return xx <= .04045 ? .0773993808 * xx : Math.pow(.947867299 * (xx + .055), 2.4)
    }

    function zx(xx) {
      return Math.pow(xx, Px.f)
    }

    function kx(xx) {
      return xx <= .0031308 ? 12.92 * xx : 1.055 * Math.pow(xx, .41666) - .055
    }
    class sx {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = xx, this.g = px, this.b = gx
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let xx = 255 * this.r | 0;
        return xx = 397 * xx ^ 255 * this.g, xx = 397 * xx ^ 255 * this.b, xx
      }
      toArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xx[px] = this.r, xx[px + 1] = this.g, xx[px + 2] = this.b, this
      }
      ps(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return sx.FromArrayToRef(xx, px, this), this
      }
      toColor4() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new ax(this.r, this.g, this.b, xx)
      }
      dbx() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(xx) {
        return new sx(this.r * xx.r, this.g * xx.g, this.b * xx.b)
      }
      multiplyToRef(xx, px) {
        return px.r = this.r * xx.r, px.g = this.g * xx.g, px.b = this.b * xx.b, px
      }
      multiplyInPlace(xx) {
        return this.r *= xx.r, this.g *= xx.g, this.b *= xx.b, this
      }
      multiplyByFloats(xx, px, gx) {
        return new sx(this.r * xx, this.g * px, this.b * gx)
      }
      divide(xx) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(xx, px) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(xx) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(xx) {
        return this.minimizeInPlaceFromFloats(xx.r, xx.g, xx.b)
      }
      maximizeInPlace(xx) {
        return this.maximizeInPlaceFromFloats(xx.r, xx.g, xx.b)
      }
      minimizeInPlaceFromFloats(xx, px, gx) {
        return this.r = Math.min(xx, this.r), this.g = Math.min(px, this.g), this.b = Math.min(gx, this.b), this
      }
      maximizeInPlaceFromFloats(xx, px, gx) {
        return this.r = Math.max(xx, this.r), this.g = Math.max(px, this.g), this.b = Math.max(gx, this.b), this
      }
      floorToRef(xx) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(xx) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(xx) {
        return xx && this.r === xx.r && this.g === xx.g && this.b === xx.b
      }
      equalsFloats(xx, px, gx) {
        return this.rzx(xx, px, gx)
      }
      rzx(xx, px, gx) {
        return this.r === xx && this.g === px && this.b === gx
      }
      equalsWithEpsilon(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px.e;
        return (0, Ux.WithinEpsilon)(this.r, xx.r, px) && (0, Ux.WithinEpsilon)(this.g, xx.g, px) && (0, Ux.WithinEpsilon)(this.b, xx.b, px)
      }
      kI() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(xx) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(xx) {
        return new sx(this.r * xx, this.g * xx, this.b * xx)
      }
      scaleInPlace(xx) {
        return this.r *= xx, this.g *= xx, this.b *= xx, this
      }
      scaleToRef(xx, px) {
        return px.r = this.r * xx, px.g = this.g * xx, px.b = this.b * xx, px
      }
      scaleAndAddToRef(xx, px) {
        return px.r += this.r * xx, px.g += this.g * xx, px.b += this.b * xx, px
      }
      clampToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        return gx.r = (0, Ux.Clamp)(this.r, xx, px), gx.g = (0, Ux.Clamp)(this.g, xx, px), gx.b = (0, Ux.Clamp)(this.b, xx, px), gx
      }
      add(xx) {
        return new sx(this.r + xx.r, this.g + xx.g, this.b + xx.b)
      }
      addInPlace(xx) {
        return this.r += xx.r, this.g += xx.g, this.b += xx.b, this
      }
      addInPlaceFromFloats(xx, px, gx) {
        return this.r += xx, this.g += px, this.b += gx, this
      }
      addToRef(xx, px) {
        return px.r = this.r + xx.r, px.g = this.g + xx.g, px.b = this.b + xx.b, px
      }
      subtract(xx) {
        return new sx(this.r - xx.r, this.g - xx.g, this.b - xx.b)
      }
      subtractToRef(xx, px) {
        return px.r = this.r - xx.r, px.g = this.g - xx.g, px.b = this.b - xx.b, px
      }
      wzx(xx) {
        return this.r -= xx.r, this.g -= xx.g, this.b -= xx.b, this
      }
      subtractFromFloats(xx, px, gx) {
        return new sx(this.r - xx, this.g - px, this.b - gx)
      }
      subtractFromFloatsToRef(xx, px, gx, Zx) {
        return Zx.r = this.r - xx, Zx.g = this.g - px, Zx.b = this.b - gx, Zx
      }
      clone() {
        return new sx(this.r, this.g, this.b)
      }
      iJ(xx) {
        return this.r = xx.r, this.g = xx.g, this.b = xx.b, this
      }
      Egx(xx, px, gx) {
        return this.r = xx, this.g = px, this.b = gx, this
      }
      set(xx, px, gx) {
        return this.Egx(xx, px, gx)
      }
      dgx(xx) {
        return this.r = this.g = this.b = xx, this
      }
      toHexString() {
        const xx = Math.round(255 * this.r),
          px = Math.round(255 * this.g),
          gx = Math.round(255 * this.b);
        return "#" + (0, Ux.ToHex)(xx) + (0, Ux.ToHex)(px) + (0, Ux.ToHex)(gx)
      }
      fromHexString(xx) {
        return "#" !== xx.substring(0, 1) || 7 !== xx.length || (this.r = parseInt(xx.substring(1, 3), 16) / 255, this.g = parseInt(xx.substring(3, 5), 16) / 255, this.b = parseInt(xx.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new sx)
      }
      toHSVToRef(xx) {
        const px = this.r,
          gx = this.g,
          Zx = this.b,
          Px = Math.max(px, gx, Zx),
          Ux = Math.min(px, gx, Zx);
        let bx = 0,
          Fx = 0;
        const fx = Px,
          zx = Px - Ux;
        return 0 !== Px && (Fx = zx / Px), Px != Ux && (Px == px ? (bx = (gx - Zx) / zx, gx < Zx && (bx += 6)) : Px == gx ? bx = (Zx - px) / zx + 2 : Px == Zx && (bx = (px - gx) / zx + 4), bx *= 60), xx.r = bx, xx.g = Fx, xx.b = fx, xx
      }
      toLinearSpace() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = new sx;
        return this.toLinearSpaceToRef(px, xx), px
      }
      toLinearSpaceToRef(xx) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = fx(this.r), xx.g = fx(this.g), xx.b = fx(this.b)) : (xx.r = Fx(this.r), xx.g = Fx(this.g), xx.b = Fx(this.b)), this
      }
      toGammaSpace() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = new sx;
        return this.toGammaSpaceToRef(px, xx), px
      }
      toGammaSpaceToRef(xx) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = kx(this.r), xx.g = kx(this.g), xx.b = kx(this.b)) : (xx.r = zx(this.r), xx.g = zx(this.g), xx.b = zx(this.b)), this
      }
      static HSVtoRGBToRef(xx, px, gx, Zx) {
        const Px = gx * px,
          Ux = xx / 60,
          bx = Px * (1 - Math.abs(Ux % 2 - 1));
        let Fx = 0,
          fx = 0,
          zx = 0;
        Ux >= 0 && Ux <= 1 ? (Fx = Px, fx = bx) : Ux >= 1 && Ux <= 2 ? (Fx = bx, fx = Px) : Ux >= 2 && Ux <= 3 ? (fx = Px, zx = bx) : Ux >= 3 && Ux <= 4 ? (fx = bx, zx = Px) : Ux >= 4 && Ux <= 5 ? (Fx = bx, zx = Px) : Ux >= 5 && Ux <= 6 && (Fx = Px, zx = bx);
        const kx = gx - Px;
        return Zx.r = Fx + kx, Zx.g = fx + kx, Zx.b = zx + kx, Zx
      }
      static FromHSV(xx, px, gx) {
        const Zx = new sx(0, 0, 0);
        return sx.HSVtoRGBToRef(xx, px, gx, Zx), Zx
      }
      static FromHexString(xx) {
        return new sx(0, 0, 0).fromHexString(xx)
      }
      static FromArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new sx(xx[px], xx[px + 1], xx[px + 2])
      }
      static FromArrayToRef(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        gx.r = xx[px], gx.g = xx[px + 1], gx.b = xx[px + 2]
      }
      static FromInts(xx, px, gx) {
        return new sx(xx / 255, px / 255, gx / 255)
      }
      static Lerp(xx, px, gx) {
        const Zx = new sx(0, 0, 0);
        return sx.LerpToRef(xx, px, gx, Zx), Zx
      }
      static LerpToRef(xx, px, gx, Zx) {
        Zx.r = xx.r + (px.r - xx.r) * gx, Zx.g = xx.g + (px.g - xx.g) * gx, Zx.b = xx.b + (px.b - xx.b) * gx
      }
      static Hermite(xx, px, gx, Zx, Px) {
        const Ux = Px * Px,
          bx = Px * Ux,
          Fx = 2 * bx - 3 * Ux + 1,
          fx = -2 * bx + 3 * Ux,
          zx = bx - 2 * Ux + Px,
          kx = bx - Ux,
          ax = xx.r * Fx + gx.r * fx + px.r * zx + Zx.r * kx,
          wx = xx.g * Fx + gx.g * fx + px.g * zx + Zx.g * kx,
          Nx = xx.b * Fx + gx.b * fx + px.b * zx + Zx.b * kx;
        return new sx(ax, wx, Nx)
      }
      static Hermite1stDerivative(xx, px, gx, Zx, Px) {
        const Ux = sx.Black();
        return this.Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux), Ux
      }
      static Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux) {
        const bx = Px * Px;
        Ux.r = 6 * (bx - Px) * xx.r + (3 * bx - 4 * Px + 1) * px.r + 6 * (-bx + Px) * gx.r + (3 * bx - 2 * Px) * Zx.r, Ux.g = 6 * (bx - Px) * xx.g + (3 * bx - 4 * Px + 1) * px.g + 6 * (-bx + Px) * gx.g + (3 * bx - 2 * Px) * Zx.g, Ux.b = 6 * (bx - Px) * xx.b + (3 * bx - 4 * Px + 1) * px.b + 6 * (-bx + Px) * gx.b + (3 * bx - 2 * Px) * Zx.b
      }
      static Red() {
        return new sx(1, 0, 0)
      }
      static Green() {
        return new sx(0, 1, 0)
      }
      static Blue() {
        return new sx(0, 0, 1)
      }
      static Black() {
        return new sx(0, 0, 0)
      }
      static get BlackReadOnly() {
        return sx._BlackReadOnly
      }
      static White() {
        return new sx(1, 1, 1)
      }
      static Purple() {
        return new sx(.5, 0, .5)
      }
      static Magenta() {
        return new sx(1, 0, 1)
      }
      static Yellow() {
        return new sx(1, 1, 0)
      }
      static Gray() {
        return new sx(.5, .5, .5)
      }
      static Teal() {
        return new sx(0, 1, 1)
      }
      static Random() {
        return new sx(Math.random(), Math.random(), Math.random())
      }
    }
    sx._V8PerformanceHack = new sx(.5, .5, .5), sx._BlackReadOnly = sx.Black();
    class ax {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = xx, this.g = px, this.b = gx, this.a = Zx
      }
      dbx() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xx[px] = this.r, xx[px + 1] = this.g, xx[px + 2] = this.b, xx[px + 3] = this.a, this
      }
      ps(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = xx[px], this.g = xx[px + 1], this.b = xx[px + 2], this.a = xx[px + 3], this
      }
      equals(xx) {
        return xx && this.r === xx.r && this.g === xx.g && this.b === xx.b && this.a === xx.a
      }
      add(xx) {
        return new ax(this.r + xx.r, this.g + xx.g, this.b + xx.b, this.a + xx.a)
      }
      addToRef(xx, px) {
        return px.r = this.r + xx.r, px.g = this.g + xx.g, px.b = this.b + xx.b, px.a = this.a + xx.a, px
      }
      addInPlace(xx) {
        return this.r += xx.r, this.g += xx.g, this.b += xx.b, this.a += xx.a, this
      }
      addInPlaceFromFloats(xx, px, gx, Zx) {
        return this.r += xx, this.g += px, this.b += gx, this.a += Zx, this
      }
      subtract(xx) {
        return new ax(this.r - xx.r, this.g - xx.g, this.b - xx.b, this.a - xx.a)
      }
      subtractToRef(xx, px) {
        return px.r = this.r - xx.r, px.g = this.g - xx.g, px.b = this.b - xx.b, px.a = this.a - xx.a, px
      }
      wzx(xx) {
        return this.r -= xx.r, this.g -= xx.g, this.b -= xx.b, this.a -= xx.a, this
      }
      subtractFromFloats(xx, px, gx, Zx) {
        return new ax(this.r - xx, this.g - px, this.b - gx, this.a - Zx)
      }
      subtractFromFloatsToRef(xx, px, gx, Zx, Px) {
        return Px.r = this.r - xx, Px.g = this.g - px, Px.b = this.b - gx, Px.a = this.a - Zx, Px
      }
      scale(xx) {
        return new ax(this.r * xx, this.g * xx, this.b * xx, this.a * xx)
      }
      scaleInPlace(xx) {
        return this.r *= xx, this.g *= xx, this.b *= xx, this.a *= xx, this
      }
      scaleToRef(xx, px) {
        return px.r = this.r * xx, px.g = this.g * xx, px.b = this.b * xx, px.a = this.a * xx, px
      }
      scaleAndAddToRef(xx, px) {
        return px.r += this.r * xx, px.g += this.g * xx, px.b += this.b * xx, px.a += this.a * xx, px
      }
      clampToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        return gx.r = (0, Ux.Clamp)(this.r, xx, px), gx.g = (0, Ux.Clamp)(this.g, xx, px), gx.b = (0, Ux.Clamp)(this.b, xx, px), gx.a = (0, Ux.Clamp)(this.a, xx, px), gx
      }
      multiply(xx) {
        return new ax(this.r * xx.r, this.g * xx.g, this.b * xx.b, this.a * xx.a)
      }
      multiplyToRef(xx, px) {
        return px.r = this.r * xx.r, px.g = this.g * xx.g, px.b = this.b * xx.b, px.a = this.a * xx.a, px
      }
      multiplyInPlace(xx) {
        return this.r *= xx.r, this.g *= xx.g, this.b *= xx.b, this.a *= xx.a, this
      }
      multiplyByFloats(xx, px, gx, Zx) {
        return new ax(this.r * xx, this.g * px, this.b * gx, this.a * Zx)
      }
      divide(xx) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(xx, px) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(xx) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(xx) {
        return this.r = Math.min(this.r, xx.r), this.g = Math.min(this.g, xx.g), this.b = Math.min(this.b, xx.b), this.a = Math.min(this.a, xx.a), this
      }
      maximizeInPlace(xx) {
        return this.r = Math.max(this.r, xx.r), this.g = Math.max(this.g, xx.g), this.b = Math.max(this.b, xx.b), this.a = Math.max(this.a, xx.a), this
      }
      minimizeInPlaceFromFloats(xx, px, gx, Zx) {
        return this.r = Math.min(xx, this.r), this.g = Math.min(px, this.g), this.b = Math.min(gx, this.b), this.a = Math.min(Zx, this.a), this
      }
      maximizeInPlaceFromFloats(xx, px, gx, Zx) {
        return this.r = Math.max(xx, this.r), this.g = Math.max(px, this.g), this.b = Math.max(gx, this.b), this.a = Math.max(Zx, this.a), this
      }
      floorToRef(xx) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(xx) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      kI() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(xx) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px.e;
        return (0, Ux.WithinEpsilon)(this.r, xx.r, px) && (0, Ux.WithinEpsilon)(this.g, xx.g, px) && (0, Ux.WithinEpsilon)(this.b, xx.b, px) && (0, Ux.WithinEpsilon)(this.a, xx.a, px)
      }
      rzx(xx, px, gx, Zx) {
        return this.r === xx && this.g === px && this.b === gx && this.a === Zx
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let xx = 255 * this.r | 0;
        return xx = 397 * xx ^ 255 * this.g, xx = 397 * xx ^ 255 * this.b, xx = 397 * xx ^ 255 * this.a, xx
      }
      clone() {
        return (new ax).iJ(this)
      }
      iJ(xx) {
        return this.r = xx.r, this.g = xx.g, this.b = xx.b, this.a = xx.a, this
      }
      Egx(xx, px, gx, Zx) {
        return this.r = xx, this.g = px, this.b = gx, this.a = Zx, this
      }
      set(xx, px, gx, Zx) {
        return this.Egx(xx, px, gx, Zx)
      }
      dgx(xx) {
        return this.r = this.g = this.b = this.a = xx, this
      }
      toHexString() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = Math.round(255 * this.r),
          gx = Math.round(255 * this.g),
          Zx = Math.round(255 * this.b);
        if (xx) return "#" + (0, Ux.ToHex)(px) + (0, Ux.ToHex)(gx) + (0, Ux.ToHex)(Zx);
        const Px = Math.round(255 * this.a);
        return "#" + (0, Ux.ToHex)(px) + (0, Ux.ToHex)(gx) + (0, Ux.ToHex)(Zx) + (0, Ux.ToHex)(Px)
      }
      fromHexString(xx) {
        return "#" !== xx.substring(0, 1) || 9 !== xx.length && 7 !== xx.length || (this.r = parseInt(xx.substring(1, 3), 16) / 255, this.g = parseInt(xx.substring(3, 5), 16) / 255, this.b = parseInt(xx.substring(5, 7), 16) / 255, 9 === xx.length && (this.a = parseInt(xx.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = new ax;
        return this.toLinearSpaceToRef(px, xx), px
      }
      toLinearSpaceToRef(xx) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = fx(this.r), xx.g = fx(this.g), xx.b = fx(this.b)) : (xx.r = Fx(this.r), xx.g = Fx(this.g), xx.b = Fx(this.b)), xx.a = this.a, this
      }
      toGammaSpace() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = new ax;
        return this.toGammaSpaceToRef(px, xx), px
      }
      toGammaSpaceToRef(xx) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = kx(this.r), xx.g = kx(this.g), xx.b = kx(this.b)) : (xx.r = zx(this.r), xx.g = zx(this.g), xx.b = zx(this.b)), xx.a = this.a, this
      }
      static FromHexString(xx) {
        return "#" !== xx.substring(0, 1) || 9 !== xx.length && 7 !== xx.length ? new ax(0, 0, 0, 0) : new ax(0, 0, 0, 1).fromHexString(xx)
      }
      static Lerp(xx, px, gx) {
        return ax.LerpToRef(xx, px, gx, new ax)
      }
      static LerpToRef(xx, px, gx, Zx) {
        return Zx.r = xx.r + (px.r - xx.r) * gx, Zx.g = xx.g + (px.g - xx.g) * gx, Zx.b = xx.b + (px.b - xx.b) * gx, Zx.a = xx.a + (px.a - xx.a) * gx, Zx
      }
      static Hermite(xx, px, gx, Zx, Px) {
        const Ux = Px * Px,
          bx = Px * Ux,
          Fx = 2 * bx - 3 * Ux + 1,
          fx = -2 * bx + 3 * Ux,
          zx = bx - 2 * Ux + Px,
          kx = bx - Ux,
          sx = xx.r * Fx + gx.r * fx + px.r * zx + Zx.r * kx,
          wx = xx.g * Fx + gx.g * fx + px.g * zx + Zx.g * kx,
          Nx = xx.b * Fx + gx.b * fx + px.b * zx + Zx.b * kx,
          lx = xx.a * Fx + gx.a * fx + px.a * zx + Zx.a * kx;
        return new ax(sx, wx, Nx, lx)
      }
      static Hermite1stDerivative(xx, px, gx, Zx, Px) {
        const Ux = new ax;
        return this.Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux), Ux
      }
      static Hermite1stDerivativeToRef(xx, px, gx, Zx, Px, Ux) {
        const bx = Px * Px;
        Ux.r = 6 * (bx - Px) * xx.r + (3 * bx - 4 * Px + 1) * px.r + 6 * (-bx + Px) * gx.r + (3 * bx - 2 * Px) * Zx.r, Ux.g = 6 * (bx - Px) * xx.g + (3 * bx - 4 * Px + 1) * px.g + 6 * (-bx + Px) * gx.g + (3 * bx - 2 * Px) * Zx.g, Ux.b = 6 * (bx - Px) * xx.b + (3 * bx - 4 * Px + 1) * px.b + 6 * (-bx + Px) * gx.b + (3 * bx - 2 * Px) * Zx.b, Ux.a = 6 * (bx - Px) * xx.a + (3 * bx - 4 * Px + 1) * px.a + 6 * (-bx + Px) * gx.a + (3 * bx - 2 * Px) * Zx.a
      }
      static FromColor3(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ax(xx.r, xx.g, xx.b, px)
      }
      static FromArray(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ax(xx[px], xx[px + 1], xx[px + 2], xx[px + 3])
      }
      static FromArrayToRef(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          gx = arguments.length > 2 ? arguments[2] : void 0;
        gx.r = xx[px], gx.g = xx[px + 1], gx.b = xx[px + 2], gx.a = xx[px + 3]
      }
      static FromInts(xx, px, gx, Zx) {
        return new ax(xx / 255, px / 255, gx / 255, Zx / 255)
      }
      static CheckColors4(xx, px) {
        if (xx.length === 3 * px) {
          const px = [];
          for (let gx = 0; gx < xx.length; gx += 3) {
            const Zx = gx / 3 * 4;
            px[Zx] = xx[gx], px[Zx + 1] = xx[gx + 1], px[Zx + 2] = xx[gx + 2], px[Zx + 3] = 1
          }
          return px
        }
        return xx
      }
    }
    ax._V8PerformanceHack = new ax(.5, .5, .5, .5);
    class wx {}
    wx.Color3 = (0, Zx.d)(3, sx.Black), wx.Color4 = (0, Zx.d)(3, (() => new ax(0, 0, 0, 0)));
    let Nx = !1;

    function lx() {
      Nx || (Nx = !0, Object.defineProperties(sx.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ax.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, bx.f)("BABYLON.Color3", sx), (0, bx.f)("BABYLON.Color4", ax))
    }
  },
  40670: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => Zx,
      i: () => Px
    });
    const Zx = 1 / 2.2,
      Px = 2.2;
    Math.sqrt(5);
    let Ux = .001
  },
  40700: (xx, px, gx) => {
    function Zx(xx) {
      return parseInt(xx.toString().replace(/\W/g, ""))
    }

    function Px(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(xx - px) <= gx
    }

    function Ux(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return xx < px - Zx || xx > gx + Zx
    }

    function bx(xx, px) {
      return xx === px ? xx : Math.random() * (px - xx) + xx
    }

    function Fx(xx, px, gx) {
      return xx + (px - xx) * gx
    }

    function fx(xx, px, gx) {
      let Zx = Ix(px - xx, 360);
      return Zx > 180 && (Zx -= 360), xx + Zx * ax(gx)
    }

    function zx(xx, px, gx) {
      let Zx;
      return Zx = xx != px ? ax((gx - xx) / (px - xx)) : 0, Zx
    }

    function kx(xx, px, gx, Zx, Px) {
      const Ux = Px * Px,
        bx = Px * Ux;
      return xx * (2 * bx - 3 * Ux + 1) + gx * (-2 * bx + 3 * Ux) + px * (bx - 2 * Ux + Px) + Zx * (bx - Ux)
    }

    function sx(xx, px, gx, Zx, Px) {
      const Ux = Px * Px;
      return 6 * (Ux - Px) * xx + (3 * Ux - 4 * Px + 1) * px + 6 * (-Ux + Px) * gx + (3 * Ux - 2 * Px) * Zx
    }

    function ax(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(gx, Math.max(px, xx))
    }

    function wx(xx) {
      return xx -= 2 * Math.PI * Math.floor((xx + Math.PI) / (2 * Math.PI))
    }

    function Nx(xx) {
      const px = xx.toString(16);
      return xx <= 15 ? ("0" + px).toUpperCase() : px.toUpperCase()
    }

    function lx(xx) {
      if (Math.log2) return Math.floor(Math.log2(xx));
      if (xx < 0) return NaN;
      if (0 === xx) return -1 / 0;
      let px = 0;
      if (xx < 1) {
        for (; xx < 1;) px++, xx *= 2;
        px = -px
      } else if (xx > 1)
        for (; xx > 1;) px++, xx = Math.floor(xx / 2);
      return px
    }

    function Ix(xx, px) {
      return xx - Math.floor(xx / px) * px
    }

    function cx(xx, px, gx) {
      return (xx - px) / (gx - px)
    }

    function vx(xx, px, gx) {
      return xx * (gx - px) + px
    }

    function dx(xx, px) {
      let gx = Ix(px - xx, 360);
      return gx > 180 && (gx -= 360), gx
    }

    function Yx(xx, px) {
      const gx = Ix(xx, 2 * px);
      return px - Math.abs(gx - px)
    }

    function qx(xx, px, gx) {
      let Zx = ax(gx);
      return Zx = -2 * Zx * Zx * Zx + 3 * Zx * Zx, px * Zx + xx * (1 - Zx)
    }

    function hx(xx, px, gx) {
      let Zx;
      return Zx = Math.abs(px - xx) <= gx ? px : xx + Math.sign(px - xx) * gx, Zx
    }

    function nx(xx, px, gx) {
      const Zx = dx(xx, px);
      let Px;
      return Px = -gx < Zx && Zx < gx ? px : hx(xx, px = xx + Zx, gx), Px
    }

    function ox(xx, px, gx) {
      return (xx - px) / (gx - px)
    }

    function Lx(xx, px, gx) {
      return (gx - px) * xx + px
    }

    function Tx(xx, px) {
      const gx = xx % px;
      return 0 === gx ? px : Tx(px, gx)
    }
    gx.r(px), gx.d(px, {
      Clamp: () => ax,
      DeltaAngle: () => dx,
      Denormalize: () => vx,
      ExtractAsInt: () => Zx,
      Hermite: () => kx,
      Hermite1stDerivative: () => sx,
      HighestCommonFactor: () => Tx,
      ILog2: () => lx,
      InverseLerp: () => zx,
      Lerp: () => Fx,
      LerpAngle: () => fx,
      MoveTowards: () => hx,
      MoveTowardsAngle: () => nx,
      Normalize: () => cx,
      NormalizeRadians: () => wx,
      OutsideRange: () => Ux,
      PercentToRange: () => Lx,
      PingPong: () => Yx,
      RandomRange: () => bx,
      RangeToPercent: () => ox,
      Repeat: () => Ix,
      SmoothStep: () => qx,
      ToHex: () => Nx,
      WithinEpsilon: () => Px
    })
  },
  40677: (xx, px, gx) => {
    function Zx(xx, px) {
      const gx = [];
      for (let Zx = 0; Zx < xx; ++Zx) gx.push(px());
      return gx
    }

    function Px(xx, px) {
      return Zx(xx, px)
    }
    gx.d(px, {
      d: () => Zx,
      f: () => Px,
      g: () => bx
    });
    const Ux = ["push", "splice", "pop", "shift", "unshift"];

    function bx(xx, px) {
      const gx = Ux.map((gx => function(xx, px, gx) {
        const Zx = xx[px];
        if ("function" !== typeof Zx) return null;
        const Px = function() {
          const Zx = xx.length,
            Ux = Px.previous.apply(xx, arguments);
          return gx(px, Zx), Ux
        };
        return Zx.next = Px, Px.previous = Zx, xx[px] = Px, () => {
          const gx = Px.previous;
          if (!gx) return;
          const Zx = Px.next;
          Zx ? (gx.next = Zx, Zx.previous = gx) : (gx.next = void 0, xx[px] = gx), Px.next = void 0, Px.previous = void 0
        }
      }(xx, gx, px)));
      return () => {
        for (const xx of gx) xx?.()
      }
    }
  },
  40711: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => Px
    });
    const Zx = {};

    function Px(xx, px) {
      Zx[xx] = px
    }

    function Ux(xx) {
      return Zx[xx]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);