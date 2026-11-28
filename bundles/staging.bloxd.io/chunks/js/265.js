export const id = 265;
export const ids = [265];
export const modules = {
  38702: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => hJ,
      f: () => SJ,
      g: () => tJ,
      k: () => RJ
    });
    var eJ = cJ(38590),
      sJ = cJ(38584),
      nJ = cJ(38615),
      WJ = cJ(38627);

    function PJ(JJ) {
      return Math.pow(JJ, sJ.f)
    }

    function xJ(JJ) {
      return JJ <= .04045 ? .0773993808 * JJ : Math.pow(.947867299 * (JJ + .055), 2.4)
    }

    function FJ(JJ) {
      return Math.pow(JJ, sJ.d)
    }

    function iJ(JJ) {
      return JJ <= .0031308 ? 12.92 * JJ : 1.055 * Math.pow(JJ, .41666) - .055
    }
    class hJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = JJ, this.g = ZJ, this.b = cJ
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let JJ = 255 * this.r | 0;
        return JJ = 397 * JJ ^ 255 * this.g, JJ = 397 * JJ ^ 255 * this.b, JJ
      }
      toArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return JJ[ZJ] = this.r, JJ[ZJ + 1] = this.g, JJ[ZJ + 2] = this.b, this
      }
      jh(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return hJ.FromArrayToRef(JJ, ZJ, this), this
      }
      toColor4() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new SJ(this.r, this.g, this.b, JJ)
      }
      gsJ() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(JJ) {
        return new hJ(this.r * JJ.r, this.g * JJ.g, this.b * JJ.b)
      }
      multiplyToRef(JJ, ZJ) {
        return ZJ.r = this.r * JJ.r, ZJ.g = this.g * JJ.g, ZJ.b = this.b * JJ.b, ZJ
      }
      multiplyInPlace(JJ) {
        return this.r *= JJ.r, this.g *= JJ.g, this.b *= JJ.b, this
      }
      multiplyByFloats(JJ, ZJ, cJ) {
        return new hJ(this.r * JJ, this.g * ZJ, this.b * cJ)
      }
      divide(JJ) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(JJ, ZJ) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(JJ) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(JJ) {
        return this.minimizeInPlaceFromFloats(JJ.r, JJ.g, JJ.b)
      }
      maximizeInPlace(JJ) {
        return this.maximizeInPlaceFromFloats(JJ.r, JJ.g, JJ.b)
      }
      minimizeInPlaceFromFloats(JJ, ZJ, cJ) {
        return this.r = Math.min(JJ, this.r), this.g = Math.min(ZJ, this.g), this.b = Math.min(cJ, this.b), this
      }
      maximizeInPlaceFromFloats(JJ, ZJ, cJ) {
        return this.r = Math.max(JJ, this.r), this.g = Math.max(ZJ, this.g), this.b = Math.max(cJ, this.b), this
      }
      floorToRef(JJ) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(JJ) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(JJ) {
        return JJ && this.r === JJ.r && this.g === JJ.g && this.b === JJ.b
      }
      equalsFloats(JJ, ZJ, cJ) {
        return this.APJ(JJ, ZJ, cJ)
      }
      APJ(JJ, ZJ, cJ) {
        return this.r === JJ && this.g === ZJ && this.b === cJ
      }
      equalsWithEpsilon(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sJ.b;
        return (0, nJ.WithinEpsilon)(this.r, JJ.r, ZJ) && (0, nJ.WithinEpsilon)(this.g, JJ.g, ZJ) && (0, nJ.WithinEpsilon)(this.b, JJ.b, ZJ)
      }
      bg() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(JJ) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(JJ) {
        return new hJ(this.r * JJ, this.g * JJ, this.b * JJ)
      }
      scaleInPlace(JJ) {
        return this.r *= JJ, this.g *= JJ, this.b *= JJ, this
      }
      scaleToRef(JJ, ZJ) {
        return ZJ.r = this.r * JJ, ZJ.g = this.g * JJ, ZJ.b = this.b * JJ, ZJ
      }
      scaleAndAddToRef(JJ, ZJ) {
        return ZJ.r += this.r * JJ, ZJ.g += this.g * JJ, ZJ.b += this.b * JJ, ZJ
      }
      clampToRef() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        return cJ.r = (0, nJ.Clamp)(this.r, JJ, ZJ), cJ.g = (0, nJ.Clamp)(this.g, JJ, ZJ), cJ.b = (0, nJ.Clamp)(this.b, JJ, ZJ), cJ
      }
      add(JJ) {
        return new hJ(this.r + JJ.r, this.g + JJ.g, this.b + JJ.b)
      }
      addInPlace(JJ) {
        return this.r += JJ.r, this.g += JJ.g, this.b += JJ.b, this
      }
      addInPlaceFromFloats(JJ, ZJ, cJ) {
        return this.r += JJ, this.g += ZJ, this.b += cJ, this
      }
      addToRef(JJ, ZJ) {
        return ZJ.r = this.r + JJ.r, ZJ.g = this.g + JJ.g, ZJ.b = this.b + JJ.b, ZJ
      }
      subtract(JJ) {
        return new hJ(this.r - JJ.r, this.g - JJ.g, this.b - JJ.b)
      }
      subtractToRef(JJ, ZJ) {
        return ZJ.r = this.r - JJ.r, ZJ.g = this.g - JJ.g, ZJ.b = this.b - JJ.b, ZJ
      }
      VsJ(JJ) {
        return this.r -= JJ.r, this.g -= JJ.g, this.b -= JJ.b, this
      }
      subtractFromFloats(JJ, ZJ, cJ) {
        return new hJ(this.r - JJ, this.g - ZJ, this.b - cJ)
      }
      subtractFromFloatsToRef(JJ, ZJ, cJ, eJ) {
        return eJ.r = this.r - JJ, eJ.g = this.g - ZJ, eJ.b = this.b - cJ, eJ
      }
      clone() {
        return new hJ(this.r, this.g, this.b)
      }
      yV(JJ) {
        return this.r = JJ.r, this.g = JJ.g, this.b = JJ.b, this
      }
      VJJ(JJ, ZJ, cJ) {
        return this.r = JJ, this.g = ZJ, this.b = cJ, this
      }
      set(JJ, ZJ, cJ) {
        return this.VJJ(JJ, ZJ, cJ)
      }
      eJJ(JJ) {
        return this.r = this.g = this.b = JJ, this
      }
      toHexString() {
        const JJ = Math.round(255 * this.r),
          ZJ = Math.round(255 * this.g),
          cJ = Math.round(255 * this.b);
        return "#" + (0, nJ.ToHex)(JJ) + (0, nJ.ToHex)(ZJ) + (0, nJ.ToHex)(cJ)
      }
      fromHexString(JJ) {
        return "#" !== JJ.substring(0, 1) || 7 !== JJ.length || (this.r = parseInt(JJ.substring(1, 3), 16) / 255, this.g = parseInt(JJ.substring(3, 5), 16) / 255, this.b = parseInt(JJ.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new hJ)
      }
      toHSVToRef(JJ) {
        const ZJ = this.r,
          cJ = this.g,
          eJ = this.b,
          sJ = Math.max(ZJ, cJ, eJ),
          nJ = Math.min(ZJ, cJ, eJ);
        let WJ = 0,
          PJ = 0;
        const xJ = sJ,
          FJ = sJ - nJ;
        return 0 !== sJ && (PJ = FJ / sJ), sJ != nJ && (sJ == ZJ ? (WJ = (cJ - eJ) / FJ, cJ < eJ && (WJ += 6)) : sJ == cJ ? WJ = (eJ - ZJ) / FJ + 2 : sJ == eJ && (WJ = (ZJ - cJ) / FJ + 4), WJ *= 60), JJ.r = WJ, JJ.g = PJ, JJ.b = xJ, JJ
      }
      toLinearSpace() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = new hJ;
        return this.toLinearSpaceToRef(ZJ, JJ), ZJ
      }
      toLinearSpaceToRef(JJ) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (JJ.r = xJ(this.r), JJ.g = xJ(this.g), JJ.b = xJ(this.b)) : (JJ.r = PJ(this.r), JJ.g = PJ(this.g), JJ.b = PJ(this.b)), this
      }
      toGammaSpace() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = new hJ;
        return this.toGammaSpaceToRef(ZJ, JJ), ZJ
      }
      toGammaSpaceToRef(JJ) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (JJ.r = iJ(this.r), JJ.g = iJ(this.g), JJ.b = iJ(this.b)) : (JJ.r = FJ(this.r), JJ.g = FJ(this.g), JJ.b = FJ(this.b)), this
      }
      static HSVtoRGBToRef(JJ, ZJ, cJ, eJ) {
        const sJ = cJ * ZJ,
          nJ = JJ / 60,
          WJ = sJ * (1 - Math.abs(nJ % 2 - 1));
        let PJ = 0,
          xJ = 0,
          FJ = 0;
        nJ >= 0 && nJ <= 1 ? (PJ = sJ, xJ = WJ) : nJ >= 1 && nJ <= 2 ? (PJ = WJ, xJ = sJ) : nJ >= 2 && nJ <= 3 ? (xJ = sJ, FJ = WJ) : nJ >= 3 && nJ <= 4 ? (xJ = WJ, FJ = sJ) : nJ >= 4 && nJ <= 5 ? (PJ = WJ, FJ = sJ) : nJ >= 5 && nJ <= 6 && (PJ = sJ, FJ = WJ);
        const iJ = cJ - sJ;
        return eJ.r = PJ + iJ, eJ.g = xJ + iJ, eJ.b = FJ + iJ, eJ
      }
      static FromHSV(JJ, ZJ, cJ) {
        const eJ = new hJ(0, 0, 0);
        return hJ.HSVtoRGBToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static FromHexString(JJ) {
        return new hJ(0, 0, 0).fromHexString(JJ)
      }
      static FromArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new hJ(JJ[ZJ], JJ[ZJ + 1], JJ[ZJ + 2])
      }
      static FromArrayToRef(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        cJ.r = JJ[ZJ], cJ.g = JJ[ZJ + 1], cJ.b = JJ[ZJ + 2]
      }
      static FromInts(JJ, ZJ, cJ) {
        return new hJ(JJ / 255, ZJ / 255, cJ / 255)
      }
      static Lerp(JJ, ZJ, cJ) {
        const eJ = new hJ(0, 0, 0);
        return hJ.LerpToRef(JJ, ZJ, cJ, eJ), eJ
      }
      static LerpToRef(JJ, ZJ, cJ, eJ) {
        eJ.r = JJ.r + (ZJ.r - JJ.r) * cJ, eJ.g = JJ.g + (ZJ.g - JJ.g) * cJ, eJ.b = JJ.b + (ZJ.b - JJ.b) * cJ
      }
      static Hermite(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = sJ * sJ,
          WJ = sJ * nJ,
          PJ = 2 * WJ - 3 * nJ + 1,
          xJ = -2 * WJ + 3 * nJ,
          FJ = WJ - 2 * nJ + sJ,
          iJ = WJ - nJ,
          SJ = JJ.r * PJ + cJ.r * xJ + ZJ.r * FJ + eJ.r * iJ,
          RJ = JJ.g * PJ + cJ.g * xJ + ZJ.g * FJ + eJ.g * iJ,
          CJ = JJ.b * PJ + cJ.b * xJ + ZJ.b * FJ + eJ.b * iJ;
        return new hJ(SJ, RJ, CJ)
      }
      static Hermite1stDerivative(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = hJ.Black();
        return this.Hermite1stDerivativeToRef(JJ, ZJ, cJ, eJ, sJ, nJ), nJ
      }
      static Hermite1stDerivativeToRef(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = sJ * sJ;
        nJ.r = 6 * (WJ - sJ) * JJ.r + (3 * WJ - 4 * sJ + 1) * ZJ.r + 6 * (-WJ + sJ) * cJ.r + (3 * WJ - 2 * sJ) * eJ.r, nJ.g = 6 * (WJ - sJ) * JJ.g + (3 * WJ - 4 * sJ + 1) * ZJ.g + 6 * (-WJ + sJ) * cJ.g + (3 * WJ - 2 * sJ) * eJ.g, nJ.b = 6 * (WJ - sJ) * JJ.b + (3 * WJ - 4 * sJ + 1) * ZJ.b + 6 * (-WJ + sJ) * cJ.b + (3 * WJ - 2 * sJ) * eJ.b
      }
      static Red() {
        return new hJ(1, 0, 0)
      }
      static Green() {
        return new hJ(0, 1, 0)
      }
      static Blue() {
        return new hJ(0, 0, 1)
      }
      static Black() {
        return new hJ(0, 0, 0)
      }
      static get BlackReadOnly() {
        return hJ._BlackReadOnly
      }
      static White() {
        return new hJ(1, 1, 1)
      }
      static Purple() {
        return new hJ(.5, 0, .5)
      }
      static Magenta() {
        return new hJ(1, 0, 1)
      }
      static Yellow() {
        return new hJ(1, 1, 0)
      }
      static Gray() {
        return new hJ(.5, .5, .5)
      }
      static Teal() {
        return new hJ(0, 1, 1)
      }
      static Random() {
        return new hJ(Math.random(), Math.random(), Math.random())
      }
    }
    hJ._V8PerformanceHack = new hJ(.5, .5, .5), hJ._BlackReadOnly = hJ.Black();
    class SJ {
      constructor() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = JJ, this.g = ZJ, this.b = cJ, this.a = eJ
      }
      gsJ() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return JJ[ZJ] = this.r, JJ[ZJ + 1] = this.g, JJ[ZJ + 2] = this.b, JJ[ZJ + 3] = this.a, this
      }
      jh(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = JJ[ZJ], this.g = JJ[ZJ + 1], this.b = JJ[ZJ + 2], this.a = JJ[ZJ + 3], this
      }
      equals(JJ) {
        return JJ && this.r === JJ.r && this.g === JJ.g && this.b === JJ.b && this.a === JJ.a
      }
      add(JJ) {
        return new SJ(this.r + JJ.r, this.g + JJ.g, this.b + JJ.b, this.a + JJ.a)
      }
      addToRef(JJ, ZJ) {
        return ZJ.r = this.r + JJ.r, ZJ.g = this.g + JJ.g, ZJ.b = this.b + JJ.b, ZJ.a = this.a + JJ.a, ZJ
      }
      addInPlace(JJ) {
        return this.r += JJ.r, this.g += JJ.g, this.b += JJ.b, this.a += JJ.a, this
      }
      addInPlaceFromFloats(JJ, ZJ, cJ, eJ) {
        return this.r += JJ, this.g += ZJ, this.b += cJ, this.a += eJ, this
      }
      subtract(JJ) {
        return new SJ(this.r - JJ.r, this.g - JJ.g, this.b - JJ.b, this.a - JJ.a)
      }
      subtractToRef(JJ, ZJ) {
        return ZJ.r = this.r - JJ.r, ZJ.g = this.g - JJ.g, ZJ.b = this.b - JJ.b, ZJ.a = this.a - JJ.a, ZJ
      }
      VsJ(JJ) {
        return this.r -= JJ.r, this.g -= JJ.g, this.b -= JJ.b, this.a -= JJ.a, this
      }
      subtractFromFloats(JJ, ZJ, cJ, eJ) {
        return new SJ(this.r - JJ, this.g - ZJ, this.b - cJ, this.a - eJ)
      }
      subtractFromFloatsToRef(JJ, ZJ, cJ, eJ, sJ) {
        return sJ.r = this.r - JJ, sJ.g = this.g - ZJ, sJ.b = this.b - cJ, sJ.a = this.a - eJ, sJ
      }
      scale(JJ) {
        return new SJ(this.r * JJ, this.g * JJ, this.b * JJ, this.a * JJ)
      }
      scaleInPlace(JJ) {
        return this.r *= JJ, this.g *= JJ, this.b *= JJ, this.a *= JJ, this
      }
      scaleToRef(JJ, ZJ) {
        return ZJ.r = this.r * JJ, ZJ.g = this.g * JJ, ZJ.b = this.b * JJ, ZJ.a = this.a * JJ, ZJ
      }
      scaleAndAddToRef(JJ, ZJ) {
        return ZJ.r += this.r * JJ, ZJ.g += this.g * JJ, ZJ.b += this.b * JJ, ZJ.a += this.a * JJ, ZJ
      }
      clampToRef() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        return cJ.r = (0, nJ.Clamp)(this.r, JJ, ZJ), cJ.g = (0, nJ.Clamp)(this.g, JJ, ZJ), cJ.b = (0, nJ.Clamp)(this.b, JJ, ZJ), cJ.a = (0, nJ.Clamp)(this.a, JJ, ZJ), cJ
      }
      multiply(JJ) {
        return new SJ(this.r * JJ.r, this.g * JJ.g, this.b * JJ.b, this.a * JJ.a)
      }
      multiplyToRef(JJ, ZJ) {
        return ZJ.r = this.r * JJ.r, ZJ.g = this.g * JJ.g, ZJ.b = this.b * JJ.b, ZJ.a = this.a * JJ.a, ZJ
      }
      multiplyInPlace(JJ) {
        return this.r *= JJ.r, this.g *= JJ.g, this.b *= JJ.b, this.a *= JJ.a, this
      }
      multiplyByFloats(JJ, ZJ, cJ, eJ) {
        return new SJ(this.r * JJ, this.g * ZJ, this.b * cJ, this.a * eJ)
      }
      divide(JJ) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(JJ, ZJ) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(JJ) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(JJ) {
        return this.r = Math.min(this.r, JJ.r), this.g = Math.min(this.g, JJ.g), this.b = Math.min(this.b, JJ.b), this.a = Math.min(this.a, JJ.a), this
      }
      maximizeInPlace(JJ) {
        return this.r = Math.max(this.r, JJ.r), this.g = Math.max(this.g, JJ.g), this.b = Math.max(this.b, JJ.b), this.a = Math.max(this.a, JJ.a), this
      }
      minimizeInPlaceFromFloats(JJ, ZJ, cJ, eJ) {
        return this.r = Math.min(JJ, this.r), this.g = Math.min(ZJ, this.g), this.b = Math.min(cJ, this.b), this.a = Math.min(eJ, this.a), this
      }
      maximizeInPlaceFromFloats(JJ, ZJ, cJ, eJ) {
        return this.r = Math.max(JJ, this.r), this.g = Math.max(ZJ, this.g), this.b = Math.max(cJ, this.b), this.a = Math.max(eJ, this.a), this
      }
      floorToRef(JJ) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(JJ) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      bg() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(JJ) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sJ.b;
        return (0, nJ.WithinEpsilon)(this.r, JJ.r, ZJ) && (0, nJ.WithinEpsilon)(this.g, JJ.g, ZJ) && (0, nJ.WithinEpsilon)(this.b, JJ.b, ZJ) && (0, nJ.WithinEpsilon)(this.a, JJ.a, ZJ)
      }
      APJ(JJ, ZJ, cJ, eJ) {
        return this.r === JJ && this.g === ZJ && this.b === cJ && this.a === eJ
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let JJ = 255 * this.r | 0;
        return JJ = 397 * JJ ^ 255 * this.g, JJ = 397 * JJ ^ 255 * this.b, JJ = 397 * JJ ^ 255 * this.a, JJ
      }
      clone() {
        return (new SJ).yV(this)
      }
      yV(JJ) {
        return this.r = JJ.r, this.g = JJ.g, this.b = JJ.b, this.a = JJ.a, this
      }
      VJJ(JJ, ZJ, cJ, eJ) {
        return this.r = JJ, this.g = ZJ, this.b = cJ, this.a = eJ, this
      }
      set(JJ, ZJ, cJ, eJ) {
        return this.VJJ(JJ, ZJ, cJ, eJ)
      }
      eJJ(JJ) {
        return this.r = this.g = this.b = this.a = JJ, this
      }
      toHexString() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = Math.round(255 * this.r),
          cJ = Math.round(255 * this.g),
          eJ = Math.round(255 * this.b);
        if (JJ) return "#" + (0, nJ.ToHex)(ZJ) + (0, nJ.ToHex)(cJ) + (0, nJ.ToHex)(eJ);
        const sJ = Math.round(255 * this.a);
        return "#" + (0, nJ.ToHex)(ZJ) + (0, nJ.ToHex)(cJ) + (0, nJ.ToHex)(eJ) + (0, nJ.ToHex)(sJ)
      }
      fromHexString(JJ) {
        return "#" !== JJ.substring(0, 1) || 9 !== JJ.length && 7 !== JJ.length || (this.r = parseInt(JJ.substring(1, 3), 16) / 255, this.g = parseInt(JJ.substring(3, 5), 16) / 255, this.b = parseInt(JJ.substring(5, 7), 16) / 255, 9 === JJ.length && (this.a = parseInt(JJ.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = new SJ;
        return this.toLinearSpaceToRef(ZJ, JJ), ZJ
      }
      toLinearSpaceToRef(JJ) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (JJ.r = xJ(this.r), JJ.g = xJ(this.g), JJ.b = xJ(this.b)) : (JJ.r = PJ(this.r), JJ.g = PJ(this.g), JJ.b = PJ(this.b)), JJ.a = this.a, this
      }
      toGammaSpace() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ZJ = new SJ;
        return this.toGammaSpaceToRef(ZJ, JJ), ZJ
      }
      toGammaSpaceToRef(JJ) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (JJ.r = iJ(this.r), JJ.g = iJ(this.g), JJ.b = iJ(this.b)) : (JJ.r = FJ(this.r), JJ.g = FJ(this.g), JJ.b = FJ(this.b)), JJ.a = this.a, this
      }
      static FromHexString(JJ) {
        return "#" !== JJ.substring(0, 1) || 9 !== JJ.length && 7 !== JJ.length ? new SJ(0, 0, 0, 0) : new SJ(0, 0, 0, 1).fromHexString(JJ)
      }
      static Lerp(JJ, ZJ, cJ) {
        return SJ.LerpToRef(JJ, ZJ, cJ, new SJ)
      }
      static LerpToRef(JJ, ZJ, cJ, eJ) {
        return eJ.r = JJ.r + (ZJ.r - JJ.r) * cJ, eJ.g = JJ.g + (ZJ.g - JJ.g) * cJ, eJ.b = JJ.b + (ZJ.b - JJ.b) * cJ, eJ.a = JJ.a + (ZJ.a - JJ.a) * cJ, eJ
      }
      static Hermite(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = sJ * sJ,
          WJ = sJ * nJ,
          PJ = 2 * WJ - 3 * nJ + 1,
          xJ = -2 * WJ + 3 * nJ,
          FJ = WJ - 2 * nJ + sJ,
          iJ = WJ - nJ,
          hJ = JJ.r * PJ + cJ.r * xJ + ZJ.r * FJ + eJ.r * iJ,
          RJ = JJ.g * PJ + cJ.g * xJ + ZJ.g * FJ + eJ.g * iJ,
          CJ = JJ.b * PJ + cJ.b * xJ + ZJ.b * FJ + eJ.b * iJ,
          tJ = JJ.a * PJ + cJ.a * xJ + ZJ.a * FJ + eJ.a * iJ;
        return new SJ(hJ, RJ, CJ, tJ)
      }
      static Hermite1stDerivative(JJ, ZJ, cJ, eJ, sJ) {
        const nJ = new SJ;
        return this.Hermite1stDerivativeToRef(JJ, ZJ, cJ, eJ, sJ, nJ), nJ
      }
      static Hermite1stDerivativeToRef(JJ, ZJ, cJ, eJ, sJ, nJ) {
        const WJ = sJ * sJ;
        nJ.r = 6 * (WJ - sJ) * JJ.r + (3 * WJ - 4 * sJ + 1) * ZJ.r + 6 * (-WJ + sJ) * cJ.r + (3 * WJ - 2 * sJ) * eJ.r, nJ.g = 6 * (WJ - sJ) * JJ.g + (3 * WJ - 4 * sJ + 1) * ZJ.g + 6 * (-WJ + sJ) * cJ.g + (3 * WJ - 2 * sJ) * eJ.g, nJ.b = 6 * (WJ - sJ) * JJ.b + (3 * WJ - 4 * sJ + 1) * ZJ.b + 6 * (-WJ + sJ) * cJ.b + (3 * WJ - 2 * sJ) * eJ.b, nJ.a = 6 * (WJ - sJ) * JJ.a + (3 * WJ - 4 * sJ + 1) * ZJ.a + 6 * (-WJ + sJ) * cJ.a + (3 * WJ - 2 * sJ) * eJ.a
      }
      static FromColor3(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new SJ(JJ.r, JJ.g, JJ.b, ZJ)
      }
      static FromArray(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new SJ(JJ[ZJ], JJ[ZJ + 1], JJ[ZJ + 2], JJ[ZJ + 3])
      }
      static FromArrayToRef(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          cJ = arguments.length > 2 ? arguments[2] : void 0;
        cJ.r = JJ[ZJ], cJ.g = JJ[ZJ + 1], cJ.b = JJ[ZJ + 2], cJ.a = JJ[ZJ + 3]
      }
      static FromInts(JJ, ZJ, cJ, eJ) {
        return new SJ(JJ / 255, ZJ / 255, cJ / 255, eJ / 255)
      }
      static CheckColors4(JJ, ZJ) {
        if (JJ.length === 3 * ZJ) {
          const ZJ = [];
          for (let cJ = 0; cJ < JJ.length; cJ += 3) {
            const eJ = cJ / 3 * 4;
            ZJ[eJ] = JJ[cJ], ZJ[eJ + 1] = JJ[cJ + 1], ZJ[eJ + 2] = JJ[cJ + 2], ZJ[eJ + 3] = 1
          }
          return ZJ
        }
        return JJ
      }
    }
    SJ._V8PerformanceHack = new SJ(.5, .5, .5, .5);
    class RJ {}
    RJ.Color3 = (0, eJ.d)(3, hJ.Black), RJ.Color4 = (0, eJ.d)(3, (() => new SJ(0, 0, 0, 0)));
    let CJ = !1;

    function tJ() {
      CJ || (CJ = !0, Object.defineProperties(hJ.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(SJ.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, WJ.f)("BABYLON.Color3", hJ), (0, WJ.f)("BABYLON.Color4", SJ))
    }
  },
  38584: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      d: () => eJ,
      f: () => sJ
    });
    const eJ = 1 / 2.2,
      sJ = 2.2;
    Math.sqrt(5);
    let nJ = .001
  },
  38615: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return parseInt(JJ.toString().replace(/\W/g, ""))
    }

    function sJ(JJ, ZJ) {
      let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(JJ - ZJ) <= cJ
    }

    function nJ(JJ, ZJ, cJ) {
      let eJ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return JJ < ZJ - eJ || JJ > cJ + eJ
    }

    function WJ(JJ, ZJ) {
      return JJ === ZJ ? JJ : Math.random() * (ZJ - JJ) + JJ
    }

    function PJ(JJ, ZJ, cJ) {
      return JJ + (ZJ - JJ) * cJ
    }

    function xJ(JJ, ZJ, cJ) {
      let eJ = gJ(ZJ - JJ, 360);
      return eJ > 180 && (eJ -= 360), JJ + eJ * SJ(cJ)
    }

    function FJ(JJ, ZJ, cJ) {
      let eJ;
      return eJ = JJ != ZJ ? SJ((cJ - JJ) / (ZJ - JJ)) : 0, eJ
    }

    function iJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = sJ * sJ,
        WJ = sJ * nJ;
      return JJ * (2 * WJ - 3 * nJ + 1) + cJ * (-2 * WJ + 3 * nJ) + ZJ * (WJ - 2 * nJ + sJ) + eJ * (WJ - nJ)
    }

    function hJ(JJ, ZJ, cJ, eJ, sJ) {
      const nJ = sJ * sJ;
      return 6 * (nJ - sJ) * JJ + (3 * nJ - 4 * sJ + 1) * ZJ + 6 * (-nJ + sJ) * cJ + (3 * nJ - 2 * sJ) * eJ
    }

    function SJ(JJ) {
      let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(cJ, Math.max(ZJ, JJ))
    }

    function RJ(JJ) {
      return JJ -= 2 * Math.PI * Math.floor((JJ + Math.PI) / (2 * Math.PI))
    }

    function CJ(JJ) {
      const ZJ = JJ.toString(16);
      return JJ <= 15 ? ("0" + ZJ).toUpperCase() : ZJ.toUpperCase()
    }

    function tJ(JJ) {
      if (Math.log2) return Math.floor(Math.log2(JJ));
      if (JJ < 0) return NaN;
      if (0 === JJ) return -1 / 0;
      let ZJ = 0;
      if (JJ < 1) {
        for (; JJ < 1;) ZJ++, JJ *= 2;
        ZJ = -ZJ
      } else if (JJ > 1)
        for (; JJ > 1;) ZJ++, JJ = Math.floor(JJ / 2);
      return ZJ
    }

    function gJ(JJ, ZJ) {
      return JJ - Math.floor(JJ / ZJ) * ZJ
    }

    function pJ(JJ, ZJ, cJ) {
      return (JJ - ZJ) / (cJ - ZJ)
    }

    function qJ(JJ, ZJ, cJ) {
      return JJ * (cJ - ZJ) + ZJ
    }

    function jJ(JJ, ZJ) {
      let cJ = gJ(ZJ - JJ, 360);
      return cJ > 180 && (cJ -= 360), cJ
    }

    function IJ(JJ, ZJ) {
      const cJ = gJ(JJ, 2 * ZJ);
      return ZJ - Math.abs(cJ - ZJ)
    }

    function wJ(JJ, ZJ, cJ) {
      let eJ = SJ(cJ);
      return eJ = -2 * eJ * eJ * eJ + 3 * eJ * eJ, ZJ * eJ + JJ * (1 - eJ)
    }

    function LJ(JJ, ZJ, cJ) {
      let eJ;
      return eJ = Math.abs(ZJ - JJ) <= cJ ? ZJ : JJ + Math.sign(ZJ - JJ) * cJ, eJ
    }

    function AJ(JJ, ZJ, cJ) {
      const eJ = jJ(JJ, ZJ);
      let sJ;
      return sJ = -cJ < eJ && eJ < cJ ? ZJ : LJ(JJ, ZJ = JJ + eJ, cJ), sJ
    }

    function bJ(JJ, ZJ, cJ) {
      return (JJ - ZJ) / (cJ - ZJ)
    }

    function EJ(JJ, ZJ, cJ) {
      return (cJ - ZJ) * JJ + ZJ
    }

    function HJ(JJ, ZJ) {
      const cJ = JJ % ZJ;
      return 0 === cJ ? ZJ : HJ(ZJ, cJ)
    }
    cJ.r(ZJ), cJ.d(ZJ, {
      Clamp: () => SJ,
      DeltaAngle: () => jJ,
      Denormalize: () => qJ,
      ExtractAsInt: () => eJ,
      Hermite: () => iJ,
      Hermite1stDerivative: () => hJ,
      HighestCommonFactor: () => HJ,
      ILog2: () => tJ,
      InverseLerp: () => FJ,
      Lerp: () => PJ,
      LerpAngle: () => xJ,
      MoveTowards: () => LJ,
      MoveTowardsAngle: () => AJ,
      Normalize: () => pJ,
      NormalizeRadians: () => RJ,
      OutsideRange: () => nJ,
      PercentToRange: () => EJ,
      PingPong: () => IJ,
      RandomRange: () => WJ,
      RangeToPercent: () => bJ,
      Repeat: () => gJ,
      SmoothStep: () => wJ,
      ToHex: () => CJ,
      WithinEpsilon: () => sJ
    })
  },
  38590: (JJ, ZJ, cJ) => {
    function eJ(JJ, ZJ) {
      const cJ = [];
      for (let eJ = 0; eJ < JJ; ++eJ) cJ.push(ZJ());
      return cJ
    }

    function sJ(JJ, ZJ) {
      return eJ(JJ, ZJ)
    }
    cJ.d(ZJ, {
      d: () => eJ,
      g: () => sJ,
      i: () => WJ
    });
    const nJ = ["push", "splice", "pop", "shift", "unshift"];

    function WJ(JJ, ZJ) {
      const cJ = nJ.map((cJ => function(JJ, ZJ, cJ) {
        const eJ = JJ[ZJ];
        if ("function" !== typeof eJ) return null;
        const sJ = function() {
          const eJ = JJ.length,
            nJ = sJ.previous.apply(JJ, arguments);
          return cJ(ZJ, eJ), nJ
        };
        return eJ.next = sJ, sJ.previous = eJ, JJ[ZJ] = sJ, () => {
          const cJ = sJ.previous;
          if (!cJ) return;
          const eJ = sJ.next;
          eJ ? (cJ.next = eJ, eJ.previous = cJ) : (cJ.next = void 0, JJ[ZJ] = cJ), sJ.next = void 0, sJ.previous = void 0
        }
      }(JJ, cJ, ZJ)));
      return () => {
        for (const JJ of cJ) JJ?.()
      }
    }
  },
  38627: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      f: () => sJ
    });
    const eJ = {};

    function sJ(JJ, ZJ) {
      eJ[JJ] = ZJ
    }

    function nJ(JJ) {
      return eJ[JJ]
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);