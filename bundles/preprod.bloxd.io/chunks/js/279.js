export const id = 279;
export const ids = [279];
export const modules = {
  40089: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => cV,
      e: () => bV,
      h: () => TV,
      l: () => kV
    });
    var tV = PV(39982),
      pV = PV(39975),
      fV = PV(40003),
      IV = PV(40011);

    function SV(VV) {
      return Math.pow(VV, pV.l)
    }

    function gV(VV) {
      return VV <= .04045 ? .0773993808 * VV : Math.pow(.947867299 * (VV + .055), 2.4)
    }

    function jV(VV) {
      return Math.pow(VV, pV.h)
    }

    function ZV(VV) {
      return VV <= .0031308 ? 12.92 * VV : 1.055 * Math.pow(VV, .41666) - .055
    }
    class cV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = VV, this.g = XV, this.b = PV
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let VV = 255 * this.r | 0;
        return VV = 397 * VV ^ 255 * this.g, VV = 397 * VV ^ 255 * this.b, VV
      }
      toArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return VV[XV] = this.r, VV[XV + 1] = this.g, VV[XV + 2] = this.b, this
      }
      Xc(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return cV.FromArrayToRef(VV, XV, this), this
      }
      toColor4() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new bV(this.r, this.g, this.b, VV)
      }
      lfV() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(VV) {
        return new cV(this.r * VV.r, this.g * VV.g, this.b * VV.b)
      }
      multiplyToRef(VV, XV) {
        return XV.r = this.r * VV.r, XV.g = this.g * VV.g, XV.b = this.b * VV.b, XV
      }
      multiplyInPlace(VV) {
        return this.r *= VV.r, this.g *= VV.g, this.b *= VV.b, this
      }
      multiplyByFloats(VV, XV, PV) {
        return new cV(this.r * VV, this.g * XV, this.b * PV)
      }
      divide(VV) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(VV, XV) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(VV) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(VV) {
        return this.minimizeInPlaceFromFloats(VV.r, VV.g, VV.b)
      }
      maximizeInPlace(VV) {
        return this.maximizeInPlaceFromFloats(VV.r, VV.g, VV.b)
      }
      minimizeInPlaceFromFloats(VV, XV, PV) {
        return this.r = Math.min(VV, this.r), this.g = Math.min(XV, this.g), this.b = Math.min(PV, this.b), this
      }
      maximizeInPlaceFromFloats(VV, XV, PV) {
        return this.r = Math.max(VV, this.r), this.g = Math.max(XV, this.g), this.b = Math.max(PV, this.b), this
      }
      floorToRef(VV) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(VV) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(VV) {
        return VV && this.r === VV.r && this.g === VV.g && this.b === VV.b
      }
      equalsFloats(VV, XV, PV) {
        return this.mgV(VV, XV, PV)
      }
      mgV(VV, XV, PV) {
        return this.r === VV && this.g === XV && this.b === PV
      }
      equalsWithEpsilon(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV.e;
        return (0, fV.WithinEpsilon)(this.r, VV.r, XV) && (0, fV.WithinEpsilon)(this.g, VV.g, XV) && (0, fV.WithinEpsilon)(this.b, VV.b, XV)
      }
      GL() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(VV) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(VV) {
        return new cV(this.r * VV, this.g * VV, this.b * VV)
      }
      scaleInPlace(VV) {
        return this.r *= VV, this.g *= VV, this.b *= VV, this
      }
      scaleToRef(VV, XV) {
        return XV.r = this.r * VV, XV.g = this.g * VV, XV.b = this.b * VV, XV
      }
      scaleAndAddToRef(VV, XV) {
        return XV.r += this.r * VV, XV.g += this.g * VV, XV.b += this.b * VV, XV
      }
      clampToRef() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        return PV.r = (0, fV.Clamp)(this.r, VV, XV), PV.g = (0, fV.Clamp)(this.g, VV, XV), PV.b = (0, fV.Clamp)(this.b, VV, XV), PV
      }
      add(VV) {
        return new cV(this.r + VV.r, this.g + VV.g, this.b + VV.b)
      }
      addInPlace(VV) {
        return this.r += VV.r, this.g += VV.g, this.b += VV.b, this
      }
      addInPlaceFromFloats(VV, XV, PV) {
        return this.r += VV, this.g += XV, this.b += PV, this
      }
      addToRef(VV, XV) {
        return XV.r = this.r + VV.r, XV.g = this.g + VV.g, XV.b = this.b + VV.b, XV
      }
      subtract(VV) {
        return new cV(this.r - VV.r, this.g - VV.g, this.b - VV.b)
      }
      subtractToRef(VV, XV) {
        return XV.r = this.r - VV.r, XV.g = this.g - VV.g, XV.b = this.b - VV.b, XV
      }
      UgV(VV) {
        return this.r -= VV.r, this.g -= VV.g, this.b -= VV.b, this
      }
      subtractFromFloats(VV, XV, PV) {
        return new cV(this.r - VV, this.g - XV, this.b - PV)
      }
      subtractFromFloatsToRef(VV, XV, PV, tV) {
        return tV.r = this.r - VV, tV.g = this.g - XV, tV.b = this.b - PV, tV
      }
      clone() {
        return new cV(this.r, this.g, this.b)
      }
      oB(VV) {
        return this.r = VV.r, this.g = VV.g, this.b = VV.b, this
      }
      IPV(VV, XV, PV) {
        return this.r = VV, this.g = XV, this.b = PV, this
      }
      set(VV, XV, PV) {
        return this.IPV(VV, XV, PV)
      }
      KXV(VV) {
        return this.r = this.g = this.b = VV, this
      }
      toHexString() {
        const VV = Math.round(255 * this.r),
          XV = Math.round(255 * this.g),
          PV = Math.round(255 * this.b);
        return "#" + (0, fV.ToHex)(VV) + (0, fV.ToHex)(XV) + (0, fV.ToHex)(PV)
      }
      fromHexString(VV) {
        return "#" !== VV.substring(0, 1) || 7 !== VV.length || (this.r = parseInt(VV.substring(1, 3), 16) / 255, this.g = parseInt(VV.substring(3, 5), 16) / 255, this.b = parseInt(VV.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new cV)
      }
      toHSVToRef(VV) {
        const XV = this.r,
          PV = this.g,
          tV = this.b,
          pV = Math.max(XV, PV, tV),
          fV = Math.min(XV, PV, tV);
        let IV = 0,
          SV = 0;
        const gV = pV,
          jV = pV - fV;
        return 0 !== pV && (SV = jV / pV), pV != fV && (pV == XV ? (IV = (PV - tV) / jV, PV < tV && (IV += 6)) : pV == PV ? IV = (tV - XV) / jV + 2 : pV == tV && (IV = (XV - PV) / jV + 4), IV *= 60), VV.r = IV, VV.g = SV, VV.b = gV, VV
      }
      toLinearSpace() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = new cV;
        return this.toLinearSpaceToRef(XV, VV), XV
      }
      toLinearSpaceToRef(VV) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (VV.r = gV(this.r), VV.g = gV(this.g), VV.b = gV(this.b)) : (VV.r = SV(this.r), VV.g = SV(this.g), VV.b = SV(this.b)), this
      }
      toGammaSpace() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = new cV;
        return this.toGammaSpaceToRef(XV, VV), XV
      }
      toGammaSpaceToRef(VV) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (VV.r = ZV(this.r), VV.g = ZV(this.g), VV.b = ZV(this.b)) : (VV.r = jV(this.r), VV.g = jV(this.g), VV.b = jV(this.b)), this
      }
      static HSVtoRGBToRef(VV, XV, PV, tV) {
        const pV = PV * XV,
          fV = VV / 60,
          IV = pV * (1 - Math.abs(fV % 2 - 1));
        let SV = 0,
          gV = 0,
          jV = 0;
        fV >= 0 && fV <= 1 ? (SV = pV, gV = IV) : fV >= 1 && fV <= 2 ? (SV = IV, gV = pV) : fV >= 2 && fV <= 3 ? (gV = pV, jV = IV) : fV >= 3 && fV <= 4 ? (gV = IV, jV = pV) : fV >= 4 && fV <= 5 ? (SV = IV, jV = pV) : fV >= 5 && fV <= 6 && (SV = pV, jV = IV);
        const ZV = PV - pV;
        return tV.r = SV + ZV, tV.g = gV + ZV, tV.b = jV + ZV, tV
      }
      static FromHSV(VV, XV, PV) {
        const tV = new cV(0, 0, 0);
        return cV.HSVtoRGBToRef(VV, XV, PV, tV), tV
      }
      static FromHexString(VV) {
        return new cV(0, 0, 0).fromHexString(VV)
      }
      static FromArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new cV(VV[XV], VV[XV + 1], VV[XV + 2])
      }
      static FromArrayToRef(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        PV.r = VV[XV], PV.g = VV[XV + 1], PV.b = VV[XV + 2]
      }
      static FromInts(VV, XV, PV) {
        return new cV(VV / 255, XV / 255, PV / 255)
      }
      static Lerp(VV, XV, PV) {
        const tV = new cV(0, 0, 0);
        return cV.LerpToRef(VV, XV, PV, tV), tV
      }
      static LerpToRef(VV, XV, PV, tV) {
        tV.r = VV.r + (XV.r - VV.r) * PV, tV.g = VV.g + (XV.g - VV.g) * PV, tV.b = VV.b + (XV.b - VV.b) * PV
      }
      static Hermite(VV, XV, PV, tV, pV) {
        const fV = pV * pV,
          IV = pV * fV,
          SV = 2 * IV - 3 * fV + 1,
          gV = -2 * IV + 3 * fV,
          jV = IV - 2 * fV + pV,
          ZV = IV - fV,
          bV = VV.r * SV + PV.r * gV + XV.r * jV + tV.r * ZV,
          kV = VV.g * SV + PV.g * gV + XV.g * jV + tV.g * ZV,
          LV = VV.b * SV + PV.b * gV + XV.b * jV + tV.b * ZV;
        return new cV(bV, kV, LV)
      }
      static Hermite1stDerivative(VV, XV, PV, tV, pV) {
        const fV = cV.Black();
        return this.Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, fV), fV
      }
      static Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, fV) {
        const IV = pV * pV;
        fV.r = 6 * (IV - pV) * VV.r + (3 * IV - 4 * pV + 1) * XV.r + 6 * (-IV + pV) * PV.r + (3 * IV - 2 * pV) * tV.r, fV.g = 6 * (IV - pV) * VV.g + (3 * IV - 4 * pV + 1) * XV.g + 6 * (-IV + pV) * PV.g + (3 * IV - 2 * pV) * tV.g, fV.b = 6 * (IV - pV) * VV.b + (3 * IV - 4 * pV + 1) * XV.b + 6 * (-IV + pV) * PV.b + (3 * IV - 2 * pV) * tV.b
      }
      static Red() {
        return new cV(1, 0, 0)
      }
      static Green() {
        return new cV(0, 1, 0)
      }
      static Blue() {
        return new cV(0, 0, 1)
      }
      static Black() {
        return new cV(0, 0, 0)
      }
      static get BlackReadOnly() {
        return cV._BlackReadOnly
      }
      static White() {
        return new cV(1, 1, 1)
      }
      static Purple() {
        return new cV(.5, 0, .5)
      }
      static Magenta() {
        return new cV(1, 0, 1)
      }
      static Yellow() {
        return new cV(1, 1, 0)
      }
      static Gray() {
        return new cV(.5, .5, .5)
      }
      static Teal() {
        return new cV(0, 1, 1)
      }
      static Random() {
        return new cV(Math.random(), Math.random(), Math.random())
      }
    }
    cV._V8PerformanceHack = new cV(.5, .5, .5), cV._BlackReadOnly = cV.Black();
    class bV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = VV, this.g = XV, this.b = PV, this.a = tV
      }
      lfV() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return VV[XV] = this.r, VV[XV + 1] = this.g, VV[XV + 2] = this.b, VV[XV + 3] = this.a, this
      }
      Xc(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = VV[XV], this.g = VV[XV + 1], this.b = VV[XV + 2], this.a = VV[XV + 3], this
      }
      equals(VV) {
        return VV && this.r === VV.r && this.g === VV.g && this.b === VV.b && this.a === VV.a
      }
      add(VV) {
        return new bV(this.r + VV.r, this.g + VV.g, this.b + VV.b, this.a + VV.a)
      }
      addToRef(VV, XV) {
        return XV.r = this.r + VV.r, XV.g = this.g + VV.g, XV.b = this.b + VV.b, XV.a = this.a + VV.a, XV
      }
      addInPlace(VV) {
        return this.r += VV.r, this.g += VV.g, this.b += VV.b, this.a += VV.a, this
      }
      addInPlaceFromFloats(VV, XV, PV, tV) {
        return this.r += VV, this.g += XV, this.b += PV, this.a += tV, this
      }
      subtract(VV) {
        return new bV(this.r - VV.r, this.g - VV.g, this.b - VV.b, this.a - VV.a)
      }
      subtractToRef(VV, XV) {
        return XV.r = this.r - VV.r, XV.g = this.g - VV.g, XV.b = this.b - VV.b, XV.a = this.a - VV.a, XV
      }
      UgV(VV) {
        return this.r -= VV.r, this.g -= VV.g, this.b -= VV.b, this.a -= VV.a, this
      }
      subtractFromFloats(VV, XV, PV, tV) {
        return new bV(this.r - VV, this.g - XV, this.b - PV, this.a - tV)
      }
      subtractFromFloatsToRef(VV, XV, PV, tV, pV) {
        return pV.r = this.r - VV, pV.g = this.g - XV, pV.b = this.b - PV, pV.a = this.a - tV, pV
      }
      scale(VV) {
        return new bV(this.r * VV, this.g * VV, this.b * VV, this.a * VV)
      }
      scaleInPlace(VV) {
        return this.r *= VV, this.g *= VV, this.b *= VV, this.a *= VV, this
      }
      scaleToRef(VV, XV) {
        return XV.r = this.r * VV, XV.g = this.g * VV, XV.b = this.b * VV, XV.a = this.a * VV, XV
      }
      scaleAndAddToRef(VV, XV) {
        return XV.r += this.r * VV, XV.g += this.g * VV, XV.b += this.b * VV, XV.a += this.a * VV, XV
      }
      clampToRef() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        return PV.r = (0, fV.Clamp)(this.r, VV, XV), PV.g = (0, fV.Clamp)(this.g, VV, XV), PV.b = (0, fV.Clamp)(this.b, VV, XV), PV.a = (0, fV.Clamp)(this.a, VV, XV), PV
      }
      multiply(VV) {
        return new bV(this.r * VV.r, this.g * VV.g, this.b * VV.b, this.a * VV.a)
      }
      multiplyToRef(VV, XV) {
        return XV.r = this.r * VV.r, XV.g = this.g * VV.g, XV.b = this.b * VV.b, XV.a = this.a * VV.a, XV
      }
      multiplyInPlace(VV) {
        return this.r *= VV.r, this.g *= VV.g, this.b *= VV.b, this.a *= VV.a, this
      }
      multiplyByFloats(VV, XV, PV, tV) {
        return new bV(this.r * VV, this.g * XV, this.b * PV, this.a * tV)
      }
      divide(VV) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(VV, XV) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(VV) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(VV) {
        return this.r = Math.min(this.r, VV.r), this.g = Math.min(this.g, VV.g), this.b = Math.min(this.b, VV.b), this.a = Math.min(this.a, VV.a), this
      }
      maximizeInPlace(VV) {
        return this.r = Math.max(this.r, VV.r), this.g = Math.max(this.g, VV.g), this.b = Math.max(this.b, VV.b), this.a = Math.max(this.a, VV.a), this
      }
      minimizeInPlaceFromFloats(VV, XV, PV, tV) {
        return this.r = Math.min(VV, this.r), this.g = Math.min(XV, this.g), this.b = Math.min(PV, this.b), this.a = Math.min(tV, this.a), this
      }
      maximizeInPlaceFromFloats(VV, XV, PV, tV) {
        return this.r = Math.max(VV, this.r), this.g = Math.max(XV, this.g), this.b = Math.max(PV, this.b), this.a = Math.max(tV, this.a), this
      }
      floorToRef(VV) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(VV) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      GL() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(VV) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pV.e;
        return (0, fV.WithinEpsilon)(this.r, VV.r, XV) && (0, fV.WithinEpsilon)(this.g, VV.g, XV) && (0, fV.WithinEpsilon)(this.b, VV.b, XV) && (0, fV.WithinEpsilon)(this.a, VV.a, XV)
      }
      mgV(VV, XV, PV, tV) {
        return this.r === VV && this.g === XV && this.b === PV && this.a === tV
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let VV = 255 * this.r | 0;
        return VV = 397 * VV ^ 255 * this.g, VV = 397 * VV ^ 255 * this.b, VV = 397 * VV ^ 255 * this.a, VV
      }
      clone() {
        return (new bV).oB(this)
      }
      oB(VV) {
        return this.r = VV.r, this.g = VV.g, this.b = VV.b, this.a = VV.a, this
      }
      IPV(VV, XV, PV, tV) {
        return this.r = VV, this.g = XV, this.b = PV, this.a = tV, this
      }
      set(VV, XV, PV, tV) {
        return this.IPV(VV, XV, PV, tV)
      }
      KXV(VV) {
        return this.r = this.g = this.b = this.a = VV, this
      }
      toHexString() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = Math.round(255 * this.r),
          PV = Math.round(255 * this.g),
          tV = Math.round(255 * this.b);
        if (VV) return "#" + (0, fV.ToHex)(XV) + (0, fV.ToHex)(PV) + (0, fV.ToHex)(tV);
        const pV = Math.round(255 * this.a);
        return "#" + (0, fV.ToHex)(XV) + (0, fV.ToHex)(PV) + (0, fV.ToHex)(tV) + (0, fV.ToHex)(pV)
      }
      fromHexString(VV) {
        return "#" !== VV.substring(0, 1) || 9 !== VV.length && 7 !== VV.length || (this.r = parseInt(VV.substring(1, 3), 16) / 255, this.g = parseInt(VV.substring(3, 5), 16) / 255, this.b = parseInt(VV.substring(5, 7), 16) / 255, 9 === VV.length && (this.a = parseInt(VV.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = new bV;
        return this.toLinearSpaceToRef(XV, VV), XV
      }
      toLinearSpaceToRef(VV) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (VV.r = gV(this.r), VV.g = gV(this.g), VV.b = gV(this.b)) : (VV.r = SV(this.r), VV.g = SV(this.g), VV.b = SV(this.b)), VV.a = this.a, this
      }
      toGammaSpace() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const XV = new bV;
        return this.toGammaSpaceToRef(XV, VV), XV
      }
      toGammaSpaceToRef(VV) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (VV.r = ZV(this.r), VV.g = ZV(this.g), VV.b = ZV(this.b)) : (VV.r = jV(this.r), VV.g = jV(this.g), VV.b = jV(this.b)), VV.a = this.a, this
      }
      static FromHexString(VV) {
        return "#" !== VV.substring(0, 1) || 9 !== VV.length && 7 !== VV.length ? new bV(0, 0, 0, 0) : new bV(0, 0, 0, 1).fromHexString(VV)
      }
      static Lerp(VV, XV, PV) {
        return bV.LerpToRef(VV, XV, PV, new bV)
      }
      static LerpToRef(VV, XV, PV, tV) {
        return tV.r = VV.r + (XV.r - VV.r) * PV, tV.g = VV.g + (XV.g - VV.g) * PV, tV.b = VV.b + (XV.b - VV.b) * PV, tV.a = VV.a + (XV.a - VV.a) * PV, tV
      }
      static Hermite(VV, XV, PV, tV, pV) {
        const fV = pV * pV,
          IV = pV * fV,
          SV = 2 * IV - 3 * fV + 1,
          gV = -2 * IV + 3 * fV,
          jV = IV - 2 * fV + pV,
          ZV = IV - fV,
          cV = VV.r * SV + PV.r * gV + XV.r * jV + tV.r * ZV,
          kV = VV.g * SV + PV.g * gV + XV.g * jV + tV.g * ZV,
          LV = VV.b * SV + PV.b * gV + XV.b * jV + tV.b * ZV,
          TV = VV.a * SV + PV.a * gV + XV.a * jV + tV.a * ZV;
        return new bV(cV, kV, LV, TV)
      }
      static Hermite1stDerivative(VV, XV, PV, tV, pV) {
        const fV = new bV;
        return this.Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, fV), fV
      }
      static Hermite1stDerivativeToRef(VV, XV, PV, tV, pV, fV) {
        const IV = pV * pV;
        fV.r = 6 * (IV - pV) * VV.r + (3 * IV - 4 * pV + 1) * XV.r + 6 * (-IV + pV) * PV.r + (3 * IV - 2 * pV) * tV.r, fV.g = 6 * (IV - pV) * VV.g + (3 * IV - 4 * pV + 1) * XV.g + 6 * (-IV + pV) * PV.g + (3 * IV - 2 * pV) * tV.g, fV.b = 6 * (IV - pV) * VV.b + (3 * IV - 4 * pV + 1) * XV.b + 6 * (-IV + pV) * PV.b + (3 * IV - 2 * pV) * tV.b, fV.a = 6 * (IV - pV) * VV.a + (3 * IV - 4 * pV + 1) * XV.a + 6 * (-IV + pV) * PV.a + (3 * IV - 2 * pV) * tV.a
      }
      static FromColor3(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new bV(VV.r, VV.g, VV.b, XV)
      }
      static FromArray(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new bV(VV[XV], VV[XV + 1], VV[XV + 2], VV[XV + 3])
      }
      static FromArrayToRef(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          PV = arguments.length > 2 ? arguments[2] : void 0;
        PV.r = VV[XV], PV.g = VV[XV + 1], PV.b = VV[XV + 2], PV.a = VV[XV + 3]
      }
      static FromInts(VV, XV, PV, tV) {
        return new bV(VV / 255, XV / 255, PV / 255, tV / 255)
      }
      static CheckColors4(VV, XV) {
        if (VV.length === 3 * XV) {
          const XV = [];
          for (let PV = 0; PV < VV.length; PV += 3) {
            const tV = PV / 3 * 4;
            XV[tV] = VV[PV], XV[tV + 1] = VV[PV + 1], XV[tV + 2] = VV[PV + 2], XV[tV + 3] = 1
          }
          return XV
        }
        return VV
      }
    }
    bV._V8PerformanceHack = new bV(.5, .5, .5, .5);
    class kV {}
    kV.Color3 = (0, tV.b)(3, cV.Black), kV.Color4 = (0, tV.b)(3, (() => new bV(0, 0, 0, 0)));
    let LV = !1;

    function TV() {
      LV || (LV = !0, Object.defineProperties(cV.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(bV.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, IV.g)("BABYLON.Color3", cV), (0, IV.g)("BABYLON.Color4", bV))
    }
  },
  39975: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => fV,
      h: () => tV,
      l: () => pV
    });
    const tV = 1 / 2.2,
      pV = 2.2;
    Math.sqrt(5);
    let fV = .001
  },
  40003: (VV, XV, PV) => {
    function tV(VV) {
      return parseInt(VV.toString().replace(/\W/g, ""))
    }

    function pV(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(VV - XV) <= PV
    }

    function fV(VV, XV, PV) {
      let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return VV < XV - tV || VV > PV + tV
    }

    function IV(VV, XV) {
      return VV === XV ? VV : Math.random() * (XV - VV) + VV
    }

    function SV(VV, XV, PV) {
      return VV + (XV - VV) * PV
    }

    function gV(VV, XV, PV) {
      let tV = wV(XV - VV, 360);
      return tV > 180 && (tV -= 360), VV + tV * bV(PV)
    }

    function jV(VV, XV, PV) {
      let tV;
      return tV = VV != XV ? bV((PV - VV) / (XV - VV)) : 0, tV
    }

    function ZV(VV, XV, PV, tV, pV) {
      const fV = pV * pV,
        IV = pV * fV;
      return VV * (2 * IV - 3 * fV + 1) + PV * (-2 * IV + 3 * fV) + XV * (IV - 2 * fV + pV) + tV * (IV - fV)
    }

    function cV(VV, XV, PV, tV, pV) {
      const fV = pV * pV;
      return 6 * (fV - pV) * VV + (3 * fV - 4 * pV + 1) * XV + 6 * (-fV + pV) * PV + (3 * fV - 2 * pV) * tV
    }

    function bV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(PV, Math.max(XV, VV))
    }

    function kV(VV) {
      return VV -= 2 * Math.PI * Math.floor((VV + Math.PI) / (2 * Math.PI))
    }

    function LV(VV) {
      const XV = VV.toString(16);
      return VV <= 15 ? ("0" + XV).toUpperCase() : XV.toUpperCase()
    }

    function TV(VV) {
      if (Math.log2) return Math.floor(Math.log2(VV));
      if (VV < 0) return NaN;
      if (0 === VV) return -1 / 0;
      let XV = 0;
      if (VV < 1) {
        for (; VV < 1;) XV++, VV *= 2;
        XV = -XV
      } else if (VV > 1)
        for (; VV > 1;) XV++, VV = Math.floor(VV / 2);
      return XV
    }

    function wV(VV, XV) {
      return VV - Math.floor(VV / XV) * XV
    }

    function nV(VV, XV, PV) {
      return (VV - XV) / (PV - XV)
    }

    function eV(VV, XV, PV) {
      return VV * (PV - XV) + XV
    }

    function sV(VV, XV) {
      let PV = wV(XV - VV, 360);
      return PV > 180 && (PV -= 360), PV
    }

    function YV(VV, XV) {
      const PV = wV(VV, 2 * XV);
      return XV - Math.abs(PV - XV)
    }

    function UV(VV, XV, PV) {
      let tV = bV(PV);
      return tV = -2 * tV * tV * tV + 3 * tV * tV, XV * tV + VV * (1 - tV)
    }

    function CV(VV, XV, PV) {
      let tV;
      return tV = Math.abs(XV - VV) <= PV ? XV : VV + Math.sign(XV - VV) * PV, tV
    }

    function lV(VV, XV, PV) {
      const tV = sV(VV, XV);
      let pV;
      return pV = -PV < tV && tV < PV ? XV : CV(VV, XV = VV + tV, PV), pV
    }

    function EV(VV, XV, PV) {
      return (VV - XV) / (PV - XV)
    }

    function OV(VV, XV, PV) {
      return (PV - XV) * VV + XV
    }

    function FV(VV, XV) {
      const PV = VV % XV;
      return 0 === PV ? XV : FV(XV, PV)
    }
    PV.r(XV), PV.d(XV, {
      Clamp: () => bV,
      DeltaAngle: () => sV,
      Denormalize: () => eV,
      ExtractAsInt: () => tV,
      Hermite: () => ZV,
      Hermite1stDerivative: () => cV,
      HighestCommonFactor: () => FV,
      ILog2: () => TV,
      InverseLerp: () => jV,
      Lerp: () => SV,
      LerpAngle: () => gV,
      MoveTowards: () => CV,
      MoveTowardsAngle: () => lV,
      Normalize: () => nV,
      NormalizeRadians: () => kV,
      OutsideRange: () => fV,
      PercentToRange: () => OV,
      PingPong: () => YV,
      RandomRange: () => IV,
      RangeToPercent: () => EV,
      Repeat: () => wV,
      SmoothStep: () => UV,
      ToHex: () => LV,
      WithinEpsilon: () => pV
    })
  },
  39982: (VV, XV, PV) => {
    function tV(VV, XV) {
      const PV = [];
      for (let tV = 0; tV < VV; ++tV) PV.push(XV());
      return PV
    }

    function pV(VV, XV) {
      return tV(VV, XV)
    }
    PV.d(XV, {
      b: () => tV,
      d: () => pV,
      h: () => IV
    });
    const fV = ["push", "splice", "pop", "shift", "unshift"];

    function IV(VV, XV) {
      const PV = fV.map((PV => function(VV, XV, PV) {
        const tV = VV[XV];
        if ("function" !== typeof tV) return null;
        const pV = function() {
          const tV = VV.length,
            fV = pV.previous.apply(VV, arguments);
          return PV(XV, tV), fV
        };
        return tV.next = pV, pV.previous = tV, VV[XV] = pV, () => {
          const PV = pV.previous;
          if (!PV) return;
          const tV = pV.next;
          tV ? (PV.next = tV, tV.previous = PV) : (PV.next = void 0, VV[XV] = PV), pV.next = void 0, pV.previous = void 0
        }
      }(VV, PV, XV)));
      return () => {
        for (const VV of PV) VV?.()
      }
    }
  },
  40011: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      g: () => pV
    });
    const tV = {};

    function pV(VV, XV) {
      tV[VV] = XV
    }

    function fV(VV) {
      return tV[VV]
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);