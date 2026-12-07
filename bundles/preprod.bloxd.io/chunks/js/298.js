export const id = 298;
export const ids = [298];
export const modules = {
  40749: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Fb,
      e: () => wb,
      h: () => Tb,
      l: () => Xb
    });
    var Yb = Qb(40638),
      Vb = Qb(40630),
      Hb = Qb(40659),
      Sb = Qb(40674);

    function rb(bb) {
      return Math.pow(bb, Vb.i)
    }

    function fb(bb) {
      return bb <= .04045 ? .0773993808 * bb : Math.pow(.947867299 * (bb + .055), 2.4)
    }

    function mb(bb) {
      return Math.pow(bb, Vb.f)
    }

    function Ab(bb) {
      return bb <= .0031308 ? 12.92 * bb : 1.055 * Math.pow(bb, .41666) - .055
    }
    class Fb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = bb, this.g = Lb, this.b = Qb
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let bb = 255 * this.r | 0;
        return bb = 397 * bb ^ 255 * this.g, bb = 397 * bb ^ 255 * this.b, bb
      }
      toArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return bb[Lb] = this.r, bb[Lb + 1] = this.g, bb[Lb + 2] = this.b, this
      }
      HF(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Fb.FromArrayToRef(bb, Lb, this), this
      }
      toColor4() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new wb(this.r, this.g, this.b, bb)
      }
      hrb() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(bb) {
        return new Fb(this.r * bb.r, this.g * bb.g, this.b * bb.b)
      }
      multiplyToRef(bb, Lb) {
        return Lb.r = this.r * bb.r, Lb.g = this.g * bb.g, Lb.b = this.b * bb.b, Lb
      }
      multiplyInPlace(bb) {
        return this.r *= bb.r, this.g *= bb.g, this.b *= bb.b, this
      }
      multiplyByFloats(bb, Lb, Qb) {
        return new Fb(this.r * bb, this.g * Lb, this.b * Qb)
      }
      divide(bb) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(bb, Lb) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(bb) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(bb) {
        return this.minimizeInPlaceFromFloats(bb.r, bb.g, bb.b)
      }
      maximizeInPlace(bb) {
        return this.maximizeInPlaceFromFloats(bb.r, bb.g, bb.b)
      }
      minimizeInPlaceFromFloats(bb, Lb, Qb) {
        return this.r = Math.min(bb, this.r), this.g = Math.min(Lb, this.g), this.b = Math.min(Qb, this.b), this
      }
      maximizeInPlaceFromFloats(bb, Lb, Qb) {
        return this.r = Math.max(bb, this.r), this.g = Math.max(Lb, this.g), this.b = Math.max(Qb, this.b), this
      }
      floorToRef(bb) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(bb) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(bb) {
        return bb && this.r === bb.r && this.g === bb.g && this.b === bb.b
      }
      equalsFloats(bb, Lb, Qb) {
        return this.wFb(bb, Lb, Qb)
      }
      wFb(bb, Lb, Qb) {
        return this.r === bb && this.g === Lb && this.b === Qb
      }
      equalsWithEpsilon(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb.b;
        return (0, Hb.WithinEpsilon)(this.r, bb.r, Lb) && (0, Hb.WithinEpsilon)(this.g, bb.g, Lb) && (0, Hb.WithinEpsilon)(this.b, bb.b, Lb)
      }
      dT() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(bb) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(bb) {
        return new Fb(this.r * bb, this.g * bb, this.b * bb)
      }
      scaleInPlace(bb) {
        return this.r *= bb, this.g *= bb, this.b *= bb, this
      }
      scaleToRef(bb, Lb) {
        return Lb.r = this.r * bb, Lb.g = this.g * bb, Lb.b = this.b * bb, Lb
      }
      scaleAndAddToRef(bb, Lb) {
        return Lb.r += this.r * bb, Lb.g += this.g * bb, Lb.b += this.b * bb, Lb
      }
      clampToRef() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        return Qb.r = (0, Hb.Clamp)(this.r, bb, Lb), Qb.g = (0, Hb.Clamp)(this.g, bb, Lb), Qb.b = (0, Hb.Clamp)(this.b, bb, Lb), Qb
      }
      add(bb) {
        return new Fb(this.r + bb.r, this.g + bb.g, this.b + bb.b)
      }
      addInPlace(bb) {
        return this.r += bb.r, this.g += bb.g, this.b += bb.b, this
      }
      addInPlaceFromFloats(bb, Lb, Qb) {
        return this.r += bb, this.g += Lb, this.b += Qb, this
      }
      addToRef(bb, Lb) {
        return Lb.r = this.r + bb.r, Lb.g = this.g + bb.g, Lb.b = this.b + bb.b, Lb
      }
      subtract(bb) {
        return new Fb(this.r - bb.r, this.g - bb.g, this.b - bb.b)
      }
      subtractToRef(bb, Lb) {
        return Lb.r = this.r - bb.r, Lb.g = this.g - bb.g, Lb.b = this.b - bb.b, Lb
      }
      EAb(bb) {
        return this.r -= bb.r, this.g -= bb.g, this.b -= bb.b, this
      }
      subtractFromFloats(bb, Lb, Qb) {
        return new Fb(this.r - bb, this.g - Lb, this.b - Qb)
      }
      subtractFromFloatsToRef(bb, Lb, Qb, Yb) {
        return Yb.r = this.r - bb, Yb.g = this.g - Lb, Yb.b = this.b - Qb, Yb
      }
      clone() {
        return new Fb(this.r, this.g, this.b)
      }
      qD(bb) {
        return this.r = bb.r, this.g = bb.g, this.b = bb.b, this
      }
      vYb(bb, Lb, Qb) {
        return this.r = bb, this.g = Lb, this.b = Qb, this
      }
      set(bb, Lb, Qb) {
        return this.vYb(bb, Lb, Qb)
      }
      sYb(bb) {
        return this.r = this.g = this.b = bb, this
      }
      toHexString() {
        const bb = Math.round(255 * this.r),
          Lb = Math.round(255 * this.g),
          Qb = Math.round(255 * this.b);
        return "#" + (0, Hb.ToHex)(bb) + (0, Hb.ToHex)(Lb) + (0, Hb.ToHex)(Qb)
      }
      fromHexString(bb) {
        return "#" !== bb.substring(0, 1) || 7 !== bb.length || (this.r = parseInt(bb.substring(1, 3), 16) / 255, this.g = parseInt(bb.substring(3, 5), 16) / 255, this.b = parseInt(bb.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new Fb)
      }
      toHSVToRef(bb) {
        const Lb = this.r,
          Qb = this.g,
          Yb = this.b,
          Vb = Math.max(Lb, Qb, Yb),
          Hb = Math.min(Lb, Qb, Yb);
        let Sb = 0,
          rb = 0;
        const fb = Vb,
          mb = Vb - Hb;
        return 0 !== Vb && (rb = mb / Vb), Vb != Hb && (Vb == Lb ? (Sb = (Qb - Yb) / mb, Qb < Yb && (Sb += 6)) : Vb == Qb ? Sb = (Yb - Lb) / mb + 2 : Vb == Yb && (Sb = (Lb - Qb) / mb + 4), Sb *= 60), bb.r = Sb, bb.g = rb, bb.b = fb, bb
      }
      toLinearSpace() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = new Fb;
        return this.toLinearSpaceToRef(Lb, bb), Lb
      }
      toLinearSpaceToRef(bb) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (bb.r = fb(this.r), bb.g = fb(this.g), bb.b = fb(this.b)) : (bb.r = rb(this.r), bb.g = rb(this.g), bb.b = rb(this.b)), this
      }
      toGammaSpace() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = new Fb;
        return this.toGammaSpaceToRef(Lb, bb), Lb
      }
      toGammaSpaceToRef(bb) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (bb.r = Ab(this.r), bb.g = Ab(this.g), bb.b = Ab(this.b)) : (bb.r = mb(this.r), bb.g = mb(this.g), bb.b = mb(this.b)), this
      }
      static HSVtoRGBToRef(bb, Lb, Qb, Yb) {
        const Vb = Qb * Lb,
          Hb = bb / 60,
          Sb = Vb * (1 - Math.abs(Hb % 2 - 1));
        let rb = 0,
          fb = 0,
          mb = 0;
        Hb >= 0 && Hb <= 1 ? (rb = Vb, fb = Sb) : Hb >= 1 && Hb <= 2 ? (rb = Sb, fb = Vb) : Hb >= 2 && Hb <= 3 ? (fb = Vb, mb = Sb) : Hb >= 3 && Hb <= 4 ? (fb = Sb, mb = Vb) : Hb >= 4 && Hb <= 5 ? (rb = Sb, mb = Vb) : Hb >= 5 && Hb <= 6 && (rb = Vb, mb = Sb);
        const Ab = Qb - Vb;
        return Yb.r = rb + Ab, Yb.g = fb + Ab, Yb.b = mb + Ab, Yb
      }
      static FromHSV(bb, Lb, Qb) {
        const Yb = new Fb(0, 0, 0);
        return Fb.HSVtoRGBToRef(bb, Lb, Qb, Yb), Yb
      }
      static FromHexString(bb) {
        return new Fb(0, 0, 0).fromHexString(bb)
      }
      static FromArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Fb(bb[Lb], bb[Lb + 1], bb[Lb + 2])
      }
      static FromArrayToRef(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        Qb.r = bb[Lb], Qb.g = bb[Lb + 1], Qb.b = bb[Lb + 2]
      }
      static FromInts(bb, Lb, Qb) {
        return new Fb(bb / 255, Lb / 255, Qb / 255)
      }
      static Lerp(bb, Lb, Qb) {
        const Yb = new Fb(0, 0, 0);
        return Fb.LerpToRef(bb, Lb, Qb, Yb), Yb
      }
      static LerpToRef(bb, Lb, Qb, Yb) {
        Yb.r = bb.r + (Lb.r - bb.r) * Qb, Yb.g = bb.g + (Lb.g - bb.g) * Qb, Yb.b = bb.b + (Lb.b - bb.b) * Qb
      }
      static Hermite(bb, Lb, Qb, Yb, Vb) {
        const Hb = Vb * Vb,
          Sb = Vb * Hb,
          rb = 2 * Sb - 3 * Hb + 1,
          fb = -2 * Sb + 3 * Hb,
          mb = Sb - 2 * Hb + Vb,
          Ab = Sb - Hb,
          wb = bb.r * rb + Qb.r * fb + Lb.r * mb + Yb.r * Ab,
          Xb = bb.g * rb + Qb.g * fb + Lb.g * mb + Yb.g * Ab,
          Gb = bb.b * rb + Qb.b * fb + Lb.b * mb + Yb.b * Ab;
        return new Fb(wb, Xb, Gb)
      }
      static Hermite1stDerivative(bb, Lb, Qb, Yb, Vb) {
        const Hb = Fb.Black();
        return this.Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb), Hb
      }
      static Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = Vb * Vb;
        Hb.r = 6 * (Sb - Vb) * bb.r + (3 * Sb - 4 * Vb + 1) * Lb.r + 6 * (-Sb + Vb) * Qb.r + (3 * Sb - 2 * Vb) * Yb.r, Hb.g = 6 * (Sb - Vb) * bb.g + (3 * Sb - 4 * Vb + 1) * Lb.g + 6 * (-Sb + Vb) * Qb.g + (3 * Sb - 2 * Vb) * Yb.g, Hb.b = 6 * (Sb - Vb) * bb.b + (3 * Sb - 4 * Vb + 1) * Lb.b + 6 * (-Sb + Vb) * Qb.b + (3 * Sb - 2 * Vb) * Yb.b
      }
      static Red() {
        return new Fb(1, 0, 0)
      }
      static Green() {
        return new Fb(0, 1, 0)
      }
      static Blue() {
        return new Fb(0, 0, 1)
      }
      static Black() {
        return new Fb(0, 0, 0)
      }
      static get BlackReadOnly() {
        return Fb._BlackReadOnly
      }
      static White() {
        return new Fb(1, 1, 1)
      }
      static Purple() {
        return new Fb(.5, 0, .5)
      }
      static Magenta() {
        return new Fb(1, 0, 1)
      }
      static Yellow() {
        return new Fb(1, 1, 0)
      }
      static Gray() {
        return new Fb(.5, .5, .5)
      }
      static Teal() {
        return new Fb(0, 1, 1)
      }
      static Random() {
        return new Fb(Math.random(), Math.random(), Math.random())
      }
    }
    Fb._V8PerformanceHack = new Fb(.5, .5, .5), Fb._BlackReadOnly = Fb.Black();
    class wb {
      constructor() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = bb, this.g = Lb, this.b = Qb, this.a = Yb
      }
      hrb() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return bb[Lb] = this.r, bb[Lb + 1] = this.g, bb[Lb + 2] = this.b, bb[Lb + 3] = this.a, this
      }
      HF(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = bb[Lb], this.g = bb[Lb + 1], this.b = bb[Lb + 2], this.a = bb[Lb + 3], this
      }
      equals(bb) {
        return bb && this.r === bb.r && this.g === bb.g && this.b === bb.b && this.a === bb.a
      }
      add(bb) {
        return new wb(this.r + bb.r, this.g + bb.g, this.b + bb.b, this.a + bb.a)
      }
      addToRef(bb, Lb) {
        return Lb.r = this.r + bb.r, Lb.g = this.g + bb.g, Lb.b = this.b + bb.b, Lb.a = this.a + bb.a, Lb
      }
      addInPlace(bb) {
        return this.r += bb.r, this.g += bb.g, this.b += bb.b, this.a += bb.a, this
      }
      addInPlaceFromFloats(bb, Lb, Qb, Yb) {
        return this.r += bb, this.g += Lb, this.b += Qb, this.a += Yb, this
      }
      subtract(bb) {
        return new wb(this.r - bb.r, this.g - bb.g, this.b - bb.b, this.a - bb.a)
      }
      subtractToRef(bb, Lb) {
        return Lb.r = this.r - bb.r, Lb.g = this.g - bb.g, Lb.b = this.b - bb.b, Lb.a = this.a - bb.a, Lb
      }
      EAb(bb) {
        return this.r -= bb.r, this.g -= bb.g, this.b -= bb.b, this.a -= bb.a, this
      }
      subtractFromFloats(bb, Lb, Qb, Yb) {
        return new wb(this.r - bb, this.g - Lb, this.b - Qb, this.a - Yb)
      }
      subtractFromFloatsToRef(bb, Lb, Qb, Yb, Vb) {
        return Vb.r = this.r - bb, Vb.g = this.g - Lb, Vb.b = this.b - Qb, Vb.a = this.a - Yb, Vb
      }
      scale(bb) {
        return new wb(this.r * bb, this.g * bb, this.b * bb, this.a * bb)
      }
      scaleInPlace(bb) {
        return this.r *= bb, this.g *= bb, this.b *= bb, this.a *= bb, this
      }
      scaleToRef(bb, Lb) {
        return Lb.r = this.r * bb, Lb.g = this.g * bb, Lb.b = this.b * bb, Lb.a = this.a * bb, Lb
      }
      scaleAndAddToRef(bb, Lb) {
        return Lb.r += this.r * bb, Lb.g += this.g * bb, Lb.b += this.b * bb, Lb.a += this.a * bb, Lb
      }
      clampToRef() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        return Qb.r = (0, Hb.Clamp)(this.r, bb, Lb), Qb.g = (0, Hb.Clamp)(this.g, bb, Lb), Qb.b = (0, Hb.Clamp)(this.b, bb, Lb), Qb.a = (0, Hb.Clamp)(this.a, bb, Lb), Qb
      }
      multiply(bb) {
        return new wb(this.r * bb.r, this.g * bb.g, this.b * bb.b, this.a * bb.a)
      }
      multiplyToRef(bb, Lb) {
        return Lb.r = this.r * bb.r, Lb.g = this.g * bb.g, Lb.b = this.b * bb.b, Lb.a = this.a * bb.a, Lb
      }
      multiplyInPlace(bb) {
        return this.r *= bb.r, this.g *= bb.g, this.b *= bb.b, this.a *= bb.a, this
      }
      multiplyByFloats(bb, Lb, Qb, Yb) {
        return new wb(this.r * bb, this.g * Lb, this.b * Qb, this.a * Yb)
      }
      divide(bb) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(bb, Lb) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(bb) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(bb) {
        return this.r = Math.min(this.r, bb.r), this.g = Math.min(this.g, bb.g), this.b = Math.min(this.b, bb.b), this.a = Math.min(this.a, bb.a), this
      }
      maximizeInPlace(bb) {
        return this.r = Math.max(this.r, bb.r), this.g = Math.max(this.g, bb.g), this.b = Math.max(this.b, bb.b), this.a = Math.max(this.a, bb.a), this
      }
      minimizeInPlaceFromFloats(bb, Lb, Qb, Yb) {
        return this.r = Math.min(bb, this.r), this.g = Math.min(Lb, this.g), this.b = Math.min(Qb, this.b), this.a = Math.min(Yb, this.a), this
      }
      maximizeInPlaceFromFloats(bb, Lb, Qb, Yb) {
        return this.r = Math.max(bb, this.r), this.g = Math.max(Lb, this.g), this.b = Math.max(Qb, this.b), this.a = Math.max(Yb, this.a), this
      }
      floorToRef(bb) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(bb) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      dT() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(bb) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vb.b;
        return (0, Hb.WithinEpsilon)(this.r, bb.r, Lb) && (0, Hb.WithinEpsilon)(this.g, bb.g, Lb) && (0, Hb.WithinEpsilon)(this.b, bb.b, Lb) && (0, Hb.WithinEpsilon)(this.a, bb.a, Lb)
      }
      wFb(bb, Lb, Qb, Yb) {
        return this.r === bb && this.g === Lb && this.b === Qb && this.a === Yb
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let bb = 255 * this.r | 0;
        return bb = 397 * bb ^ 255 * this.g, bb = 397 * bb ^ 255 * this.b, bb = 397 * bb ^ 255 * this.a, bb
      }
      clone() {
        return (new wb).qD(this)
      }
      qD(bb) {
        return this.r = bb.r, this.g = bb.g, this.b = bb.b, this.a = bb.a, this
      }
      vYb(bb, Lb, Qb, Yb) {
        return this.r = bb, this.g = Lb, this.b = Qb, this.a = Yb, this
      }
      set(bb, Lb, Qb, Yb) {
        return this.vYb(bb, Lb, Qb, Yb)
      }
      sYb(bb) {
        return this.r = this.g = this.b = this.a = bb, this
      }
      toHexString() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = Math.round(255 * this.r),
          Qb = Math.round(255 * this.g),
          Yb = Math.round(255 * this.b);
        if (bb) return "#" + (0, Hb.ToHex)(Lb) + (0, Hb.ToHex)(Qb) + (0, Hb.ToHex)(Yb);
        const Vb = Math.round(255 * this.a);
        return "#" + (0, Hb.ToHex)(Lb) + (0, Hb.ToHex)(Qb) + (0, Hb.ToHex)(Yb) + (0, Hb.ToHex)(Vb)
      }
      fromHexString(bb) {
        return "#" !== bb.substring(0, 1) || 9 !== bb.length && 7 !== bb.length || (this.r = parseInt(bb.substring(1, 3), 16) / 255, this.g = parseInt(bb.substring(3, 5), 16) / 255, this.b = parseInt(bb.substring(5, 7), 16) / 255, 9 === bb.length && (this.a = parseInt(bb.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = new wb;
        return this.toLinearSpaceToRef(Lb, bb), Lb
      }
      toLinearSpaceToRef(bb) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (bb.r = fb(this.r), bb.g = fb(this.g), bb.b = fb(this.b)) : (bb.r = rb(this.r), bb.g = rb(this.g), bb.b = rb(this.b)), bb.a = this.a, this
      }
      toGammaSpace() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = new wb;
        return this.toGammaSpaceToRef(Lb, bb), Lb
      }
      toGammaSpaceToRef(bb) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (bb.r = Ab(this.r), bb.g = Ab(this.g), bb.b = Ab(this.b)) : (bb.r = mb(this.r), bb.g = mb(this.g), bb.b = mb(this.b)), bb.a = this.a, this
      }
      static FromHexString(bb) {
        return "#" !== bb.substring(0, 1) || 9 !== bb.length && 7 !== bb.length ? new wb(0, 0, 0, 0) : new wb(0, 0, 0, 1).fromHexString(bb)
      }
      static Lerp(bb, Lb, Qb) {
        return wb.LerpToRef(bb, Lb, Qb, new wb)
      }
      static LerpToRef(bb, Lb, Qb, Yb) {
        return Yb.r = bb.r + (Lb.r - bb.r) * Qb, Yb.g = bb.g + (Lb.g - bb.g) * Qb, Yb.b = bb.b + (Lb.b - bb.b) * Qb, Yb.a = bb.a + (Lb.a - bb.a) * Qb, Yb
      }
      static Hermite(bb, Lb, Qb, Yb, Vb) {
        const Hb = Vb * Vb,
          Sb = Vb * Hb,
          rb = 2 * Sb - 3 * Hb + 1,
          fb = -2 * Sb + 3 * Hb,
          mb = Sb - 2 * Hb + Vb,
          Ab = Sb - Hb,
          Fb = bb.r * rb + Qb.r * fb + Lb.r * mb + Yb.r * Ab,
          Xb = bb.g * rb + Qb.g * fb + Lb.g * mb + Yb.g * Ab,
          Gb = bb.b * rb + Qb.b * fb + Lb.b * mb + Yb.b * Ab,
          Tb = bb.a * rb + Qb.a * fb + Lb.a * mb + Yb.a * Ab;
        return new wb(Fb, Xb, Gb, Tb)
      }
      static Hermite1stDerivative(bb, Lb, Qb, Yb, Vb) {
        const Hb = new wb;
        return this.Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb), Hb
      }
      static Hermite1stDerivativeToRef(bb, Lb, Qb, Yb, Vb, Hb) {
        const Sb = Vb * Vb;
        Hb.r = 6 * (Sb - Vb) * bb.r + (3 * Sb - 4 * Vb + 1) * Lb.r + 6 * (-Sb + Vb) * Qb.r + (3 * Sb - 2 * Vb) * Yb.r, Hb.g = 6 * (Sb - Vb) * bb.g + (3 * Sb - 4 * Vb + 1) * Lb.g + 6 * (-Sb + Vb) * Qb.g + (3 * Sb - 2 * Vb) * Yb.g, Hb.b = 6 * (Sb - Vb) * bb.b + (3 * Sb - 4 * Vb + 1) * Lb.b + 6 * (-Sb + Vb) * Qb.b + (3 * Sb - 2 * Vb) * Yb.b, Hb.a = 6 * (Sb - Vb) * bb.a + (3 * Sb - 4 * Vb + 1) * Lb.a + 6 * (-Sb + Vb) * Qb.a + (3 * Sb - 2 * Vb) * Yb.a
      }
      static FromColor3(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new wb(bb.r, bb.g, bb.b, Lb)
      }
      static FromArray(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new wb(bb[Lb], bb[Lb + 1], bb[Lb + 2], bb[Lb + 3])
      }
      static FromArrayToRef(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Qb = arguments.length > 2 ? arguments[2] : void 0;
        Qb.r = bb[Lb], Qb.g = bb[Lb + 1], Qb.b = bb[Lb + 2], Qb.a = bb[Lb + 3]
      }
      static FromInts(bb, Lb, Qb, Yb) {
        return new wb(bb / 255, Lb / 255, Qb / 255, Yb / 255)
      }
      static CheckColors4(bb, Lb) {
        if (bb.length === 3 * Lb) {
          const Lb = [];
          for (let Qb = 0; Qb < bb.length; Qb += 3) {
            const Yb = Qb / 3 * 4;
            Lb[Yb] = bb[Qb], Lb[Yb + 1] = bb[Qb + 1], Lb[Yb + 2] = bb[Qb + 2], Lb[Yb + 3] = 1
          }
          return Lb
        }
        return bb
      }
    }
    wb._V8PerformanceHack = new wb(.5, .5, .5, .5);
    class Xb {}
    Xb.Color3 = (0, Yb.b)(3, Fb.Black), Xb.Color4 = (0, Yb.b)(3, (() => new wb(0, 0, 0, 0)));
    let Gb = !1;

    function Tb() {
      Gb || (Gb = !0, Object.defineProperties(Fb.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(wb.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, Sb.e)("BABYLON.Color3", Fb), (0, Sb.e)("BABYLON.Color4", wb))
    }
  },
  40630: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      f: () => Yb,
      i: () => Vb
    });
    const Yb = 1 / 2.2,
      Vb = 2.2;
    Math.sqrt(5);
    let Hb = .001
  },
  40659: (bb, Lb, Qb) => {
    function Yb(bb) {
      return parseInt(bb.toString().replace(/\W/g, ""))
    }

    function Vb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(bb - Lb) <= Qb
    }

    function Hb(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return bb < Lb - Yb || bb > Qb + Yb
    }

    function Sb(bb, Lb) {
      return bb === Lb ? bb : Math.random() * (Lb - bb) + bb
    }

    function rb(bb, Lb, Qb) {
      return bb + (Lb - bb) * Qb
    }

    function fb(bb, Lb, Qb) {
      let Yb = kb(Lb - bb, 360);
      return Yb > 180 && (Yb -= 360), bb + Yb * wb(Qb)
    }

    function mb(bb, Lb, Qb) {
      let Yb;
      return Yb = bb != Lb ? wb((Qb - bb) / (Lb - bb)) : 0, Yb
    }

    function Ab(bb, Lb, Qb, Yb, Vb) {
      const Hb = Vb * Vb,
        Sb = Vb * Hb;
      return bb * (2 * Sb - 3 * Hb + 1) + Qb * (-2 * Sb + 3 * Hb) + Lb * (Sb - 2 * Hb + Vb) + Yb * (Sb - Hb)
    }

    function Fb(bb, Lb, Qb, Yb, Vb) {
      const Hb = Vb * Vb;
      return 6 * (Hb - Vb) * bb + (3 * Hb - 4 * Vb + 1) * Lb + 6 * (-Hb + Vb) * Qb + (3 * Hb - 2 * Vb) * Yb
    }

    function wb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(Qb, Math.max(Lb, bb))
    }

    function Xb(bb) {
      return bb -= 2 * Math.PI * Math.floor((bb + Math.PI) / (2 * Math.PI))
    }

    function Gb(bb) {
      const Lb = bb.toString(16);
      return bb <= 15 ? ("0" + Lb).toUpperCase() : Lb.toUpperCase()
    }

    function Tb(bb) {
      if (Math.log2) return Math.floor(Math.log2(bb));
      if (bb < 0) return NaN;
      if (0 === bb) return -1 / 0;
      let Lb = 0;
      if (bb < 1) {
        for (; bb < 1;) Lb++, bb *= 2;
        Lb = -Lb
      } else if (bb > 1)
        for (; bb > 1;) Lb++, bb = Math.floor(bb / 2);
      return Lb
    }

    function kb(bb, Lb) {
      return bb - Math.floor(bb / Lb) * Lb
    }

    function ib(bb, Lb, Qb) {
      return (bb - Lb) / (Qb - Lb)
    }

    function ab(bb, Lb, Qb) {
      return bb * (Qb - Lb) + Lb
    }

    function lb(bb, Lb) {
      let Qb = kb(Lb - bb, 360);
      return Qb > 180 && (Qb -= 360), Qb
    }

    function Nb(bb, Lb) {
      const Qb = kb(bb, 2 * Lb);
      return Lb - Math.abs(Qb - Lb)
    }

    function sb(bb, Lb, Qb) {
      let Yb = wb(Qb);
      return Yb = -2 * Yb * Yb * Yb + 3 * Yb * Yb, Lb * Yb + bb * (1 - Yb)
    }

    function xb(bb, Lb, Qb) {
      let Yb;
      return Yb = Math.abs(Lb - bb) <= Qb ? Lb : bb + Math.sign(Lb - bb) * Qb, Yb
    }

    function zb(bb, Lb, Qb) {
      const Yb = lb(bb, Lb);
      let Vb;
      return Vb = -Qb < Yb && Yb < Qb ? Lb : xb(bb, Lb = bb + Yb, Qb), Vb
    }

    function Pb(bb, Lb, Qb) {
      return (bb - Lb) / (Qb - Lb)
    }

    function gb(bb, Lb, Qb) {
      return (Qb - Lb) * bb + Lb
    }

    function Jb(bb, Lb) {
      const Qb = bb % Lb;
      return 0 === Qb ? Lb : Jb(Lb, Qb)
    }
    Qb.r(Lb), Qb.d(Lb, {
      Clamp: () => wb,
      DeltaAngle: () => lb,
      Denormalize: () => ab,
      ExtractAsInt: () => Yb,
      Hermite: () => Ab,
      Hermite1stDerivative: () => Fb,
      HighestCommonFactor: () => Jb,
      ILog2: () => Tb,
      InverseLerp: () => mb,
      Lerp: () => rb,
      LerpAngle: () => fb,
      MoveTowards: () => xb,
      MoveTowardsAngle: () => zb,
      Normalize: () => ib,
      NormalizeRadians: () => Xb,
      OutsideRange: () => Hb,
      PercentToRange: () => gb,
      PingPong: () => Nb,
      RandomRange: () => Sb,
      RangeToPercent: () => Pb,
      Repeat: () => kb,
      SmoothStep: () => sb,
      ToHex: () => Gb,
      WithinEpsilon: () => Vb
    })
  },
  40638: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      const Qb = [];
      for (let Yb = 0; Yb < bb; ++Yb) Qb.push(Lb());
      return Qb
    }

    function Vb(bb, Lb) {
      return Yb(bb, Lb)
    }
    Qb.d(Lb, {
      b: () => Yb,
      c: () => Vb,
      e: () => Sb
    });
    const Hb = ["push", "splice", "pop", "shift", "unshift"];

    function Sb(bb, Lb) {
      const Qb = Hb.map((Qb => function(bb, Lb, Qb) {
        const Yb = bb[Lb];
        if ("function" !== typeof Yb) return null;
        const Vb = function() {
          const Yb = bb.length,
            Hb = Vb.previous.apply(bb, arguments);
          return Qb(Lb, Yb), Hb
        };
        return Yb.next = Vb, Vb.previous = Yb, bb[Lb] = Vb, () => {
          const Qb = Vb.previous;
          if (!Qb) return;
          const Yb = Vb.next;
          Yb ? (Qb.next = Yb, Yb.previous = Qb) : (Qb.next = void 0, bb[Lb] = Qb), Vb.next = void 0, Vb.previous = void 0
        }
      }(bb, Qb, Lb)));
      return () => {
        for (const bb of Qb) bb?.()
      }
    }
  },
  40674: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      e: () => Vb
    });
    const Yb = {};

    function Vb(bb, Lb) {
      Yb[bb] = Lb
    }

    function Hb(bb) {
      return Yb[bb]
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);