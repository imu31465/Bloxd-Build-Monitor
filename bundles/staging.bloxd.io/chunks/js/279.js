export const id = 279;
export const ids = [279];
export const modules = {
  39406: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Nr,
      f: () => yr,
      j: () => ar,
      k: () => qr
    });
    var pr = tr(39296),
      sr = tr(39287),
      Kr = tr(39319),
      Cr = tr(39332);

    function br(rr) {
      return Math.pow(rr, sr.f)
    }

    function kr(rr) {
      return rr <= .04045 ? .0773993808 * rr : Math.pow(.947867299 * (rr + .055), 2.4)
    }

    function Sr(rr) {
      return Math.pow(rr, sr.d)
    }

    function Rr(rr) {
      return rr <= .0031308 ? 12.92 * rr : 1.055 * Math.pow(rr, .41666) - .055
    }
    class Nr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = rr, this.g = Lr, this.b = tr
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let rr = 255 * this.r | 0;
        return rr = 397 * rr ^ 255 * this.g, rr = 397 * rr ^ 255 * this.b, rr
      }
      toArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return rr[Lr] = this.r, rr[Lr + 1] = this.g, rr[Lr + 2] = this.b, this
      }
      aN(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Nr.FromArrayToRef(rr, Lr, this), this
      }
      toColor4() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new yr(this.r, this.g, this.b, rr)
      }
      VKr() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(rr) {
        return new Nr(this.r * rr.r, this.g * rr.g, this.b * rr.b)
      }
      multiplyToRef(rr, Lr) {
        return Lr.r = this.r * rr.r, Lr.g = this.g * rr.g, Lr.b = this.b * rr.b, Lr
      }
      multiplyInPlace(rr) {
        return this.r *= rr.r, this.g *= rr.g, this.b *= rr.b, this
      }
      multiplyByFloats(rr, Lr, tr) {
        return new Nr(this.r * rr, this.g * Lr, this.b * tr)
      }
      divide(rr) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(rr, Lr) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(rr) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(rr) {
        return this.minimizeInPlaceFromFloats(rr.r, rr.g, rr.b)
      }
      maximizeInPlace(rr) {
        return this.maximizeInPlaceFromFloats(rr.r, rr.g, rr.b)
      }
      minimizeInPlaceFromFloats(rr, Lr, tr) {
        return this.r = Math.min(rr, this.r), this.g = Math.min(Lr, this.g), this.b = Math.min(tr, this.b), this
      }
      maximizeInPlaceFromFloats(rr, Lr, tr) {
        return this.r = Math.max(rr, this.r), this.g = Math.max(Lr, this.g), this.b = Math.max(tr, this.b), this
      }
      floorToRef(rr) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(rr) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(rr) {
        return rr && this.r === rr.r && this.g === rr.g && this.b === rr.b
      }
      equalsFloats(rr, Lr, tr) {
        return this.FSr(rr, Lr, tr)
      }
      FSr(rr, Lr, tr) {
        return this.r === rr && this.g === Lr && this.b === tr
      }
      equalsWithEpsilon(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr.b;
        return (0, Kr.WithinEpsilon)(this.r, rr.r, Lr) && (0, Kr.WithinEpsilon)(this.g, rr.g, Lr) && (0, Kr.WithinEpsilon)(this.b, rr.b, Lr)
      }
      ta() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(rr) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(rr) {
        return new Nr(this.r * rr, this.g * rr, this.b * rr)
      }
      scaleInPlace(rr) {
        return this.r *= rr, this.g *= rr, this.b *= rr, this
      }
      scaleToRef(rr, Lr) {
        return Lr.r = this.r * rr, Lr.g = this.g * rr, Lr.b = this.b * rr, Lr
      }
      scaleAndAddToRef(rr, Lr) {
        return Lr.r += this.r * rr, Lr.g += this.g * rr, Lr.b += this.b * rr, Lr
      }
      clampToRef() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        return tr.r = (0, Kr.Clamp)(this.r, rr, Lr), tr.g = (0, Kr.Clamp)(this.g, rr, Lr), tr.b = (0, Kr.Clamp)(this.b, rr, Lr), tr
      }
      add(rr) {
        return new Nr(this.r + rr.r, this.g + rr.g, this.b + rr.b)
      }
      addInPlace(rr) {
        return this.r += rr.r, this.g += rr.g, this.b += rr.b, this
      }
      addInPlaceFromFloats(rr, Lr, tr) {
        return this.r += rr, this.g += Lr, this.b += tr, this
      }
      addToRef(rr, Lr) {
        return Lr.r = this.r + rr.r, Lr.g = this.g + rr.g, Lr.b = this.b + rr.b, Lr
      }
      subtract(rr) {
        return new Nr(this.r - rr.r, this.g - rr.g, this.b - rr.b)
      }
      subtractToRef(rr, Lr) {
        return Lr.r = this.r - rr.r, Lr.g = this.g - rr.g, Lr.b = this.b - rr.b, Lr
      }
      rSr(rr) {
        return this.r -= rr.r, this.g -= rr.g, this.b -= rr.b, this
      }
      subtractFromFloats(rr, Lr, tr) {
        return new Nr(this.r - rr, this.g - Lr, this.b - tr)
      }
      subtractFromFloatsToRef(rr, Lr, tr, pr) {
        return pr.r = this.r - rr, pr.g = this.g - Lr, pr.b = this.b - tr, pr
      }
      clone() {
        return new Nr(this.r, this.g, this.b)
      }
      gJ(rr) {
        return this.r = rr.r, this.g = rr.g, this.b = rr.b, this
      }
      jtr(rr, Lr, tr) {
        return this.r = rr, this.g = Lr, this.b = tr, this
      }
      set(rr, Lr, tr) {
        return this.jtr(rr, Lr, tr)
      }
      ILr(rr) {
        return this.r = this.g = this.b = rr, this
      }
      toHexString() {
        const rr = Math.round(255 * this.r),
          Lr = Math.round(255 * this.g),
          tr = Math.round(255 * this.b);
        return "#" + (0, Kr.ToHex)(rr) + (0, Kr.ToHex)(Lr) + (0, Kr.ToHex)(tr)
      }
      fromHexString(rr) {
        return "#" !== rr.substring(0, 1) || 7 !== rr.length || (this.r = parseInt(rr.substring(1, 3), 16) / 255, this.g = parseInt(rr.substring(3, 5), 16) / 255, this.b = parseInt(rr.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new Nr)
      }
      toHSVToRef(rr) {
        const Lr = this.r,
          tr = this.g,
          pr = this.b,
          sr = Math.max(Lr, tr, pr),
          Kr = Math.min(Lr, tr, pr);
        let Cr = 0,
          br = 0;
        const kr = sr,
          Sr = sr - Kr;
        return 0 !== sr && (br = Sr / sr), sr != Kr && (sr == Lr ? (Cr = (tr - pr) / Sr, tr < pr && (Cr += 6)) : sr == tr ? Cr = (pr - Lr) / Sr + 2 : sr == pr && (Cr = (Lr - tr) / Sr + 4), Cr *= 60), rr.r = Cr, rr.g = br, rr.b = kr, rr
      }
      toLinearSpace() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = new Nr;
        return this.toLinearSpaceToRef(Lr, rr), Lr
      }
      toLinearSpaceToRef(rr) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (rr.r = kr(this.r), rr.g = kr(this.g), rr.b = kr(this.b)) : (rr.r = br(this.r), rr.g = br(this.g), rr.b = br(this.b)), this
      }
      toGammaSpace() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = new Nr;
        return this.toGammaSpaceToRef(Lr, rr), Lr
      }
      toGammaSpaceToRef(rr) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (rr.r = Rr(this.r), rr.g = Rr(this.g), rr.b = Rr(this.b)) : (rr.r = Sr(this.r), rr.g = Sr(this.g), rr.b = Sr(this.b)), this
      }
      static HSVtoRGBToRef(rr, Lr, tr, pr) {
        const sr = tr * Lr,
          Kr = rr / 60,
          Cr = sr * (1 - Math.abs(Kr % 2 - 1));
        let br = 0,
          kr = 0,
          Sr = 0;
        Kr >= 0 && Kr <= 1 ? (br = sr, kr = Cr) : Kr >= 1 && Kr <= 2 ? (br = Cr, kr = sr) : Kr >= 2 && Kr <= 3 ? (kr = sr, Sr = Cr) : Kr >= 3 && Kr <= 4 ? (kr = Cr, Sr = sr) : Kr >= 4 && Kr <= 5 ? (br = Cr, Sr = sr) : Kr >= 5 && Kr <= 6 && (br = sr, Sr = Cr);
        const Rr = tr - sr;
        return pr.r = br + Rr, pr.g = kr + Rr, pr.b = Sr + Rr, pr
      }
      static FromHSV(rr, Lr, tr) {
        const pr = new Nr(0, 0, 0);
        return Nr.HSVtoRGBToRef(rr, Lr, tr, pr), pr
      }
      static FromHexString(rr) {
        return new Nr(0, 0, 0).fromHexString(rr)
      }
      static FromArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Nr(rr[Lr], rr[Lr + 1], rr[Lr + 2])
      }
      static FromArrayToRef(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        tr.r = rr[Lr], tr.g = rr[Lr + 1], tr.b = rr[Lr + 2]
      }
      static FromInts(rr, Lr, tr) {
        return new Nr(rr / 255, Lr / 255, tr / 255)
      }
      static Lerp(rr, Lr, tr) {
        const pr = new Nr(0, 0, 0);
        return Nr.LerpToRef(rr, Lr, tr, pr), pr
      }
      static LerpToRef(rr, Lr, tr, pr) {
        pr.r = rr.r + (Lr.r - rr.r) * tr, pr.g = rr.g + (Lr.g - rr.g) * tr, pr.b = rr.b + (Lr.b - rr.b) * tr
      }
      static Hermite(rr, Lr, tr, pr, sr) {
        const Kr = sr * sr,
          Cr = sr * Kr,
          br = 2 * Cr - 3 * Kr + 1,
          kr = -2 * Cr + 3 * Kr,
          Sr = Cr - 2 * Kr + sr,
          Rr = Cr - Kr,
          yr = rr.r * br + tr.r * kr + Lr.r * Sr + pr.r * Rr,
          qr = rr.g * br + tr.g * kr + Lr.g * Sr + pr.g * Rr,
          Br = rr.b * br + tr.b * kr + Lr.b * Sr + pr.b * Rr;
        return new Nr(yr, qr, Br)
      }
      static Hermite1stDerivative(rr, Lr, tr, pr, sr) {
        const Kr = Nr.Black();
        return this.Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, Kr), Kr
      }
      static Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, Kr) {
        const Cr = sr * sr;
        Kr.r = 6 * (Cr - sr) * rr.r + (3 * Cr - 4 * sr + 1) * Lr.r + 6 * (-Cr + sr) * tr.r + (3 * Cr - 2 * sr) * pr.r, Kr.g = 6 * (Cr - sr) * rr.g + (3 * Cr - 4 * sr + 1) * Lr.g + 6 * (-Cr + sr) * tr.g + (3 * Cr - 2 * sr) * pr.g, Kr.b = 6 * (Cr - sr) * rr.b + (3 * Cr - 4 * sr + 1) * Lr.b + 6 * (-Cr + sr) * tr.b + (3 * Cr - 2 * sr) * pr.b
      }
      static Red() {
        return new Nr(1, 0, 0)
      }
      static Green() {
        return new Nr(0, 1, 0)
      }
      static Blue() {
        return new Nr(0, 0, 1)
      }
      static Black() {
        return new Nr(0, 0, 0)
      }
      static get BlackReadOnly() {
        return Nr._BlackReadOnly
      }
      static White() {
        return new Nr(1, 1, 1)
      }
      static Purple() {
        return new Nr(.5, 0, .5)
      }
      static Magenta() {
        return new Nr(1, 0, 1)
      }
      static Yellow() {
        return new Nr(1, 1, 0)
      }
      static Gray() {
        return new Nr(.5, .5, .5)
      }
      static Teal() {
        return new Nr(0, 1, 1)
      }
      static Random() {
        return new Nr(Math.random(), Math.random(), Math.random())
      }
    }
    Nr._V8PerformanceHack = new Nr(.5, .5, .5), Nr._BlackReadOnly = Nr.Black();
    class yr {
      constructor() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = rr, this.g = Lr, this.b = tr, this.a = pr
      }
      VKr() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return rr[Lr] = this.r, rr[Lr + 1] = this.g, rr[Lr + 2] = this.b, rr[Lr + 3] = this.a, this
      }
      aN(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = rr[Lr], this.g = rr[Lr + 1], this.b = rr[Lr + 2], this.a = rr[Lr + 3], this
      }
      equals(rr) {
        return rr && this.r === rr.r && this.g === rr.g && this.b === rr.b && this.a === rr.a
      }
      add(rr) {
        return new yr(this.r + rr.r, this.g + rr.g, this.b + rr.b, this.a + rr.a)
      }
      addToRef(rr, Lr) {
        return Lr.r = this.r + rr.r, Lr.g = this.g + rr.g, Lr.b = this.b + rr.b, Lr.a = this.a + rr.a, Lr
      }
      addInPlace(rr) {
        return this.r += rr.r, this.g += rr.g, this.b += rr.b, this.a += rr.a, this
      }
      addInPlaceFromFloats(rr, Lr, tr, pr) {
        return this.r += rr, this.g += Lr, this.b += tr, this.a += pr, this
      }
      subtract(rr) {
        return new yr(this.r - rr.r, this.g - rr.g, this.b - rr.b, this.a - rr.a)
      }
      subtractToRef(rr, Lr) {
        return Lr.r = this.r - rr.r, Lr.g = this.g - rr.g, Lr.b = this.b - rr.b, Lr.a = this.a - rr.a, Lr
      }
      rSr(rr) {
        return this.r -= rr.r, this.g -= rr.g, this.b -= rr.b, this.a -= rr.a, this
      }
      subtractFromFloats(rr, Lr, tr, pr) {
        return new yr(this.r - rr, this.g - Lr, this.b - tr, this.a - pr)
      }
      subtractFromFloatsToRef(rr, Lr, tr, pr, sr) {
        return sr.r = this.r - rr, sr.g = this.g - Lr, sr.b = this.b - tr, sr.a = this.a - pr, sr
      }
      scale(rr) {
        return new yr(this.r * rr, this.g * rr, this.b * rr, this.a * rr)
      }
      scaleInPlace(rr) {
        return this.r *= rr, this.g *= rr, this.b *= rr, this.a *= rr, this
      }
      scaleToRef(rr, Lr) {
        return Lr.r = this.r * rr, Lr.g = this.g * rr, Lr.b = this.b * rr, Lr.a = this.a * rr, Lr
      }
      scaleAndAddToRef(rr, Lr) {
        return Lr.r += this.r * rr, Lr.g += this.g * rr, Lr.b += this.b * rr, Lr.a += this.a * rr, Lr
      }
      clampToRef() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        return tr.r = (0, Kr.Clamp)(this.r, rr, Lr), tr.g = (0, Kr.Clamp)(this.g, rr, Lr), tr.b = (0, Kr.Clamp)(this.b, rr, Lr), tr.a = (0, Kr.Clamp)(this.a, rr, Lr), tr
      }
      multiply(rr) {
        return new yr(this.r * rr.r, this.g * rr.g, this.b * rr.b, this.a * rr.a)
      }
      multiplyToRef(rr, Lr) {
        return Lr.r = this.r * rr.r, Lr.g = this.g * rr.g, Lr.b = this.b * rr.b, Lr.a = this.a * rr.a, Lr
      }
      multiplyInPlace(rr) {
        return this.r *= rr.r, this.g *= rr.g, this.b *= rr.b, this.a *= rr.a, this
      }
      multiplyByFloats(rr, Lr, tr, pr) {
        return new yr(this.r * rr, this.g * Lr, this.b * tr, this.a * pr)
      }
      divide(rr) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(rr, Lr) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(rr) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(rr) {
        return this.r = Math.min(this.r, rr.r), this.g = Math.min(this.g, rr.g), this.b = Math.min(this.b, rr.b), this.a = Math.min(this.a, rr.a), this
      }
      maximizeInPlace(rr) {
        return this.r = Math.max(this.r, rr.r), this.g = Math.max(this.g, rr.g), this.b = Math.max(this.b, rr.b), this.a = Math.max(this.a, rr.a), this
      }
      minimizeInPlaceFromFloats(rr, Lr, tr, pr) {
        return this.r = Math.min(rr, this.r), this.g = Math.min(Lr, this.g), this.b = Math.min(tr, this.b), this.a = Math.min(pr, this.a), this
      }
      maximizeInPlaceFromFloats(rr, Lr, tr, pr) {
        return this.r = Math.max(rr, this.r), this.g = Math.max(Lr, this.g), this.b = Math.max(tr, this.b), this.a = Math.max(pr, this.a), this
      }
      floorToRef(rr) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(rr) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      ta() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(rr) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sr.b;
        return (0, Kr.WithinEpsilon)(this.r, rr.r, Lr) && (0, Kr.WithinEpsilon)(this.g, rr.g, Lr) && (0, Kr.WithinEpsilon)(this.b, rr.b, Lr) && (0, Kr.WithinEpsilon)(this.a, rr.a, Lr)
      }
      FSr(rr, Lr, tr, pr) {
        return this.r === rr && this.g === Lr && this.b === tr && this.a === pr
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let rr = 255 * this.r | 0;
        return rr = 397 * rr ^ 255 * this.g, rr = 397 * rr ^ 255 * this.b, rr = 397 * rr ^ 255 * this.a, rr
      }
      clone() {
        return (new yr).gJ(this)
      }
      gJ(rr) {
        return this.r = rr.r, this.g = rr.g, this.b = rr.b, this.a = rr.a, this
      }
      jtr(rr, Lr, tr, pr) {
        return this.r = rr, this.g = Lr, this.b = tr, this.a = pr, this
      }
      set(rr, Lr, tr, pr) {
        return this.jtr(rr, Lr, tr, pr)
      }
      ILr(rr) {
        return this.r = this.g = this.b = this.a = rr, this
      }
      toHexString() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = Math.round(255 * this.r),
          tr = Math.round(255 * this.g),
          pr = Math.round(255 * this.b);
        if (rr) return "#" + (0, Kr.ToHex)(Lr) + (0, Kr.ToHex)(tr) + (0, Kr.ToHex)(pr);
        const sr = Math.round(255 * this.a);
        return "#" + (0, Kr.ToHex)(Lr) + (0, Kr.ToHex)(tr) + (0, Kr.ToHex)(pr) + (0, Kr.ToHex)(sr)
      }
      fromHexString(rr) {
        return "#" !== rr.substring(0, 1) || 9 !== rr.length && 7 !== rr.length || (this.r = parseInt(rr.substring(1, 3), 16) / 255, this.g = parseInt(rr.substring(3, 5), 16) / 255, this.b = parseInt(rr.substring(5, 7), 16) / 255, 9 === rr.length && (this.a = parseInt(rr.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = new yr;
        return this.toLinearSpaceToRef(Lr, rr), Lr
      }
      toLinearSpaceToRef(rr) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (rr.r = kr(this.r), rr.g = kr(this.g), rr.b = kr(this.b)) : (rr.r = br(this.r), rr.g = br(this.g), rr.b = br(this.b)), rr.a = this.a, this
      }
      toGammaSpace() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lr = new yr;
        return this.toGammaSpaceToRef(Lr, rr), Lr
      }
      toGammaSpaceToRef(rr) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (rr.r = Rr(this.r), rr.g = Rr(this.g), rr.b = Rr(this.b)) : (rr.r = Sr(this.r), rr.g = Sr(this.g), rr.b = Sr(this.b)), rr.a = this.a, this
      }
      static FromHexString(rr) {
        return "#" !== rr.substring(0, 1) || 9 !== rr.length && 7 !== rr.length ? new yr(0, 0, 0, 0) : new yr(0, 0, 0, 1).fromHexString(rr)
      }
      static Lerp(rr, Lr, tr) {
        return yr.LerpToRef(rr, Lr, tr, new yr)
      }
      static LerpToRef(rr, Lr, tr, pr) {
        return pr.r = rr.r + (Lr.r - rr.r) * tr, pr.g = rr.g + (Lr.g - rr.g) * tr, pr.b = rr.b + (Lr.b - rr.b) * tr, pr.a = rr.a + (Lr.a - rr.a) * tr, pr
      }
      static Hermite(rr, Lr, tr, pr, sr) {
        const Kr = sr * sr,
          Cr = sr * Kr,
          br = 2 * Cr - 3 * Kr + 1,
          kr = -2 * Cr + 3 * Kr,
          Sr = Cr - 2 * Kr + sr,
          Rr = Cr - Kr,
          Nr = rr.r * br + tr.r * kr + Lr.r * Sr + pr.r * Rr,
          qr = rr.g * br + tr.g * kr + Lr.g * Sr + pr.g * Rr,
          Br = rr.b * br + tr.b * kr + Lr.b * Sr + pr.b * Rr,
          ar = rr.a * br + tr.a * kr + Lr.a * Sr + pr.a * Rr;
        return new yr(Nr, qr, Br, ar)
      }
      static Hermite1stDerivative(rr, Lr, tr, pr, sr) {
        const Kr = new yr;
        return this.Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, Kr), Kr
      }
      static Hermite1stDerivativeToRef(rr, Lr, tr, pr, sr, Kr) {
        const Cr = sr * sr;
        Kr.r = 6 * (Cr - sr) * rr.r + (3 * Cr - 4 * sr + 1) * Lr.r + 6 * (-Cr + sr) * tr.r + (3 * Cr - 2 * sr) * pr.r, Kr.g = 6 * (Cr - sr) * rr.g + (3 * Cr - 4 * sr + 1) * Lr.g + 6 * (-Cr + sr) * tr.g + (3 * Cr - 2 * sr) * pr.g, Kr.b = 6 * (Cr - sr) * rr.b + (3 * Cr - 4 * sr + 1) * Lr.b + 6 * (-Cr + sr) * tr.b + (3 * Cr - 2 * sr) * pr.b, Kr.a = 6 * (Cr - sr) * rr.a + (3 * Cr - 4 * sr + 1) * Lr.a + 6 * (-Cr + sr) * tr.a + (3 * Cr - 2 * sr) * pr.a
      }
      static FromColor3(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new yr(rr.r, rr.g, rr.b, Lr)
      }
      static FromArray(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new yr(rr[Lr], rr[Lr + 1], rr[Lr + 2], rr[Lr + 3])
      }
      static FromArrayToRef(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          tr = arguments.length > 2 ? arguments[2] : void 0;
        tr.r = rr[Lr], tr.g = rr[Lr + 1], tr.b = rr[Lr + 2], tr.a = rr[Lr + 3]
      }
      static FromInts(rr, Lr, tr, pr) {
        return new yr(rr / 255, Lr / 255, tr / 255, pr / 255)
      }
      static CheckColors4(rr, Lr) {
        if (rr.length === 3 * Lr) {
          const Lr = [];
          for (let tr = 0; tr < rr.length; tr += 3) {
            const pr = tr / 3 * 4;
            Lr[pr] = rr[tr], Lr[pr + 1] = rr[tr + 1], Lr[pr + 2] = rr[tr + 2], Lr[pr + 3] = 1
          }
          return Lr
        }
        return rr
      }
    }
    yr._V8PerformanceHack = new yr(.5, .5, .5, .5);
    class qr {}
    qr.Color3 = (0, pr.d)(3, Nr.Black), qr.Color4 = (0, pr.d)(3, (() => new yr(0, 0, 0, 0)));
    let Br = !1;

    function ar() {
      Br || (Br = !0, Object.defineProperties(Nr.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(yr.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, Cr.h)("BABYLON.Color3", Nr), (0, Cr.h)("BABYLON.Color4", yr))
    }
  },
  39287: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => pr,
      f: () => sr
    });
    const pr = 1 / 2.2,
      sr = 2.2;
    Math.sqrt(5);
    let Kr = .001
  },
  39319: (rr, Lr, tr) => {
    function pr(rr) {
      return parseInt(rr.toString().replace(/\W/g, ""))
    }

    function sr(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(rr - Lr) <= tr
    }

    function Kr(rr, Lr, tr) {
      let pr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return rr < Lr - pr || rr > tr + pr
    }

    function Cr(rr, Lr) {
      return rr === Lr ? rr : Math.random() * (Lr - rr) + rr
    }

    function br(rr, Lr, tr) {
      return rr + (Lr - rr) * tr
    }

    function kr(rr, Lr, tr) {
      let pr = er(Lr - rr, 360);
      return pr > 180 && (pr -= 360), rr + pr * yr(tr)
    }

    function Sr(rr, Lr, tr) {
      let pr;
      return pr = rr != Lr ? yr((tr - rr) / (Lr - rr)) : 0, pr
    }

    function Rr(rr, Lr, tr, pr, sr) {
      const Kr = sr * sr,
        Cr = sr * Kr;
      return rr * (2 * Cr - 3 * Kr + 1) + tr * (-2 * Cr + 3 * Kr) + Lr * (Cr - 2 * Kr + sr) + pr * (Cr - Kr)
    }

    function Nr(rr, Lr, tr, pr, sr) {
      const Kr = sr * sr;
      return 6 * (Kr - sr) * rr + (3 * Kr - 4 * sr + 1) * Lr + 6 * (-Kr + sr) * tr + (3 * Kr - 2 * sr) * pr
    }

    function yr(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(tr, Math.max(Lr, rr))
    }

    function qr(rr) {
      return rr -= 2 * Math.PI * Math.floor((rr + Math.PI) / (2 * Math.PI))
    }

    function Br(rr) {
      const Lr = rr.toString(16);
      return rr <= 15 ? ("0" + Lr).toUpperCase() : Lr.toUpperCase()
    }

    function ar(rr) {
      if (Math.log2) return Math.floor(Math.log2(rr));
      if (rr < 0) return NaN;
      if (0 === rr) return -1 / 0;
      let Lr = 0;
      if (rr < 1) {
        for (; rr < 1;) Lr++, rr *= 2;
        Lr = -Lr
      } else if (rr > 1)
        for (; rr > 1;) Lr++, rr = Math.floor(rr / 2);
      return Lr
    }

    function er(rr, Lr) {
      return rr - Math.floor(rr / Lr) * Lr
    }

    function Zr(rr, Lr, tr) {
      return (rr - Lr) / (tr - Lr)
    }

    function vr(rr, Lr, tr) {
      return rr * (tr - Lr) + Lr
    }

    function wr(rr, Lr) {
      let tr = er(Lr - rr, 360);
      return tr > 180 && (tr -= 360), tr
    }

    function xr(rr, Lr) {
      const tr = er(rr, 2 * Lr);
      return Lr - Math.abs(tr - Lr)
    }

    function jr(rr, Lr, tr) {
      let pr = yr(tr);
      return pr = -2 * pr * pr * pr + 3 * pr * pr, Lr * pr + rr * (1 - pr)
    }

    function gr(rr, Lr, tr) {
      let pr;
      return pr = Math.abs(Lr - rr) <= tr ? Lr : rr + Math.sign(Lr - rr) * tr, pr
    }

    function cr(rr, Lr, tr) {
      const pr = wr(rr, Lr);
      let sr;
      return sr = -tr < pr && pr < tr ? Lr : gr(rr, Lr = rr + pr, tr), sr
    }

    function lr(rr, Lr, tr) {
      return (rr - Lr) / (tr - Lr)
    }

    function fr(rr, Lr, tr) {
      return (tr - Lr) * rr + Lr
    }

    function ur(rr, Lr) {
      const tr = rr % Lr;
      return 0 === tr ? Lr : ur(Lr, tr)
    }
    tr.r(Lr), tr.d(Lr, {
      Clamp: () => yr,
      DeltaAngle: () => wr,
      Denormalize: () => vr,
      ExtractAsInt: () => pr,
      Hermite: () => Rr,
      Hermite1stDerivative: () => Nr,
      HighestCommonFactor: () => ur,
      ILog2: () => ar,
      InverseLerp: () => Sr,
      Lerp: () => br,
      LerpAngle: () => kr,
      MoveTowards: () => gr,
      MoveTowardsAngle: () => cr,
      Normalize: () => Zr,
      NormalizeRadians: () => qr,
      OutsideRange: () => Kr,
      PercentToRange: () => fr,
      PingPong: () => xr,
      RandomRange: () => Cr,
      RangeToPercent: () => lr,
      Repeat: () => er,
      SmoothStep: () => jr,
      ToHex: () => Br,
      WithinEpsilon: () => sr
    })
  },
  39296: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      const tr = [];
      for (let pr = 0; pr < rr; ++pr) tr.push(Lr());
      return tr
    }

    function sr(rr, Lr) {
      return pr(rr, Lr)
    }
    tr.d(Lr, {
      d: () => pr,
      e: () => sr,
      i: () => Cr
    });
    const Kr = ["push", "splice", "pop", "shift", "unshift"];

    function Cr(rr, Lr) {
      const tr = Kr.map((tr => function(rr, Lr, tr) {
        const pr = rr[Lr];
        if ("function" !== typeof pr) return null;
        const sr = function() {
          const pr = rr.length,
            Kr = sr.previous.apply(rr, arguments);
          return tr(Lr, pr), Kr
        };
        return pr.next = sr, sr.previous = pr, rr[Lr] = sr, () => {
          const tr = sr.previous;
          if (!tr) return;
          const pr = sr.next;
          pr ? (tr.next = pr, pr.previous = tr) : (tr.next = void 0, rr[Lr] = tr), sr.next = void 0, sr.previous = void 0
        }
      }(rr, tr, Lr)));
      return () => {
        for (const rr of tr) rr?.()
      }
    }
  },
  39332: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Kr,
      h: () => sr
    });
    const pr = {};

    function sr(rr, Lr) {
      pr[rr] = Lr
    }

    function Kr(rr) {
      return pr[rr]
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);