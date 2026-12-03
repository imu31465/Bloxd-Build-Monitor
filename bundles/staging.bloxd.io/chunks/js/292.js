export const id = 292;
export const ids = [292];
export const modules = {
  40516: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => oU,
      e: () => WU,
      f: () => LU,
      g: () => KU
    });
    var tU = FU(40417),
      aU = FU(40409),
      gU = FU(40429),
      pU = FU(40440);

    function nU(UU) {
      return Math.pow(UU, aU.k)
    }

    function NU(UU) {
      return UU <= .04045 ? .0773993808 * UU : Math.pow(.947867299 * (UU + .055), 2.4)
    }

    function dU(UU) {
      return Math.pow(UU, aU.h)
    }

    function AU(UU) {
      return UU <= .0031308 ? 12.92 * UU : 1.055 * Math.pow(UU, .41666) - .055
    }
    class oU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = UU, this.g = uU, this.b = FU
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let UU = 255 * this.r | 0;
        return UU = 397 * UU ^ 255 * this.g, UU = 397 * UU ^ 255 * this.b, UU
      }
      toArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return UU[uU] = this.r, UU[uU + 1] = this.g, UU[uU + 2] = this.b, this
      }
      Ao(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return oU.FromArrayToRef(UU, uU, this), this
      }
      toColor4() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new WU(this.r, this.g, this.b, UU)
      }
      opU() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(UU) {
        return new oU(this.r * UU.r, this.g * UU.g, this.b * UU.b)
      }
      multiplyToRef(UU, uU) {
        return uU.r = this.r * UU.r, uU.g = this.g * UU.g, uU.b = this.b * UU.b, uU
      }
      multiplyInPlace(UU) {
        return this.r *= UU.r, this.g *= UU.g, this.b *= UU.b, this
      }
      multiplyByFloats(UU, uU, FU) {
        return new oU(this.r * UU, this.g * uU, this.b * FU)
      }
      divide(UU) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(UU, uU) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(UU) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(UU) {
        return this.minimizeInPlaceFromFloats(UU.r, UU.g, UU.b)
      }
      maximizeInPlace(UU) {
        return this.maximizeInPlaceFromFloats(UU.r, UU.g, UU.b)
      }
      minimizeInPlaceFromFloats(UU, uU, FU) {
        return this.r = Math.min(UU, this.r), this.g = Math.min(uU, this.g), this.b = Math.min(FU, this.b), this
      }
      maximizeInPlaceFromFloats(UU, uU, FU) {
        return this.r = Math.max(UU, this.r), this.g = Math.max(uU, this.g), this.b = Math.max(FU, this.b), this
      }
      floorToRef(UU) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(UU) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(UU) {
        return UU && this.r === UU.r && this.g === UU.g && this.b === UU.b
      }
      equalsFloats(UU, uU, FU) {
        return this.XdU(UU, uU, FU)
      }
      XdU(UU, uU, FU) {
        return this.r === UU && this.g === uU && this.b === FU
      }
      equalsWithEpsilon(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU.d;
        return (0, gU.WithinEpsilon)(this.r, UU.r, uU) && (0, gU.WithinEpsilon)(this.g, UU.g, uU) && (0, gU.WithinEpsilon)(this.b, UU.b, uU)
      }
      Pe() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(UU) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(UU) {
        return new oU(this.r * UU, this.g * UU, this.b * UU)
      }
      scaleInPlace(UU) {
        return this.r *= UU, this.g *= UU, this.b *= UU, this
      }
      scaleToRef(UU, uU) {
        return uU.r = this.r * UU, uU.g = this.g * UU, uU.b = this.b * UU, uU
      }
      scaleAndAddToRef(UU, uU) {
        return uU.r += this.r * UU, uU.g += this.g * UU, uU.b += this.b * UU, uU
      }
      clampToRef() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        return FU.r = (0, gU.Clamp)(this.r, UU, uU), FU.g = (0, gU.Clamp)(this.g, UU, uU), FU.b = (0, gU.Clamp)(this.b, UU, uU), FU
      }
      add(UU) {
        return new oU(this.r + UU.r, this.g + UU.g, this.b + UU.b)
      }
      addInPlace(UU) {
        return this.r += UU.r, this.g += UU.g, this.b += UU.b, this
      }
      addInPlaceFromFloats(UU, uU, FU) {
        return this.r += UU, this.g += uU, this.b += FU, this
      }
      addToRef(UU, uU) {
        return uU.r = this.r + UU.r, uU.g = this.g + UU.g, uU.b = this.b + UU.b, uU
      }
      subtract(UU) {
        return new oU(this.r - UU.r, this.g - UU.g, this.b - UU.b)
      }
      subtractToRef(UU, uU) {
        return uU.r = this.r - UU.r, uU.g = this.g - UU.g, uU.b = this.b - UU.b, uU
      }
      ddU(UU) {
        return this.r -= UU.r, this.g -= UU.g, this.b -= UU.b, this
      }
      subtractFromFloats(UU, uU, FU) {
        return new oU(this.r - UU, this.g - uU, this.b - FU)
      }
      subtractFromFloatsToRef(UU, uU, FU, tU) {
        return tU.r = this.r - UU, tU.g = this.g - uU, tU.b = this.b - FU, tU
      }
      clone() {
        return new oU(this.r, this.g, this.b)
      }
      XM(UU) {
        return this.r = UU.r, this.g = UU.g, this.b = UU.b, this
      }
      lFU(UU, uU, FU) {
        return this.r = UU, this.g = uU, this.b = FU, this
      }
      set(UU, uU, FU) {
        return this.lFU(UU, uU, FU)
      }
      xFU(UU) {
        return this.r = this.g = this.b = UU, this
      }
      toHexString() {
        const UU = Math.round(255 * this.r),
          uU = Math.round(255 * this.g),
          FU = Math.round(255 * this.b);
        return "#" + (0, gU.ToHex)(UU) + (0, gU.ToHex)(uU) + (0, gU.ToHex)(FU)
      }
      fromHexString(UU) {
        return "#" !== UU.substring(0, 1) || 7 !== UU.length || (this.r = parseInt(UU.substring(1, 3), 16) / 255, this.g = parseInt(UU.substring(3, 5), 16) / 255, this.b = parseInt(UU.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new oU)
      }
      toHSVToRef(UU) {
        const uU = this.r,
          FU = this.g,
          tU = this.b,
          aU = Math.max(uU, FU, tU),
          gU = Math.min(uU, FU, tU);
        let pU = 0,
          nU = 0;
        const NU = aU,
          dU = aU - gU;
        return 0 !== aU && (nU = dU / aU), aU != gU && (aU == uU ? (pU = (FU - tU) / dU, FU < tU && (pU += 6)) : aU == FU ? pU = (tU - uU) / dU + 2 : aU == tU && (pU = (uU - FU) / dU + 4), pU *= 60), UU.r = pU, UU.g = nU, UU.b = NU, UU
      }
      toLinearSpace() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = new oU;
        return this.toLinearSpaceToRef(uU, UU), uU
      }
      toLinearSpaceToRef(UU) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = NU(this.r), UU.g = NU(this.g), UU.b = NU(this.b)) : (UU.r = nU(this.r), UU.g = nU(this.g), UU.b = nU(this.b)), this
      }
      toGammaSpace() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = new oU;
        return this.toGammaSpaceToRef(uU, UU), uU
      }
      toGammaSpaceToRef(UU) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = AU(this.r), UU.g = AU(this.g), UU.b = AU(this.b)) : (UU.r = dU(this.r), UU.g = dU(this.g), UU.b = dU(this.b)), this
      }
      static HSVtoRGBToRef(UU, uU, FU, tU) {
        const aU = FU * uU,
          gU = UU / 60,
          pU = aU * (1 - Math.abs(gU % 2 - 1));
        let nU = 0,
          NU = 0,
          dU = 0;
        gU >= 0 && gU <= 1 ? (nU = aU, NU = pU) : gU >= 1 && gU <= 2 ? (nU = pU, NU = aU) : gU >= 2 && gU <= 3 ? (NU = aU, dU = pU) : gU >= 3 && gU <= 4 ? (NU = pU, dU = aU) : gU >= 4 && gU <= 5 ? (nU = pU, dU = aU) : gU >= 5 && gU <= 6 && (nU = aU, dU = pU);
        const AU = FU - aU;
        return tU.r = nU + AU, tU.g = NU + AU, tU.b = dU + AU, tU
      }
      static FromHSV(UU, uU, FU) {
        const tU = new oU(0, 0, 0);
        return oU.HSVtoRGBToRef(UU, uU, FU, tU), tU
      }
      static FromHexString(UU) {
        return new oU(0, 0, 0).fromHexString(UU)
      }
      static FromArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new oU(UU[uU], UU[uU + 1], UU[uU + 2])
      }
      static FromArrayToRef(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        FU.r = UU[uU], FU.g = UU[uU + 1], FU.b = UU[uU + 2]
      }
      static FromInts(UU, uU, FU) {
        return new oU(UU / 255, uU / 255, FU / 255)
      }
      static Lerp(UU, uU, FU) {
        const tU = new oU(0, 0, 0);
        return oU.LerpToRef(UU, uU, FU, tU), tU
      }
      static LerpToRef(UU, uU, FU, tU) {
        tU.r = UU.r + (uU.r - UU.r) * FU, tU.g = UU.g + (uU.g - UU.g) * FU, tU.b = UU.b + (uU.b - UU.b) * FU
      }
      static Hermite(UU, uU, FU, tU, aU) {
        const gU = aU * aU,
          pU = aU * gU,
          nU = 2 * pU - 3 * gU + 1,
          NU = -2 * pU + 3 * gU,
          dU = pU - 2 * gU + aU,
          AU = pU - gU,
          WU = UU.r * nU + FU.r * NU + uU.r * dU + tU.r * AU,
          KU = UU.g * nU + FU.g * NU + uU.g * dU + tU.g * AU,
          xU = UU.b * nU + FU.b * NU + uU.b * dU + tU.b * AU;
        return new oU(WU, KU, xU)
      }
      static Hermite1stDerivative(UU, uU, FU, tU, aU) {
        const gU = oU.Black();
        return this.Hermite1stDerivativeToRef(UU, uU, FU, tU, aU, gU), gU
      }
      static Hermite1stDerivativeToRef(UU, uU, FU, tU, aU, gU) {
        const pU = aU * aU;
        gU.r = 6 * (pU - aU) * UU.r + (3 * pU - 4 * aU + 1) * uU.r + 6 * (-pU + aU) * FU.r + (3 * pU - 2 * aU) * tU.r, gU.g = 6 * (pU - aU) * UU.g + (3 * pU - 4 * aU + 1) * uU.g + 6 * (-pU + aU) * FU.g + (3 * pU - 2 * aU) * tU.g, gU.b = 6 * (pU - aU) * UU.b + (3 * pU - 4 * aU + 1) * uU.b + 6 * (-pU + aU) * FU.b + (3 * pU - 2 * aU) * tU.b
      }
      static Red() {
        return new oU(1, 0, 0)
      }
      static Green() {
        return new oU(0, 1, 0)
      }
      static Blue() {
        return new oU(0, 0, 1)
      }
      static Black() {
        return new oU(0, 0, 0)
      }
      static get BlackReadOnly() {
        return oU._BlackReadOnly
      }
      static White() {
        return new oU(1, 1, 1)
      }
      static Purple() {
        return new oU(.5, 0, .5)
      }
      static Magenta() {
        return new oU(1, 0, 1)
      }
      static Yellow() {
        return new oU(1, 1, 0)
      }
      static Gray() {
        return new oU(.5, .5, .5)
      }
      static Teal() {
        return new oU(0, 1, 1)
      }
      static Random() {
        return new oU(Math.random(), Math.random(), Math.random())
      }
    }
    oU._V8PerformanceHack = new oU(.5, .5, .5), oU._BlackReadOnly = oU.Black();
    class WU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = UU, this.g = uU, this.b = FU, this.a = tU
      }
      opU() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return UU[uU] = this.r, UU[uU + 1] = this.g, UU[uU + 2] = this.b, UU[uU + 3] = this.a, this
      }
      Ao(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = UU[uU], this.g = UU[uU + 1], this.b = UU[uU + 2], this.a = UU[uU + 3], this
      }
      equals(UU) {
        return UU && this.r === UU.r && this.g === UU.g && this.b === UU.b && this.a === UU.a
      }
      add(UU) {
        return new WU(this.r + UU.r, this.g + UU.g, this.b + UU.b, this.a + UU.a)
      }
      addToRef(UU, uU) {
        return uU.r = this.r + UU.r, uU.g = this.g + UU.g, uU.b = this.b + UU.b, uU.a = this.a + UU.a, uU
      }
      addInPlace(UU) {
        return this.r += UU.r, this.g += UU.g, this.b += UU.b, this.a += UU.a, this
      }
      addInPlaceFromFloats(UU, uU, FU, tU) {
        return this.r += UU, this.g += uU, this.b += FU, this.a += tU, this
      }
      subtract(UU) {
        return new WU(this.r - UU.r, this.g - UU.g, this.b - UU.b, this.a - UU.a)
      }
      subtractToRef(UU, uU) {
        return uU.r = this.r - UU.r, uU.g = this.g - UU.g, uU.b = this.b - UU.b, uU.a = this.a - UU.a, uU
      }
      ddU(UU) {
        return this.r -= UU.r, this.g -= UU.g, this.b -= UU.b, this.a -= UU.a, this
      }
      subtractFromFloats(UU, uU, FU, tU) {
        return new WU(this.r - UU, this.g - uU, this.b - FU, this.a - tU)
      }
      subtractFromFloatsToRef(UU, uU, FU, tU, aU) {
        return aU.r = this.r - UU, aU.g = this.g - uU, aU.b = this.b - FU, aU.a = this.a - tU, aU
      }
      scale(UU) {
        return new WU(this.r * UU, this.g * UU, this.b * UU, this.a * UU)
      }
      scaleInPlace(UU) {
        return this.r *= UU, this.g *= UU, this.b *= UU, this.a *= UU, this
      }
      scaleToRef(UU, uU) {
        return uU.r = this.r * UU, uU.g = this.g * UU, uU.b = this.b * UU, uU.a = this.a * UU, uU
      }
      scaleAndAddToRef(UU, uU) {
        return uU.r += this.r * UU, uU.g += this.g * UU, uU.b += this.b * UU, uU.a += this.a * UU, uU
      }
      clampToRef() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        return FU.r = (0, gU.Clamp)(this.r, UU, uU), FU.g = (0, gU.Clamp)(this.g, UU, uU), FU.b = (0, gU.Clamp)(this.b, UU, uU), FU.a = (0, gU.Clamp)(this.a, UU, uU), FU
      }
      multiply(UU) {
        return new WU(this.r * UU.r, this.g * UU.g, this.b * UU.b, this.a * UU.a)
      }
      multiplyToRef(UU, uU) {
        return uU.r = this.r * UU.r, uU.g = this.g * UU.g, uU.b = this.b * UU.b, uU.a = this.a * UU.a, uU
      }
      multiplyInPlace(UU) {
        return this.r *= UU.r, this.g *= UU.g, this.b *= UU.b, this.a *= UU.a, this
      }
      multiplyByFloats(UU, uU, FU, tU) {
        return new WU(this.r * UU, this.g * uU, this.b * FU, this.a * tU)
      }
      divide(UU) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(UU, uU) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(UU) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(UU) {
        return this.r = Math.min(this.r, UU.r), this.g = Math.min(this.g, UU.g), this.b = Math.min(this.b, UU.b), this.a = Math.min(this.a, UU.a), this
      }
      maximizeInPlace(UU) {
        return this.r = Math.max(this.r, UU.r), this.g = Math.max(this.g, UU.g), this.b = Math.max(this.b, UU.b), this.a = Math.max(this.a, UU.a), this
      }
      minimizeInPlaceFromFloats(UU, uU, FU, tU) {
        return this.r = Math.min(UU, this.r), this.g = Math.min(uU, this.g), this.b = Math.min(FU, this.b), this.a = Math.min(tU, this.a), this
      }
      maximizeInPlaceFromFloats(UU, uU, FU, tU) {
        return this.r = Math.max(UU, this.r), this.g = Math.max(uU, this.g), this.b = Math.max(FU, this.b), this.a = Math.max(tU, this.a), this
      }
      floorToRef(UU) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(UU) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      Pe() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(UU) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aU.d;
        return (0, gU.WithinEpsilon)(this.r, UU.r, uU) && (0, gU.WithinEpsilon)(this.g, UU.g, uU) && (0, gU.WithinEpsilon)(this.b, UU.b, uU) && (0, gU.WithinEpsilon)(this.a, UU.a, uU)
      }
      XdU(UU, uU, FU, tU) {
        return this.r === UU && this.g === uU && this.b === FU && this.a === tU
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let UU = 255 * this.r | 0;
        return UU = 397 * UU ^ 255 * this.g, UU = 397 * UU ^ 255 * this.b, UU = 397 * UU ^ 255 * this.a, UU
      }
      clone() {
        return (new WU).XM(this)
      }
      XM(UU) {
        return this.r = UU.r, this.g = UU.g, this.b = UU.b, this.a = UU.a, this
      }
      lFU(UU, uU, FU, tU) {
        return this.r = UU, this.g = uU, this.b = FU, this.a = tU, this
      }
      set(UU, uU, FU, tU) {
        return this.lFU(UU, uU, FU, tU)
      }
      xFU(UU) {
        return this.r = this.g = this.b = this.a = UU, this
      }
      toHexString() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = Math.round(255 * this.r),
          FU = Math.round(255 * this.g),
          tU = Math.round(255 * this.b);
        if (UU) return "#" + (0, gU.ToHex)(uU) + (0, gU.ToHex)(FU) + (0, gU.ToHex)(tU);
        const aU = Math.round(255 * this.a);
        return "#" + (0, gU.ToHex)(uU) + (0, gU.ToHex)(FU) + (0, gU.ToHex)(tU) + (0, gU.ToHex)(aU)
      }
      fromHexString(UU) {
        return "#" !== UU.substring(0, 1) || 9 !== UU.length && 7 !== UU.length || (this.r = parseInt(UU.substring(1, 3), 16) / 255, this.g = parseInt(UU.substring(3, 5), 16) / 255, this.b = parseInt(UU.substring(5, 7), 16) / 255, 9 === UU.length && (this.a = parseInt(UU.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = new WU;
        return this.toLinearSpaceToRef(uU, UU), uU
      }
      toLinearSpaceToRef(UU) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = NU(this.r), UU.g = NU(this.g), UU.b = NU(this.b)) : (UU.r = nU(this.r), UU.g = nU(this.g), UU.b = nU(this.b)), UU.a = this.a, this
      }
      toGammaSpace() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const uU = new WU;
        return this.toGammaSpaceToRef(uU, UU), uU
      }
      toGammaSpaceToRef(UU) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (UU.r = AU(this.r), UU.g = AU(this.g), UU.b = AU(this.b)) : (UU.r = dU(this.r), UU.g = dU(this.g), UU.b = dU(this.b)), UU.a = this.a, this
      }
      static FromHexString(UU) {
        return "#" !== UU.substring(0, 1) || 9 !== UU.length && 7 !== UU.length ? new WU(0, 0, 0, 0) : new WU(0, 0, 0, 1).fromHexString(UU)
      }
      static Lerp(UU, uU, FU) {
        return WU.LerpToRef(UU, uU, FU, new WU)
      }
      static LerpToRef(UU, uU, FU, tU) {
        return tU.r = UU.r + (uU.r - UU.r) * FU, tU.g = UU.g + (uU.g - UU.g) * FU, tU.b = UU.b + (uU.b - UU.b) * FU, tU.a = UU.a + (uU.a - UU.a) * FU, tU
      }
      static Hermite(UU, uU, FU, tU, aU) {
        const gU = aU * aU,
          pU = aU * gU,
          nU = 2 * pU - 3 * gU + 1,
          NU = -2 * pU + 3 * gU,
          dU = pU - 2 * gU + aU,
          AU = pU - gU,
          oU = UU.r * nU + FU.r * NU + uU.r * dU + tU.r * AU,
          KU = UU.g * nU + FU.g * NU + uU.g * dU + tU.g * AU,
          xU = UU.b * nU + FU.b * NU + uU.b * dU + tU.b * AU,
          LU = UU.a * nU + FU.a * NU + uU.a * dU + tU.a * AU;
        return new WU(oU, KU, xU, LU)
      }
      static Hermite1stDerivative(UU, uU, FU, tU, aU) {
        const gU = new WU;
        return this.Hermite1stDerivativeToRef(UU, uU, FU, tU, aU, gU), gU
      }
      static Hermite1stDerivativeToRef(UU, uU, FU, tU, aU, gU) {
        const pU = aU * aU;
        gU.r = 6 * (pU - aU) * UU.r + (3 * pU - 4 * aU + 1) * uU.r + 6 * (-pU + aU) * FU.r + (3 * pU - 2 * aU) * tU.r, gU.g = 6 * (pU - aU) * UU.g + (3 * pU - 4 * aU + 1) * uU.g + 6 * (-pU + aU) * FU.g + (3 * pU - 2 * aU) * tU.g, gU.b = 6 * (pU - aU) * UU.b + (3 * pU - 4 * aU + 1) * uU.b + 6 * (-pU + aU) * FU.b + (3 * pU - 2 * aU) * tU.b, gU.a = 6 * (pU - aU) * UU.a + (3 * pU - 4 * aU + 1) * uU.a + 6 * (-pU + aU) * FU.a + (3 * pU - 2 * aU) * tU.a
      }
      static FromColor3(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new WU(UU.r, UU.g, UU.b, uU)
      }
      static FromArray(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new WU(UU[uU], UU[uU + 1], UU[uU + 2], UU[uU + 3])
      }
      static FromArrayToRef(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          FU = arguments.length > 2 ? arguments[2] : void 0;
        FU.r = UU[uU], FU.g = UU[uU + 1], FU.b = UU[uU + 2], FU.a = UU[uU + 3]
      }
      static FromInts(UU, uU, FU, tU) {
        return new WU(UU / 255, uU / 255, FU / 255, tU / 255)
      }
      static CheckColors4(UU, uU) {
        if (UU.length === 3 * uU) {
          const uU = [];
          for (let FU = 0; FU < UU.length; FU += 3) {
            const tU = FU / 3 * 4;
            uU[tU] = UU[FU], uU[tU + 1] = UU[FU + 1], uU[tU + 2] = UU[FU + 2], uU[tU + 3] = 1
          }
          return uU
        }
        return UU
      }
    }
    WU._V8PerformanceHack = new WU(.5, .5, .5, .5);
    class KU {}
    KU.Color3 = (0, tU.d)(3, oU.Black), KU.Color4 = (0, tU.d)(3, (() => new WU(0, 0, 0, 0)));
    let xU = !1;

    function LU() {
      xU || (xU = !0, Object.defineProperties(oU.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(WU.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, pU.f)("BABYLON.Color3", oU), (0, pU.f)("BABYLON.Color4", WU))
    }
  },
  40409: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => tU,
      k: () => aU
    });
    const tU = 1 / 2.2,
      aU = 2.2;
    Math.sqrt(5);
    let gU = .001
  },
  40429: (UU, uU, FU) => {
    function tU(UU) {
      return parseInt(UU.toString().replace(/\W/g, ""))
    }

    function aU(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(UU - uU) <= FU
    }

    function gU(UU, uU, FU) {
      let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return UU < uU - tU || UU > FU + tU
    }

    function pU(UU, uU) {
      return UU === uU ? UU : Math.random() * (uU - UU) + UU
    }

    function nU(UU, uU, FU) {
      return UU + (uU - UU) * FU
    }

    function NU(UU, uU, FU) {
      let tU = eU(uU - UU, 360);
      return tU > 180 && (tU -= 360), UU + tU * WU(FU)
    }

    function dU(UU, uU, FU) {
      let tU;
      return tU = UU != uU ? WU((FU - UU) / (uU - UU)) : 0, tU
    }

    function AU(UU, uU, FU, tU, aU) {
      const gU = aU * aU,
        pU = aU * gU;
      return UU * (2 * pU - 3 * gU + 1) + FU * (-2 * pU + 3 * gU) + uU * (pU - 2 * gU + aU) + tU * (pU - gU)
    }

    function oU(UU, uU, FU, tU, aU) {
      const gU = aU * aU;
      return 6 * (gU - aU) * UU + (3 * gU - 4 * aU + 1) * uU + 6 * (-gU + aU) * FU + (3 * gU - 2 * aU) * tU
    }

    function WU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(FU, Math.max(uU, UU))
    }

    function KU(UU) {
      return UU -= 2 * Math.PI * Math.floor((UU + Math.PI) / (2 * Math.PI))
    }

    function xU(UU) {
      const uU = UU.toString(16);
      return UU <= 15 ? ("0" + uU).toUpperCase() : uU.toUpperCase()
    }

    function LU(UU) {
      if (Math.log2) return Math.floor(Math.log2(UU));
      if (UU < 0) return NaN;
      if (0 === UU) return -1 / 0;
      let uU = 0;
      if (UU < 1) {
        for (; UU < 1;) uU++, UU *= 2;
        uU = -uU
      } else if (UU > 1)
        for (; UU > 1;) uU++, UU = Math.floor(UU / 2);
      return uU
    }

    function eU(UU, uU) {
      return UU - Math.floor(UU / uU) * uU
    }

    function bU(UU, uU, FU) {
      return (UU - uU) / (FU - uU)
    }

    function qU(UU, uU, FU) {
      return UU * (FU - uU) + uU
    }

    function CU(UU, uU) {
      let FU = eU(uU - UU, 360);
      return FU > 180 && (FU -= 360), FU
    }

    function vU(UU, uU) {
      const FU = eU(UU, 2 * uU);
      return uU - Math.abs(FU - uU)
    }

    function iU(UU, uU, FU) {
      let tU = WU(FU);
      return tU = -2 * tU * tU * tU + 3 * tU * tU, uU * tU + UU * (1 - tU)
    }

    function sU(UU, uU, FU) {
      let tU;
      return tU = Math.abs(uU - UU) <= FU ? uU : UU + Math.sign(uU - UU) * FU, tU
    }

    function GU(UU, uU, FU) {
      const tU = CU(UU, uU);
      let aU;
      return aU = -FU < tU && tU < FU ? uU : sU(UU, uU = UU + tU, FU), aU
    }

    function PU(UU, uU, FU) {
      return (UU - uU) / (FU - uU)
    }

    function hU(UU, uU, FU) {
      return (FU - uU) * UU + uU
    }

    function EU(UU, uU) {
      const FU = UU % uU;
      return 0 === FU ? uU : EU(uU, FU)
    }
    FU.r(uU), FU.d(uU, {
      Clamp: () => WU,
      DeltaAngle: () => CU,
      Denormalize: () => qU,
      ExtractAsInt: () => tU,
      Hermite: () => AU,
      Hermite1stDerivative: () => oU,
      HighestCommonFactor: () => EU,
      ILog2: () => LU,
      InverseLerp: () => dU,
      Lerp: () => nU,
      LerpAngle: () => NU,
      MoveTowards: () => sU,
      MoveTowardsAngle: () => GU,
      Normalize: () => bU,
      NormalizeRadians: () => KU,
      OutsideRange: () => gU,
      PercentToRange: () => hU,
      PingPong: () => vU,
      RandomRange: () => pU,
      RangeToPercent: () => PU,
      Repeat: () => eU,
      SmoothStep: () => iU,
      ToHex: () => xU,
      WithinEpsilon: () => aU
    })
  },
  40417: (UU, uU, FU) => {
    function tU(UU, uU) {
      const FU = [];
      for (let tU = 0; tU < UU; ++tU) FU.push(uU());
      return FU
    }

    function aU(UU, uU) {
      return tU(UU, uU)
    }
    FU.d(uU, {
      d: () => tU,
      f: () => aU,
      g: () => pU
    });
    const gU = ["push", "splice", "pop", "shift", "unshift"];

    function pU(UU, uU) {
      const FU = gU.map((FU => function(UU, uU, FU) {
        const tU = UU[uU];
        if ("function" !== typeof tU) return null;
        const aU = function() {
          const tU = UU.length,
            gU = aU.previous.apply(UU, arguments);
          return FU(uU, tU), gU
        };
        return tU.next = aU, aU.previous = tU, UU[uU] = aU, () => {
          const FU = aU.previous;
          if (!FU) return;
          const tU = aU.next;
          tU ? (FU.next = tU, tU.previous = FU) : (FU.next = void 0, UU[uU] = FU), aU.next = void 0, aU.previous = void 0
        }
      }(UU, FU, uU)));
      return () => {
        for (const UU of FU) UU?.()
      }
    }
  },
  40440: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      f: () => aU
    });
    const tU = {};

    function aU(UU, uU) {
      tU[UU] = uU
    }

    function gU(UU) {
      return tU[UU]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);