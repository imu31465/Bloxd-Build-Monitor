export const id = 272;
export const ids = [272];
export const modules = {
  39555: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => ox,
      g: () => ix,
      h: () => jx,
      j: () => Xx
    });
    var rx = Ox(39444),
      Kx = Ox(39437),
      hx = Ox(39472),
      cx = Ox(39478);

    function Jx(xx) {
      return Math.pow(xx, Kx.h)
    }

    function tx(xx) {
      return xx <= .04045 ? .0773993808 * xx : Math.pow(.947867299 * (xx + .055), 2.4)
    }

    function Sx(xx) {
      return Math.pow(xx, Kx.g)
    }

    function Dx(xx) {
      return xx <= .0031308 ? 12.92 * xx : 1.055 * Math.pow(xx, .41666) - .055
    }
    class ox {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = xx, this.g = Hx, this.b = Ox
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
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xx[Hx] = this.r, xx[Hx + 1] = this.g, xx[Hx + 2] = this.b, this
      }
      zo(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ox.FromArrayToRef(xx, Hx, this), this
      }
      toColor4() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new ix(this.r, this.g, this.b, xx)
      }
      Jhx() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(xx) {
        return new ox(this.r * xx.r, this.g * xx.g, this.b * xx.b)
      }
      multiplyToRef(xx, Hx) {
        return Hx.r = this.r * xx.r, Hx.g = this.g * xx.g, Hx.b = this.b * xx.b, Hx
      }
      multiplyInPlace(xx) {
        return this.r *= xx.r, this.g *= xx.g, this.b *= xx.b, this
      }
      multiplyByFloats(xx, Hx, Ox) {
        return new ox(this.r * xx, this.g * Hx, this.b * Ox)
      }
      divide(xx) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(xx, Hx) {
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
      minimizeInPlaceFromFloats(xx, Hx, Ox) {
        return this.r = Math.min(xx, this.r), this.g = Math.min(Hx, this.g), this.b = Math.min(Ox, this.b), this
      }
      maximizeInPlaceFromFloats(xx, Hx, Ox) {
        return this.r = Math.max(xx, this.r), this.g = Math.max(Hx, this.g), this.b = Math.max(Ox, this.b), this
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
      equalsFloats(xx, Hx, Ox) {
        return this.Ctx(xx, Hx, Ox)
      }
      Ctx(xx, Hx, Ox) {
        return this.r === xx && this.g === Hx && this.b === Ox
      }
      equalsWithEpsilon(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.c;
        return (0, hx.WithinEpsilon)(this.r, xx.r, Hx) && (0, hx.WithinEpsilon)(this.g, xx.g, Hx) && (0, hx.WithinEpsilon)(this.b, xx.b, Hx)
      }
      wi() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(xx) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(xx) {
        return new ox(this.r * xx, this.g * xx, this.b * xx)
      }
      scaleInPlace(xx) {
        return this.r *= xx, this.g *= xx, this.b *= xx, this
      }
      scaleToRef(xx, Hx) {
        return Hx.r = this.r * xx, Hx.g = this.g * xx, Hx.b = this.b * xx, Hx
      }
      scaleAndAddToRef(xx, Hx) {
        return Hx.r += this.r * xx, Hx.g += this.g * xx, Hx.b += this.b * xx, Hx
      }
      clampToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        return Ox.r = (0, hx.Clamp)(this.r, xx, Hx), Ox.g = (0, hx.Clamp)(this.g, xx, Hx), Ox.b = (0, hx.Clamp)(this.b, xx, Hx), Ox
      }
      add(xx) {
        return new ox(this.r + xx.r, this.g + xx.g, this.b + xx.b)
      }
      addInPlace(xx) {
        return this.r += xx.r, this.g += xx.g, this.b += xx.b, this
      }
      addInPlaceFromFloats(xx, Hx, Ox) {
        return this.r += xx, this.g += Hx, this.b += Ox, this
      }
      addToRef(xx, Hx) {
        return Hx.r = this.r + xx.r, Hx.g = this.g + xx.g, Hx.b = this.b + xx.b, Hx
      }
      subtract(xx) {
        return new ox(this.r - xx.r, this.g - xx.g, this.b - xx.b)
      }
      subtractToRef(xx, Hx) {
        return Hx.r = this.r - xx.r, Hx.g = this.g - xx.g, Hx.b = this.b - xx.b, Hx
      }
      htx(xx) {
        return this.r -= xx.r, this.g -= xx.g, this.b -= xx.b, this
      }
      subtractFromFloats(xx, Hx, Ox) {
        return new ox(this.r - xx, this.g - Hx, this.b - Ox)
      }
      subtractFromFloatsToRef(xx, Hx, Ox, rx) {
        return rx.r = this.r - xx, rx.g = this.g - Hx, rx.b = this.b - Ox, rx
      }
      clone() {
        return new ox(this.r, this.g, this.b)
      }
      xR(xx) {
        return this.r = xx.r, this.g = xx.g, this.b = xx.b, this
      }
      BHx(xx, Hx, Ox) {
        return this.r = xx, this.g = Hx, this.b = Ox, this
      }
      set(xx, Hx, Ox) {
        return this.BHx(xx, Hx, Ox)
      }
      NHx(xx) {
        return this.r = this.g = this.b = xx, this
      }
      toHexString() {
        const xx = Math.round(255 * this.r),
          Hx = Math.round(255 * this.g),
          Ox = Math.round(255 * this.b);
        return "#" + (0, hx.ToHex)(xx) + (0, hx.ToHex)(Hx) + (0, hx.ToHex)(Ox)
      }
      fromHexString(xx) {
        return "#" !== xx.substring(0, 1) || 7 !== xx.length || (this.r = parseInt(xx.substring(1, 3), 16) / 255, this.g = parseInt(xx.substring(3, 5), 16) / 255, this.b = parseInt(xx.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new ox)
      }
      toHSVToRef(xx) {
        const Hx = this.r,
          Ox = this.g,
          rx = this.b,
          Kx = Math.max(Hx, Ox, rx),
          hx = Math.min(Hx, Ox, rx);
        let cx = 0,
          Jx = 0;
        const tx = Kx,
          Sx = Kx - hx;
        return 0 !== Kx && (Jx = Sx / Kx), Kx != hx && (Kx == Hx ? (cx = (Ox - rx) / Sx, Ox < rx && (cx += 6)) : Kx == Ox ? cx = (rx - Hx) / Sx + 2 : Kx == rx && (cx = (Hx - Ox) / Sx + 4), cx *= 60), xx.r = cx, xx.g = Jx, xx.b = tx, xx
      }
      toLinearSpace() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = new ox;
        return this.toLinearSpaceToRef(Hx, xx), Hx
      }
      toLinearSpaceToRef(xx) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = tx(this.r), xx.g = tx(this.g), xx.b = tx(this.b)) : (xx.r = Jx(this.r), xx.g = Jx(this.g), xx.b = Jx(this.b)), this
      }
      toGammaSpace() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = new ox;
        return this.toGammaSpaceToRef(Hx, xx), Hx
      }
      toGammaSpaceToRef(xx) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = Dx(this.r), xx.g = Dx(this.g), xx.b = Dx(this.b)) : (xx.r = Sx(this.r), xx.g = Sx(this.g), xx.b = Sx(this.b)), this
      }
      static HSVtoRGBToRef(xx, Hx, Ox, rx) {
        const Kx = Ox * Hx,
          hx = xx / 60,
          cx = Kx * (1 - Math.abs(hx % 2 - 1));
        let Jx = 0,
          tx = 0,
          Sx = 0;
        hx >= 0 && hx <= 1 ? (Jx = Kx, tx = cx) : hx >= 1 && hx <= 2 ? (Jx = cx, tx = Kx) : hx >= 2 && hx <= 3 ? (tx = Kx, Sx = cx) : hx >= 3 && hx <= 4 ? (tx = cx, Sx = Kx) : hx >= 4 && hx <= 5 ? (Jx = cx, Sx = Kx) : hx >= 5 && hx <= 6 && (Jx = Kx, Sx = cx);
        const Dx = Ox - Kx;
        return rx.r = Jx + Dx, rx.g = tx + Dx, rx.b = Sx + Dx, rx
      }
      static FromHSV(xx, Hx, Ox) {
        const rx = new ox(0, 0, 0);
        return ox.HSVtoRGBToRef(xx, Hx, Ox, rx), rx
      }
      static FromHexString(xx) {
        return new ox(0, 0, 0).fromHexString(xx)
      }
      static FromArray(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ox(xx[Hx], xx[Hx + 1], xx[Hx + 2])
      }
      static FromArrayToRef(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        Ox.r = xx[Hx], Ox.g = xx[Hx + 1], Ox.b = xx[Hx + 2]
      }
      static FromInts(xx, Hx, Ox) {
        return new ox(xx / 255, Hx / 255, Ox / 255)
      }
      static Lerp(xx, Hx, Ox) {
        const rx = new ox(0, 0, 0);
        return ox.LerpToRef(xx, Hx, Ox, rx), rx
      }
      static LerpToRef(xx, Hx, Ox, rx) {
        rx.r = xx.r + (Hx.r - xx.r) * Ox, rx.g = xx.g + (Hx.g - xx.g) * Ox, rx.b = xx.b + (Hx.b - xx.b) * Ox
      }
      static Hermite(xx, Hx, Ox, rx, Kx) {
        const hx = Kx * Kx,
          cx = Kx * hx,
          Jx = 2 * cx - 3 * hx + 1,
          tx = -2 * cx + 3 * hx,
          Sx = cx - 2 * hx + Kx,
          Dx = cx - hx,
          ix = xx.r * Jx + Ox.r * tx + Hx.r * Sx + rx.r * Dx,
          Xx = xx.g * Jx + Ox.g * tx + Hx.g * Sx + rx.g * Dx,
          Ix = xx.b * Jx + Ox.b * tx + Hx.b * Sx + rx.b * Dx;
        return new ox(ix, Xx, Ix)
      }
      static Hermite1stDerivative(xx, Hx, Ox, rx, Kx) {
        const hx = ox.Black();
        return this.Hermite1stDerivativeToRef(xx, Hx, Ox, rx, Kx, hx), hx
      }
      static Hermite1stDerivativeToRef(xx, Hx, Ox, rx, Kx, hx) {
        const cx = Kx * Kx;
        hx.r = 6 * (cx - Kx) * xx.r + (3 * cx - 4 * Kx + 1) * Hx.r + 6 * (-cx + Kx) * Ox.r + (3 * cx - 2 * Kx) * rx.r, hx.g = 6 * (cx - Kx) * xx.g + (3 * cx - 4 * Kx + 1) * Hx.g + 6 * (-cx + Kx) * Ox.g + (3 * cx - 2 * Kx) * rx.g, hx.b = 6 * (cx - Kx) * xx.b + (3 * cx - 4 * Kx + 1) * Hx.b + 6 * (-cx + Kx) * Ox.b + (3 * cx - 2 * Kx) * rx.b
      }
      static Red() {
        return new ox(1, 0, 0)
      }
      static Green() {
        return new ox(0, 1, 0)
      }
      static Blue() {
        return new ox(0, 0, 1)
      }
      static Black() {
        return new ox(0, 0, 0)
      }
      static get BlackReadOnly() {
        return ox._BlackReadOnly
      }
      static White() {
        return new ox(1, 1, 1)
      }
      static Purple() {
        return new ox(.5, 0, .5)
      }
      static Magenta() {
        return new ox(1, 0, 1)
      }
      static Yellow() {
        return new ox(1, 1, 0)
      }
      static Gray() {
        return new ox(.5, .5, .5)
      }
      static Teal() {
        return new ox(0, 1, 1)
      }
      static Random() {
        return new ox(Math.random(), Math.random(), Math.random())
      }
    }
    ox._V8PerformanceHack = new ox(.5, .5, .5), ox._BlackReadOnly = ox.Black();
    class ix {
      constructor() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = xx, this.g = Hx, this.b = Ox, this.a = rx
      }
      Jhx() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xx[Hx] = this.r, xx[Hx + 1] = this.g, xx[Hx + 2] = this.b, xx[Hx + 3] = this.a, this
      }
      zo(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = xx[Hx], this.g = xx[Hx + 1], this.b = xx[Hx + 2], this.a = xx[Hx + 3], this
      }
      equals(xx) {
        return xx && this.r === xx.r && this.g === xx.g && this.b === xx.b && this.a === xx.a
      }
      add(xx) {
        return new ix(this.r + xx.r, this.g + xx.g, this.b + xx.b, this.a + xx.a)
      }
      addToRef(xx, Hx) {
        return Hx.r = this.r + xx.r, Hx.g = this.g + xx.g, Hx.b = this.b + xx.b, Hx.a = this.a + xx.a, Hx
      }
      addInPlace(xx) {
        return this.r += xx.r, this.g += xx.g, this.b += xx.b, this.a += xx.a, this
      }
      addInPlaceFromFloats(xx, Hx, Ox, rx) {
        return this.r += xx, this.g += Hx, this.b += Ox, this.a += rx, this
      }
      subtract(xx) {
        return new ix(this.r - xx.r, this.g - xx.g, this.b - xx.b, this.a - xx.a)
      }
      subtractToRef(xx, Hx) {
        return Hx.r = this.r - xx.r, Hx.g = this.g - xx.g, Hx.b = this.b - xx.b, Hx.a = this.a - xx.a, Hx
      }
      htx(xx) {
        return this.r -= xx.r, this.g -= xx.g, this.b -= xx.b, this.a -= xx.a, this
      }
      subtractFromFloats(xx, Hx, Ox, rx) {
        return new ix(this.r - xx, this.g - Hx, this.b - Ox, this.a - rx)
      }
      subtractFromFloatsToRef(xx, Hx, Ox, rx, Kx) {
        return Kx.r = this.r - xx, Kx.g = this.g - Hx, Kx.b = this.b - Ox, Kx.a = this.a - rx, Kx
      }
      scale(xx) {
        return new ix(this.r * xx, this.g * xx, this.b * xx, this.a * xx)
      }
      scaleInPlace(xx) {
        return this.r *= xx, this.g *= xx, this.b *= xx, this.a *= xx, this
      }
      scaleToRef(xx, Hx) {
        return Hx.r = this.r * xx, Hx.g = this.g * xx, Hx.b = this.b * xx, Hx.a = this.a * xx, Hx
      }
      scaleAndAddToRef(xx, Hx) {
        return Hx.r += this.r * xx, Hx.g += this.g * xx, Hx.b += this.b * xx, Hx.a += this.a * xx, Hx
      }
      clampToRef() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        return Ox.r = (0, hx.Clamp)(this.r, xx, Hx), Ox.g = (0, hx.Clamp)(this.g, xx, Hx), Ox.b = (0, hx.Clamp)(this.b, xx, Hx), Ox.a = (0, hx.Clamp)(this.a, xx, Hx), Ox
      }
      multiply(xx) {
        return new ix(this.r * xx.r, this.g * xx.g, this.b * xx.b, this.a * xx.a)
      }
      multiplyToRef(xx, Hx) {
        return Hx.r = this.r * xx.r, Hx.g = this.g * xx.g, Hx.b = this.b * xx.b, Hx.a = this.a * xx.a, Hx
      }
      multiplyInPlace(xx) {
        return this.r *= xx.r, this.g *= xx.g, this.b *= xx.b, this.a *= xx.a, this
      }
      multiplyByFloats(xx, Hx, Ox, rx) {
        return new ix(this.r * xx, this.g * Hx, this.b * Ox, this.a * rx)
      }
      divide(xx) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(xx, Hx) {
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
      minimizeInPlaceFromFloats(xx, Hx, Ox, rx) {
        return this.r = Math.min(xx, this.r), this.g = Math.min(Hx, this.g), this.b = Math.min(Ox, this.b), this.a = Math.min(rx, this.a), this
      }
      maximizeInPlaceFromFloats(xx, Hx, Ox, rx) {
        return this.r = Math.max(xx, this.r), this.g = Math.max(Hx, this.g), this.b = Math.max(Ox, this.b), this.a = Math.max(rx, this.a), this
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
      wi() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(xx) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.c;
        return (0, hx.WithinEpsilon)(this.r, xx.r, Hx) && (0, hx.WithinEpsilon)(this.g, xx.g, Hx) && (0, hx.WithinEpsilon)(this.b, xx.b, Hx) && (0, hx.WithinEpsilon)(this.a, xx.a, Hx)
      }
      Ctx(xx, Hx, Ox, rx) {
        return this.r === xx && this.g === Hx && this.b === Ox && this.a === rx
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
        return (new ix).xR(this)
      }
      xR(xx) {
        return this.r = xx.r, this.g = xx.g, this.b = xx.b, this.a = xx.a, this
      }
      BHx(xx, Hx, Ox, rx) {
        return this.r = xx, this.g = Hx, this.b = Ox, this.a = rx, this
      }
      set(xx, Hx, Ox, rx) {
        return this.BHx(xx, Hx, Ox, rx)
      }
      NHx(xx) {
        return this.r = this.g = this.b = this.a = xx, this
      }
      toHexString() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = Math.round(255 * this.r),
          Ox = Math.round(255 * this.g),
          rx = Math.round(255 * this.b);
        if (xx) return "#" + (0, hx.ToHex)(Hx) + (0, hx.ToHex)(Ox) + (0, hx.ToHex)(rx);
        const Kx = Math.round(255 * this.a);
        return "#" + (0, hx.ToHex)(Hx) + (0, hx.ToHex)(Ox) + (0, hx.ToHex)(rx) + (0, hx.ToHex)(Kx)
      }
      fromHexString(xx) {
        return "#" !== xx.substring(0, 1) || 9 !== xx.length && 7 !== xx.length || (this.r = parseInt(xx.substring(1, 3), 16) / 255, this.g = parseInt(xx.substring(3, 5), 16) / 255, this.b = parseInt(xx.substring(5, 7), 16) / 255, 9 === xx.length && (this.a = parseInt(xx.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = new ix;
        return this.toLinearSpaceToRef(Hx, xx), Hx
      }
      toLinearSpaceToRef(xx) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = tx(this.r), xx.g = tx(this.g), xx.b = tx(this.b)) : (xx.r = Jx(this.r), xx.g = Jx(this.g), xx.b = Jx(this.b)), xx.a = this.a, this
      }
      toGammaSpace() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Hx = new ix;
        return this.toGammaSpaceToRef(Hx, xx), Hx
      }
      toGammaSpaceToRef(xx) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (xx.r = Dx(this.r), xx.g = Dx(this.g), xx.b = Dx(this.b)) : (xx.r = Sx(this.r), xx.g = Sx(this.g), xx.b = Sx(this.b)), xx.a = this.a, this
      }
      static FromHexString(xx) {
        return "#" !== xx.substring(0, 1) || 9 !== xx.length && 7 !== xx.length ? new ix(0, 0, 0, 0) : new ix(0, 0, 0, 1).fromHexString(xx)
      }
      static Lerp(xx, Hx, Ox) {
        return ix.LerpToRef(xx, Hx, Ox, new ix)
      }
      static LerpToRef(xx, Hx, Ox, rx) {
        return rx.r = xx.r + (Hx.r - xx.r) * Ox, rx.g = xx.g + (Hx.g - xx.g) * Ox, rx.b = xx.b + (Hx.b - xx.b) * Ox, rx.a = xx.a + (Hx.a - xx.a) * Ox, rx
      }
      static Hermite(xx, Hx, Ox, rx, Kx) {
        const hx = Kx * Kx,
          cx = Kx * hx,
          Jx = 2 * cx - 3 * hx + 1,
          tx = -2 * cx + 3 * hx,
          Sx = cx - 2 * hx + Kx,
          Dx = cx - hx,
          ox = xx.r * Jx + Ox.r * tx + Hx.r * Sx + rx.r * Dx,
          Xx = xx.g * Jx + Ox.g * tx + Hx.g * Sx + rx.g * Dx,
          Ix = xx.b * Jx + Ox.b * tx + Hx.b * Sx + rx.b * Dx,
          jx = xx.a * Jx + Ox.a * tx + Hx.a * Sx + rx.a * Dx;
        return new ix(ox, Xx, Ix, jx)
      }
      static Hermite1stDerivative(xx, Hx, Ox, rx, Kx) {
        const hx = new ix;
        return this.Hermite1stDerivativeToRef(xx, Hx, Ox, rx, Kx, hx), hx
      }
      static Hermite1stDerivativeToRef(xx, Hx, Ox, rx, Kx, hx) {
        const cx = Kx * Kx;
        hx.r = 6 * (cx - Kx) * xx.r + (3 * cx - 4 * Kx + 1) * Hx.r + 6 * (-cx + Kx) * Ox.r + (3 * cx - 2 * Kx) * rx.r, hx.g = 6 * (cx - Kx) * xx.g + (3 * cx - 4 * Kx + 1) * Hx.g + 6 * (-cx + Kx) * Ox.g + (3 * cx - 2 * Kx) * rx.g, hx.b = 6 * (cx - Kx) * xx.b + (3 * cx - 4 * Kx + 1) * Hx.b + 6 * (-cx + Kx) * Ox.b + (3 * cx - 2 * Kx) * rx.b, hx.a = 6 * (cx - Kx) * xx.a + (3 * cx - 4 * Kx + 1) * Hx.a + 6 * (-cx + Kx) * Ox.a + (3 * cx - 2 * Kx) * rx.a
      }
      static FromColor3(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ix(xx.r, xx.g, xx.b, Hx)
      }
      static FromArray(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ix(xx[Hx], xx[Hx + 1], xx[Hx + 2], xx[Hx + 3])
      }
      static FromArrayToRef(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Ox = arguments.length > 2 ? arguments[2] : void 0;
        Ox.r = xx[Hx], Ox.g = xx[Hx + 1], Ox.b = xx[Hx + 2], Ox.a = xx[Hx + 3]
      }
      static FromInts(xx, Hx, Ox, rx) {
        return new ix(xx / 255, Hx / 255, Ox / 255, rx / 255)
      }
      static CheckColors4(xx, Hx) {
        if (xx.length === 3 * Hx) {
          const Hx = [];
          for (let Ox = 0; Ox < xx.length; Ox += 3) {
            const rx = Ox / 3 * 4;
            Hx[rx] = xx[Ox], Hx[rx + 1] = xx[Ox + 1], Hx[rx + 2] = xx[Ox + 2], Hx[rx + 3] = 1
          }
          return Hx
        }
        return xx
      }
    }
    ix._V8PerformanceHack = new ix(.5, .5, .5, .5);
    class Xx {}
    Xx.Color3 = (0, rx.b)(3, ox.Black), Xx.Color4 = (0, rx.b)(3, (() => new ix(0, 0, 0, 0)));
    let Ix = !1;

    function jx() {
      Ix || (Ix = !0, Object.defineProperties(ox.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ix.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, cx.f)("BABYLON.Color3", ox), (0, cx.f)("BABYLON.Color4", ix))
    }
  },
  39437: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      g: () => rx,
      h: () => Kx
    });
    const rx = 1 / 2.2,
      Kx = 2.2;
    Math.sqrt(5);
    let hx = .001
  },
  39472: (xx, Hx, Ox) => {
    function rx(xx) {
      return parseInt(xx.toString().replace(/\W/g, ""))
    }

    function Kx(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(xx - Hx) <= Ox
    }

    function hx(xx, Hx, Ox) {
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return xx < Hx - rx || xx > Ox + rx
    }

    function cx(xx, Hx) {
      return xx === Hx ? xx : Math.random() * (Hx - xx) + xx
    }

    function Jx(xx, Hx, Ox) {
      return xx + (Hx - xx) * Ox
    }

    function tx(xx, Hx, Ox) {
      let rx = Nx(Hx - xx, 360);
      return rx > 180 && (rx -= 360), xx + rx * ix(Ox)
    }

    function Sx(xx, Hx, Ox) {
      let rx;
      return rx = xx != Hx ? ix((Ox - xx) / (Hx - xx)) : 0, rx
    }

    function Dx(xx, Hx, Ox, rx, Kx) {
      const hx = Kx * Kx,
        cx = Kx * hx;
      return xx * (2 * cx - 3 * hx + 1) + Ox * (-2 * cx + 3 * hx) + Hx * (cx - 2 * hx + Kx) + rx * (cx - hx)
    }

    function ox(xx, Hx, Ox, rx, Kx) {
      const hx = Kx * Kx;
      return 6 * (hx - Kx) * xx + (3 * hx - 4 * Kx + 1) * Hx + 6 * (-hx + Kx) * Ox + (3 * hx - 2 * Kx) * rx
    }

    function ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(Ox, Math.max(Hx, xx))
    }

    function Xx(xx) {
      return xx -= 2 * Math.PI * Math.floor((xx + Math.PI) / (2 * Math.PI))
    }

    function Ix(xx) {
      const Hx = xx.toString(16);
      return xx <= 15 ? ("0" + Hx).toUpperCase() : Hx.toUpperCase()
    }

    function jx(xx) {
      if (Math.log2) return Math.floor(Math.log2(xx));
      if (xx < 0) return NaN;
      if (0 === xx) return -1 / 0;
      let Hx = 0;
      if (xx < 1) {
        for (; xx < 1;) Hx++, xx *= 2;
        Hx = -Hx
      } else if (xx > 1)
        for (; xx > 1;) Hx++, xx = Math.floor(xx / 2);
      return Hx
    }

    function Nx(xx, Hx) {
      return xx - Math.floor(xx / Hx) * Hx
    }

    function Ax(xx, Hx, Ox) {
      return (xx - Hx) / (Ox - Hx)
    }

    function fx(xx, Hx, Ox) {
      return xx * (Ox - Hx) + Hx
    }

    function Tx(xx, Hx) {
      let Ox = Nx(Hx - xx, 360);
      return Ox > 180 && (Ox -= 360), Ox
    }

    function ax(xx, Hx) {
      const Ox = Nx(xx, 2 * Hx);
      return Hx - Math.abs(Ox - Hx)
    }

    function Px(xx, Hx, Ox) {
      let rx = ix(Ox);
      return rx = -2 * rx * rx * rx + 3 * rx * rx, Hx * rx + xx * (1 - rx)
    }

    function zx(xx, Hx, Ox) {
      let rx;
      return rx = Math.abs(Hx - xx) <= Ox ? Hx : xx + Math.sign(Hx - xx) * Ox, rx
    }

    function Wx(xx, Hx, Ox) {
      const rx = Tx(xx, Hx);
      let Kx;
      return Kx = -Ox < rx && rx < Ox ? Hx : zx(xx, Hx = xx + rx, Ox), Kx
    }

    function Yx(xx, Hx, Ox) {
      return (xx - Hx) / (Ox - Hx)
    }

    function Fx(xx, Hx, Ox) {
      return (Ox - Hx) * xx + Hx
    }

    function ux(xx, Hx) {
      const Ox = xx % Hx;
      return 0 === Ox ? Hx : ux(Hx, Ox)
    }
    Ox.r(Hx), Ox.d(Hx, {
      Clamp: () => ix,
      DeltaAngle: () => Tx,
      Denormalize: () => fx,
      ExtractAsInt: () => rx,
      Hermite: () => Dx,
      Hermite1stDerivative: () => ox,
      HighestCommonFactor: () => ux,
      ILog2: () => jx,
      InverseLerp: () => Sx,
      Lerp: () => Jx,
      LerpAngle: () => tx,
      MoveTowards: () => zx,
      MoveTowardsAngle: () => Wx,
      Normalize: () => Ax,
      NormalizeRadians: () => Xx,
      OutsideRange: () => hx,
      PercentToRange: () => Fx,
      PingPong: () => ax,
      RandomRange: () => cx,
      RangeToPercent: () => Yx,
      Repeat: () => Nx,
      SmoothStep: () => Px,
      ToHex: () => Ix,
      WithinEpsilon: () => Kx
    })
  },
  39444: (xx, Hx, Ox) => {
    function rx(xx, Hx) {
      const Ox = [];
      for (let rx = 0; rx < xx; ++rx) Ox.push(Hx());
      return Ox
    }

    function Kx(xx, Hx) {
      return rx(xx, Hx)
    }
    Ox.d(Hx, {
      b: () => rx,
      c: () => Kx,
      e: () => cx
    });
    const hx = ["push", "splice", "pop", "shift", "unshift"];

    function cx(xx, Hx) {
      const Ox = hx.map((Ox => function(xx, Hx, Ox) {
        const rx = xx[Hx];
        if ("function" !== typeof rx) return null;
        const Kx = function() {
          const rx = xx.length,
            hx = Kx.previous.apply(xx, arguments);
          return Ox(Hx, rx), hx
        };
        return rx.next = Kx, Kx.previous = rx, xx[Hx] = Kx, () => {
          const Ox = Kx.previous;
          if (!Ox) return;
          const rx = Kx.next;
          rx ? (Ox.next = rx, rx.previous = Ox) : (Ox.next = void 0, xx[Hx] = Ox), Kx.next = void 0, Kx.previous = void 0
        }
      }(xx, Ox, Hx)));
      return () => {
        for (const xx of Ox) xx?.()
      }
    }
  },
  39478: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx,
      f: () => Kx
    });
    const rx = {};

    function Kx(xx, Hx) {
      rx[xx] = Hx
    }

    function hx(xx) {
      return rx[xx]
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);