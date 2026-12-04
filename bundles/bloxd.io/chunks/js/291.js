export const id = 291;
export const ids = [291];
export const modules = {
  40196: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Xs,
      f: () => ds,
      j: () => Os,
      k: () => os
    });
    var Ps = qs(40078),
      as = qs(40076),
      Ys = qs(40101),
      bs = qs(40115);

    function gs(ss) {
      return Math.pow(ss, as.i)
    }

    function vs(ss) {
      return ss <= .04045 ? .0773993808 * ss : Math.pow(.947867299 * (ss + .055), 2.4)
    }

    function Fs(ss) {
      return Math.pow(ss, as.g)
    }

    function zs(ss) {
      return ss <= .0031308 ? 12.92 * ss : 1.055 * Math.pow(ss, .41666) - .055
    }
    class Xs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = ss, this.g = Ms, this.b = qs
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let ss = 255 * this.r | 0;
        return ss = 397 * ss ^ 255 * this.g, ss = 397 * ss ^ 255 * this.b, ss
      }
      toArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Ms] = this.r, ss[Ms + 1] = this.g, ss[Ms + 2] = this.b, this
      }
      Nz(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Xs.FromArrayToRef(ss, Ms, this), this
      }
      toColor4() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new ds(this.r, this.g, this.b, ss)
      }
      mbs() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(ss) {
        return new Xs(this.r * ss.r, this.g * ss.g, this.b * ss.b)
      }
      multiplyToRef(ss, Ms) {
        return Ms.r = this.r * ss.r, Ms.g = this.g * ss.g, Ms.b = this.b * ss.b, Ms
      }
      multiplyInPlace(ss) {
        return this.r *= ss.r, this.g *= ss.g, this.b *= ss.b, this
      }
      multiplyByFloats(ss, Ms, qs) {
        return new Xs(this.r * ss, this.g * Ms, this.b * qs)
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ss, Ms) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(ss) {
        return this.minimizeInPlaceFromFloats(ss.r, ss.g, ss.b)
      }
      maximizeInPlace(ss) {
        return this.maximizeInPlaceFromFloats(ss.r, ss.g, ss.b)
      }
      minimizeInPlaceFromFloats(ss, Ms, qs) {
        return this.r = Math.min(ss, this.r), this.g = Math.min(Ms, this.g), this.b = Math.min(qs, this.b), this
      }
      maximizeInPlaceFromFloats(ss, Ms, qs) {
        return this.r = Math.max(ss, this.r), this.g = Math.max(Ms, this.g), this.b = Math.max(qs, this.b), this
      }
      floorToRef(ss) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(ss) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(ss) {
        return ss && this.r === ss.r && this.g === ss.g && this.b === ss.b
      }
      equalsFloats(ss, Ms, qs) {
        return this.Izs(ss, Ms, qs)
      }
      Izs(ss, Ms, qs) {
        return this.r === ss && this.g === Ms && this.b === qs
      }
      equalsWithEpsilon(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as.c;
        return (0, Ys.WithinEpsilon)(this.r, ss.r, Ms) && (0, Ys.WithinEpsilon)(this.g, ss.g, Ms) && (0, Ys.WithinEpsilon)(this.b, ss.b, Ms)
      }
      zJ() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ss) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(ss) {
        return new Xs(this.r * ss, this.g * ss, this.b * ss)
      }
      scaleInPlace(ss) {
        return this.r *= ss, this.g *= ss, this.b *= ss, this
      }
      scaleToRef(ss, Ms) {
        return Ms.r = this.r * ss, Ms.g = this.g * ss, Ms.b = this.b * ss, Ms
      }
      scaleAndAddToRef(ss, Ms) {
        return Ms.r += this.r * ss, Ms.g += this.g * ss, Ms.b += this.b * ss, Ms
      }
      clampToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        return qs.r = (0, Ys.Clamp)(this.r, ss, Ms), qs.g = (0, Ys.Clamp)(this.g, ss, Ms), qs.b = (0, Ys.Clamp)(this.b, ss, Ms), qs
      }
      add(ss) {
        return new Xs(this.r + ss.r, this.g + ss.g, this.b + ss.b)
      }
      addInPlace(ss) {
        return this.r += ss.r, this.g += ss.g, this.b += ss.b, this
      }
      addInPlaceFromFloats(ss, Ms, qs) {
        return this.r += ss, this.g += Ms, this.b += qs, this
      }
      addToRef(ss, Ms) {
        return Ms.r = this.r + ss.r, Ms.g = this.g + ss.g, Ms.b = this.b + ss.b, Ms
      }
      subtract(ss) {
        return new Xs(this.r - ss.r, this.g - ss.g, this.b - ss.b)
      }
      subtractToRef(ss, Ms) {
        return Ms.r = this.r - ss.r, Ms.g = this.g - ss.g, Ms.b = this.b - ss.b, Ms
      }
      Mzs(ss) {
        return this.r -= ss.r, this.g -= ss.g, this.b -= ss.b, this
      }
      subtractFromFloats(ss, Ms, qs) {
        return new Xs(this.r - ss, this.g - Ms, this.b - qs)
      }
      subtractFromFloatsToRef(ss, Ms, qs, Ps) {
        return Ps.r = this.r - ss, Ps.g = this.g - Ms, Ps.b = this.b - qs, Ps
      }
      clone() {
        return new Xs(this.r, this.g, this.b)
      }
      uL(ss) {
        return this.r = ss.r, this.g = ss.g, this.b = ss.b, this
      }
      BPs(ss, Ms, qs) {
        return this.r = ss, this.g = Ms, this.b = qs, this
      }
      set(ss, Ms, qs) {
        return this.BPs(ss, Ms, qs)
      }
      lqs(ss) {
        return this.r = this.g = this.b = ss, this
      }
      toHexString() {
        const ss = Math.round(255 * this.r),
          Ms = Math.round(255 * this.g),
          qs = Math.round(255 * this.b);
        return "#" + (0, Ys.ToHex)(ss) + (0, Ys.ToHex)(Ms) + (0, Ys.ToHex)(qs)
      }
      fromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new Xs)
      }
      toHSVToRef(ss) {
        const Ms = this.r,
          qs = this.g,
          Ps = this.b,
          as = Math.max(Ms, qs, Ps),
          Ys = Math.min(Ms, qs, Ps);
        let bs = 0,
          gs = 0;
        const vs = as,
          Fs = as - Ys;
        return 0 !== as && (gs = Fs / as), as != Ys && (as == Ms ? (bs = (qs - Ps) / Fs, qs < Ps && (bs += 6)) : as == qs ? bs = (Ps - Ms) / Fs + 2 : as == Ps && (bs = (Ms - qs) / Fs + 4), bs *= 60), ss.r = bs, ss.g = gs, ss.b = vs, ss
      }
      toLinearSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = new Xs;
        return this.toLinearSpaceToRef(Ms, ss), Ms
      }
      toLinearSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = vs(this.r), ss.g = vs(this.g), ss.b = vs(this.b)) : (ss.r = gs(this.r), ss.g = gs(this.g), ss.b = gs(this.b)), this
      }
      toGammaSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = new Xs;
        return this.toGammaSpaceToRef(Ms, ss), Ms
      }
      toGammaSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = zs(this.r), ss.g = zs(this.g), ss.b = zs(this.b)) : (ss.r = Fs(this.r), ss.g = Fs(this.g), ss.b = Fs(this.b)), this
      }
      static HSVtoRGBToRef(ss, Ms, qs, Ps) {
        const as = qs * Ms,
          Ys = ss / 60,
          bs = as * (1 - Math.abs(Ys % 2 - 1));
        let gs = 0,
          vs = 0,
          Fs = 0;
        Ys >= 0 && Ys <= 1 ? (gs = as, vs = bs) : Ys >= 1 && Ys <= 2 ? (gs = bs, vs = as) : Ys >= 2 && Ys <= 3 ? (vs = as, Fs = bs) : Ys >= 3 && Ys <= 4 ? (vs = bs, Fs = as) : Ys >= 4 && Ys <= 5 ? (gs = bs, Fs = as) : Ys >= 5 && Ys <= 6 && (gs = as, Fs = bs);
        const zs = qs - as;
        return Ps.r = gs + zs, Ps.g = vs + zs, Ps.b = Fs + zs, Ps
      }
      static FromHSV(ss, Ms, qs) {
        const Ps = new Xs(0, 0, 0);
        return Xs.HSVtoRGBToRef(ss, Ms, qs, Ps), Ps
      }
      static FromHexString(ss) {
        return new Xs(0, 0, 0).fromHexString(ss)
      }
      static FromArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Xs(ss[Ms], ss[Ms + 1], ss[Ms + 2])
      }
      static FromArrayToRef(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        qs.r = ss[Ms], qs.g = ss[Ms + 1], qs.b = ss[Ms + 2]
      }
      static FromInts(ss, Ms, qs) {
        return new Xs(ss / 255, Ms / 255, qs / 255)
      }
      static Lerp(ss, Ms, qs) {
        const Ps = new Xs(0, 0, 0);
        return Xs.LerpToRef(ss, Ms, qs, Ps), Ps
      }
      static LerpToRef(ss, Ms, qs, Ps) {
        Ps.r = ss.r + (Ms.r - ss.r) * qs, Ps.g = ss.g + (Ms.g - ss.g) * qs, Ps.b = ss.b + (Ms.b - ss.b) * qs
      }
      static Hermite(ss, Ms, qs, Ps, as) {
        const Ys = as * as,
          bs = as * Ys,
          gs = 2 * bs - 3 * Ys + 1,
          vs = -2 * bs + 3 * Ys,
          Fs = bs - 2 * Ys + as,
          zs = bs - Ys,
          ds = ss.r * gs + qs.r * vs + Ms.r * Fs + Ps.r * zs,
          os = ss.g * gs + qs.g * vs + Ms.g * Fs + Ps.g * zs,
          Bs = ss.b * gs + qs.b * vs + Ms.b * Fs + Ps.b * zs;
        return new Xs(ds, os, Bs)
      }
      static Hermite1stDerivative(ss, Ms, qs, Ps, as) {
        const Ys = Xs.Black();
        return this.Hermite1stDerivativeToRef(ss, Ms, qs, Ps, as, Ys), Ys
      }
      static Hermite1stDerivativeToRef(ss, Ms, qs, Ps, as, Ys) {
        const bs = as * as;
        Ys.r = 6 * (bs - as) * ss.r + (3 * bs - 4 * as + 1) * Ms.r + 6 * (-bs + as) * qs.r + (3 * bs - 2 * as) * Ps.r, Ys.g = 6 * (bs - as) * ss.g + (3 * bs - 4 * as + 1) * Ms.g + 6 * (-bs + as) * qs.g + (3 * bs - 2 * as) * Ps.g, Ys.b = 6 * (bs - as) * ss.b + (3 * bs - 4 * as + 1) * Ms.b + 6 * (-bs + as) * qs.b + (3 * bs - 2 * as) * Ps.b
      }
      static Red() {
        return new Xs(1, 0, 0)
      }
      static Green() {
        return new Xs(0, 1, 0)
      }
      static Blue() {
        return new Xs(0, 0, 1)
      }
      static Black() {
        return new Xs(0, 0, 0)
      }
      static get BlackReadOnly() {
        return Xs._BlackReadOnly
      }
      static White() {
        return new Xs(1, 1, 1)
      }
      static Purple() {
        return new Xs(.5, 0, .5)
      }
      static Magenta() {
        return new Xs(1, 0, 1)
      }
      static Yellow() {
        return new Xs(1, 1, 0)
      }
      static Gray() {
        return new Xs(.5, .5, .5)
      }
      static Teal() {
        return new Xs(0, 1, 1)
      }
      static Random() {
        return new Xs(Math.random(), Math.random(), Math.random())
      }
    }
    Xs._V8PerformanceHack = new Xs(.5, .5, .5), Xs._BlackReadOnly = Xs.Black();
    class ds {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = ss, this.g = Ms, this.b = qs, this.a = Ps
      }
      mbs() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Ms] = this.r, ss[Ms + 1] = this.g, ss[Ms + 2] = this.b, ss[Ms + 3] = this.a, this
      }
      Nz(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = ss[Ms], this.g = ss[Ms + 1], this.b = ss[Ms + 2], this.a = ss[Ms + 3], this
      }
      equals(ss) {
        return ss && this.r === ss.r && this.g === ss.g && this.b === ss.b && this.a === ss.a
      }
      add(ss) {
        return new ds(this.r + ss.r, this.g + ss.g, this.b + ss.b, this.a + ss.a)
      }
      addToRef(ss, Ms) {
        return Ms.r = this.r + ss.r, Ms.g = this.g + ss.g, Ms.b = this.b + ss.b, Ms.a = this.a + ss.a, Ms
      }
      addInPlace(ss) {
        return this.r += ss.r, this.g += ss.g, this.b += ss.b, this.a += ss.a, this
      }
      addInPlaceFromFloats(ss, Ms, qs, Ps) {
        return this.r += ss, this.g += Ms, this.b += qs, this.a += Ps, this
      }
      subtract(ss) {
        return new ds(this.r - ss.r, this.g - ss.g, this.b - ss.b, this.a - ss.a)
      }
      subtractToRef(ss, Ms) {
        return Ms.r = this.r - ss.r, Ms.g = this.g - ss.g, Ms.b = this.b - ss.b, Ms.a = this.a - ss.a, Ms
      }
      Mzs(ss) {
        return this.r -= ss.r, this.g -= ss.g, this.b -= ss.b, this.a -= ss.a, this
      }
      subtractFromFloats(ss, Ms, qs, Ps) {
        return new ds(this.r - ss, this.g - Ms, this.b - qs, this.a - Ps)
      }
      subtractFromFloatsToRef(ss, Ms, qs, Ps, as) {
        return as.r = this.r - ss, as.g = this.g - Ms, as.b = this.b - qs, as.a = this.a - Ps, as
      }
      scale(ss) {
        return new ds(this.r * ss, this.g * ss, this.b * ss, this.a * ss)
      }
      scaleInPlace(ss) {
        return this.r *= ss, this.g *= ss, this.b *= ss, this.a *= ss, this
      }
      scaleToRef(ss, Ms) {
        return Ms.r = this.r * ss, Ms.g = this.g * ss, Ms.b = this.b * ss, Ms.a = this.a * ss, Ms
      }
      scaleAndAddToRef(ss, Ms) {
        return Ms.r += this.r * ss, Ms.g += this.g * ss, Ms.b += this.b * ss, Ms.a += this.a * ss, Ms
      }
      clampToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        return qs.r = (0, Ys.Clamp)(this.r, ss, Ms), qs.g = (0, Ys.Clamp)(this.g, ss, Ms), qs.b = (0, Ys.Clamp)(this.b, ss, Ms), qs.a = (0, Ys.Clamp)(this.a, ss, Ms), qs
      }
      multiply(ss) {
        return new ds(this.r * ss.r, this.g * ss.g, this.b * ss.b, this.a * ss.a)
      }
      multiplyToRef(ss, Ms) {
        return Ms.r = this.r * ss.r, Ms.g = this.g * ss.g, Ms.b = this.b * ss.b, Ms.a = this.a * ss.a, Ms
      }
      multiplyInPlace(ss) {
        return this.r *= ss.r, this.g *= ss.g, this.b *= ss.b, this.a *= ss.a, this
      }
      multiplyByFloats(ss, Ms, qs, Ps) {
        return new ds(this.r * ss, this.g * Ms, this.b * qs, this.a * Ps)
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ss, Ms) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(ss) {
        return this.r = Math.min(this.r, ss.r), this.g = Math.min(this.g, ss.g), this.b = Math.min(this.b, ss.b), this.a = Math.min(this.a, ss.a), this
      }
      maximizeInPlace(ss) {
        return this.r = Math.max(this.r, ss.r), this.g = Math.max(this.g, ss.g), this.b = Math.max(this.b, ss.b), this.a = Math.max(this.a, ss.a), this
      }
      minimizeInPlaceFromFloats(ss, Ms, qs, Ps) {
        return this.r = Math.min(ss, this.r), this.g = Math.min(Ms, this.g), this.b = Math.min(qs, this.b), this.a = Math.min(Ps, this.a), this
      }
      maximizeInPlaceFromFloats(ss, Ms, qs, Ps) {
        return this.r = Math.max(ss, this.r), this.g = Math.max(Ms, this.g), this.b = Math.max(qs, this.b), this.a = Math.max(Ps, this.a), this
      }
      floorToRef(ss) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(ss) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      zJ() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ss) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : as.c;
        return (0, Ys.WithinEpsilon)(this.r, ss.r, Ms) && (0, Ys.WithinEpsilon)(this.g, ss.g, Ms) && (0, Ys.WithinEpsilon)(this.b, ss.b, Ms) && (0, Ys.WithinEpsilon)(this.a, ss.a, Ms)
      }
      Izs(ss, Ms, qs, Ps) {
        return this.r === ss && this.g === Ms && this.b === qs && this.a === Ps
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let ss = 255 * this.r | 0;
        return ss = 397 * ss ^ 255 * this.g, ss = 397 * ss ^ 255 * this.b, ss = 397 * ss ^ 255 * this.a, ss
      }
      clone() {
        return (new ds).uL(this)
      }
      uL(ss) {
        return this.r = ss.r, this.g = ss.g, this.b = ss.b, this.a = ss.a, this
      }
      BPs(ss, Ms, qs, Ps) {
        return this.r = ss, this.g = Ms, this.b = qs, this.a = Ps, this
      }
      set(ss, Ms, qs, Ps) {
        return this.BPs(ss, Ms, qs, Ps)
      }
      lqs(ss) {
        return this.r = this.g = this.b = this.a = ss, this
      }
      toHexString() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = Math.round(255 * this.r),
          qs = Math.round(255 * this.g),
          Ps = Math.round(255 * this.b);
        if (ss) return "#" + (0, Ys.ToHex)(Ms) + (0, Ys.ToHex)(qs) + (0, Ys.ToHex)(Ps);
        const as = Math.round(255 * this.a);
        return "#" + (0, Ys.ToHex)(Ms) + (0, Ys.ToHex)(qs) + (0, Ys.ToHex)(Ps) + (0, Ys.ToHex)(as)
      }
      fromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 9 !== ss.length && 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255, 9 === ss.length && (this.a = parseInt(ss.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = new ds;
        return this.toLinearSpaceToRef(Ms, ss), Ms
      }
      toLinearSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = vs(this.r), ss.g = vs(this.g), ss.b = vs(this.b)) : (ss.r = gs(this.r), ss.g = gs(this.g), ss.b = gs(this.b)), ss.a = this.a, this
      }
      toGammaSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = new ds;
        return this.toGammaSpaceToRef(Ms, ss), Ms
      }
      toGammaSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = zs(this.r), ss.g = zs(this.g), ss.b = zs(this.b)) : (ss.r = Fs(this.r), ss.g = Fs(this.g), ss.b = Fs(this.b)), ss.a = this.a, this
      }
      static FromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 9 !== ss.length && 7 !== ss.length ? new ds(0, 0, 0, 0) : new ds(0, 0, 0, 1).fromHexString(ss)
      }
      static Lerp(ss, Ms, qs) {
        return ds.LerpToRef(ss, Ms, qs, new ds)
      }
      static LerpToRef(ss, Ms, qs, Ps) {
        return Ps.r = ss.r + (Ms.r - ss.r) * qs, Ps.g = ss.g + (Ms.g - ss.g) * qs, Ps.b = ss.b + (Ms.b - ss.b) * qs, Ps.a = ss.a + (Ms.a - ss.a) * qs, Ps
      }
      static Hermite(ss, Ms, qs, Ps, as) {
        const Ys = as * as,
          bs = as * Ys,
          gs = 2 * bs - 3 * Ys + 1,
          vs = -2 * bs + 3 * Ys,
          Fs = bs - 2 * Ys + as,
          zs = bs - Ys,
          Xs = ss.r * gs + qs.r * vs + Ms.r * Fs + Ps.r * zs,
          os = ss.g * gs + qs.g * vs + Ms.g * Fs + Ps.g * zs,
          Bs = ss.b * gs + qs.b * vs + Ms.b * Fs + Ps.b * zs,
          Os = ss.a * gs + qs.a * vs + Ms.a * Fs + Ps.a * zs;
        return new ds(Xs, os, Bs, Os)
      }
      static Hermite1stDerivative(ss, Ms, qs, Ps, as) {
        const Ys = new ds;
        return this.Hermite1stDerivativeToRef(ss, Ms, qs, Ps, as, Ys), Ys
      }
      static Hermite1stDerivativeToRef(ss, Ms, qs, Ps, as, Ys) {
        const bs = as * as;
        Ys.r = 6 * (bs - as) * ss.r + (3 * bs - 4 * as + 1) * Ms.r + 6 * (-bs + as) * qs.r + (3 * bs - 2 * as) * Ps.r, Ys.g = 6 * (bs - as) * ss.g + (3 * bs - 4 * as + 1) * Ms.g + 6 * (-bs + as) * qs.g + (3 * bs - 2 * as) * Ps.g, Ys.b = 6 * (bs - as) * ss.b + (3 * bs - 4 * as + 1) * Ms.b + 6 * (-bs + as) * qs.b + (3 * bs - 2 * as) * Ps.b, Ys.a = 6 * (bs - as) * ss.a + (3 * bs - 4 * as + 1) * Ms.a + 6 * (-bs + as) * qs.a + (3 * bs - 2 * as) * Ps.a
      }
      static FromColor3(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ds(ss.r, ss.g, ss.b, Ms)
      }
      static FromArray(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ds(ss[Ms], ss[Ms + 1], ss[Ms + 2], ss[Ms + 3])
      }
      static FromArrayToRef(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          qs = arguments.length > 2 ? arguments[2] : void 0;
        qs.r = ss[Ms], qs.g = ss[Ms + 1], qs.b = ss[Ms + 2], qs.a = ss[Ms + 3]
      }
      static FromInts(ss, Ms, qs, Ps) {
        return new ds(ss / 255, Ms / 255, qs / 255, Ps / 255)
      }
      static CheckColors4(ss, Ms) {
        if (ss.length === 3 * Ms) {
          const Ms = [];
          for (let qs = 0; qs < ss.length; qs += 3) {
            const Ps = qs / 3 * 4;
            Ms[Ps] = ss[qs], Ms[Ps + 1] = ss[qs + 1], Ms[Ps + 2] = ss[qs + 2], Ms[Ps + 3] = 1
          }
          return Ms
        }
        return ss
      }
    }
    ds._V8PerformanceHack = new ds(.5, .5, .5, .5);
    class os {}
    os.Color3 = (0, Ps.c)(3, Xs.Black), os.Color4 = (0, Ps.c)(3, (() => new ds(0, 0, 0, 0)));
    let Bs = !1;

    function Os() {
      Bs || (Bs = !0, Object.defineProperties(Xs.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ds.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, bs.e)("BABYLON.Color3", Xs), (0, bs.e)("BABYLON.Color4", ds))
    }
  },
  40076: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      g: () => Ps,
      i: () => as
    });
    const Ps = 1 / 2.2,
      as = 2.2;
    Math.sqrt(5);
    let Ys = .001
  },
  40101: (ss, Ms, qs) => {
    function Ps(ss) {
      return parseInt(ss.toString().replace(/\W/g, ""))
    }

    function as(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ss - Ms) <= qs
    }

    function Ys(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ss < Ms - Ps || ss > qs + Ps
    }

    function bs(ss, Ms) {
      return ss === Ms ? ss : Math.random() * (Ms - ss) + ss
    }

    function gs(ss, Ms, qs) {
      return ss + (Ms - ss) * qs
    }

    function vs(ss, Ms, qs) {
      let Ps = is(Ms - ss, 360);
      return Ps > 180 && (Ps -= 360), ss + Ps * ds(qs)
    }

    function Fs(ss, Ms, qs) {
      let Ps;
      return Ps = ss != Ms ? ds((qs - ss) / (Ms - ss)) : 0, Ps
    }

    function zs(ss, Ms, qs, Ps, as) {
      const Ys = as * as,
        bs = as * Ys;
      return ss * (2 * bs - 3 * Ys + 1) + qs * (-2 * bs + 3 * Ys) + Ms * (bs - 2 * Ys + as) + Ps * (bs - Ys)
    }

    function Xs(ss, Ms, qs, Ps, as) {
      const Ys = as * as;
      return 6 * (Ys - as) * ss + (3 * Ys - 4 * as + 1) * Ms + 6 * (-Ys + as) * qs + (3 * Ys - 2 * as) * Ps
    }

    function ds(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(qs, Math.max(Ms, ss))
    }

    function os(ss) {
      return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
    }

    function Bs(ss) {
      const Ms = ss.toString(16);
      return ss <= 15 ? ("0" + Ms).toUpperCase() : Ms.toUpperCase()
    }

    function Os(ss) {
      if (Math.log2) return Math.floor(Math.log2(ss));
      if (ss < 0) return NaN;
      if (0 === ss) return -1 / 0;
      let Ms = 0;
      if (ss < 1) {
        for (; ss < 1;) Ms++, ss *= 2;
        Ms = -Ms
      } else if (ss > 1)
        for (; ss > 1;) Ms++, ss = Math.floor(ss / 2);
      return Ms
    }

    function is(ss, Ms) {
      return ss - Math.floor(ss / Ms) * Ms
    }

    function Ds(ss, Ms, qs) {
      return (ss - Ms) / (qs - Ms)
    }

    function ts(ss, Ms, qs) {
      return ss * (qs - Ms) + Ms
    }

    function Gs(ss, Ms) {
      let qs = is(Ms - ss, 360);
      return qs > 180 && (qs -= 360), qs
    }

    function Zs(ss, Ms) {
      const qs = is(ss, 2 * Ms);
      return Ms - Math.abs(qs - Ms)
    }

    function Us(ss, Ms, qs) {
      let Ps = ds(qs);
      return Ps = -2 * Ps * Ps * Ps + 3 * Ps * Ps, Ms * Ps + ss * (1 - Ps)
    }

    function Qs(ss, Ms, qs) {
      let Ps;
      return Ps = Math.abs(Ms - ss) <= qs ? Ms : ss + Math.sign(Ms - ss) * qs, Ps
    }

    function Ws(ss, Ms, qs) {
      const Ps = Gs(ss, Ms);
      let as;
      return as = -qs < Ps && Ps < qs ? Ms : Qs(ss, Ms = ss + Ps, qs), as
    }

    function Es(ss, Ms, qs) {
      return (ss - Ms) / (qs - Ms)
    }

    function cs(ss, Ms, qs) {
      return (qs - Ms) * ss + Ms
    }

    function Ss(ss, Ms) {
      const qs = ss % Ms;
      return 0 === qs ? Ms : Ss(Ms, qs)
    }
    qs.r(Ms), qs.d(Ms, {
      Clamp: () => ds,
      DeltaAngle: () => Gs,
      Denormalize: () => ts,
      ExtractAsInt: () => Ps,
      Hermite: () => zs,
      Hermite1stDerivative: () => Xs,
      HighestCommonFactor: () => Ss,
      ILog2: () => Os,
      InverseLerp: () => Fs,
      Lerp: () => gs,
      LerpAngle: () => vs,
      MoveTowards: () => Qs,
      MoveTowardsAngle: () => Ws,
      Normalize: () => Ds,
      NormalizeRadians: () => os,
      OutsideRange: () => Ys,
      PercentToRange: () => cs,
      PingPong: () => Zs,
      RandomRange: () => bs,
      RangeToPercent: () => Es,
      Repeat: () => is,
      SmoothStep: () => Us,
      ToHex: () => Bs,
      WithinEpsilon: () => as
    })
  },
  40078: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      const qs = [];
      for (let Ps = 0; Ps < ss; ++Ps) qs.push(Ms());
      return qs
    }

    function as(ss, Ms) {
      return Ps(ss, Ms)
    }
    qs.d(Ms, {
      c: () => Ps,
      f: () => as,
      g: () => bs
    });
    const Ys = ["push", "splice", "pop", "shift", "unshift"];

    function bs(ss, Ms) {
      const qs = Ys.map((qs => function(ss, Ms, qs) {
        const Ps = ss[Ms];
        if ("function" !== typeof Ps) return null;
        const as = function() {
          const Ps = ss.length,
            Ys = as.previous.apply(ss, arguments);
          return qs(Ms, Ps), Ys
        };
        return Ps.next = as, as.previous = Ps, ss[Ms] = as, () => {
          const qs = as.previous;
          if (!qs) return;
          const Ps = as.next;
          Ps ? (qs.next = Ps, Ps.previous = qs) : (qs.next = void 0, ss[Ms] = qs), as.next = void 0, as.previous = void 0
        }
      }(ss, qs, Ms)));
      return () => {
        for (const ss of qs) ss?.()
      }
    }
  },
  40115: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      e: () => as
    });
    const Ps = {};

    function as(ss, Ms) {
      Ps[ss] = Ms
    }

    function Ys(ss) {
      return Ps[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);