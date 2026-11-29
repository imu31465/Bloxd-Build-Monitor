export const id = 265;
export const ids = [265];
export const modules = {
  38664: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => dX,
      d: () => hX,
      h: () => NX,
      k: () => PX
    });
    var fX = CX(38561),
      aX = CX(38552),
      nX = CX(38584),
      AX = CX(38593);

    function oX(XX) {
      return Math.pow(XX, aX.f)
    }

    function iX(XX) {
      return XX <= .04045 ? .0773993808 * XX : Math.pow(.947867299 * (XX + .055), 2.4)
    }

    function LX(XX) {
      return Math.pow(XX, aX.d)
    }

    function cX(XX) {
      return XX <= .0031308 ? 12.92 * XX : 1.055 * Math.pow(XX, .41666) - .055
    }
    class dX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = XX, this.g = RX, this.b = CX
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let XX = 255 * this.r | 0;
        return XX = 397 * XX ^ 255 * this.g, XX = 397 * XX ^ 255 * this.b, XX
      }
      toArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return XX[RX] = this.r, XX[RX + 1] = this.g, XX[RX + 2] = this.b, this
      }
      Qd(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return dX.FromArrayToRef(XX, RX, this), this
      }
      toColor4() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new hX(this.r, this.g, this.b, XX)
      }
      CaX() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(XX) {
        return new dX(this.r * XX.r, this.g * XX.g, this.b * XX.b)
      }
      multiplyToRef(XX, RX) {
        return RX.r = this.r * XX.r, RX.g = this.g * XX.g, RX.b = this.b * XX.b, RX
      }
      multiplyInPlace(XX) {
        return this.r *= XX.r, this.g *= XX.g, this.b *= XX.b, this
      }
      multiplyByFloats(XX, RX, CX) {
        return new dX(this.r * XX, this.g * RX, this.b * CX)
      }
      divide(XX) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(XX, RX) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(XX) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(XX) {
        return this.minimizeInPlaceFromFloats(XX.r, XX.g, XX.b)
      }
      maximizeInPlace(XX) {
        return this.maximizeInPlaceFromFloats(XX.r, XX.g, XX.b)
      }
      minimizeInPlaceFromFloats(XX, RX, CX) {
        return this.r = Math.min(XX, this.r), this.g = Math.min(RX, this.g), this.b = Math.min(CX, this.b), this
      }
      maximizeInPlaceFromFloats(XX, RX, CX) {
        return this.r = Math.max(XX, this.r), this.g = Math.max(RX, this.g), this.b = Math.max(CX, this.b), this
      }
      floorToRef(XX) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(XX) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(XX) {
        return XX && this.r === XX.r && this.g === XX.g && this.b === XX.b
      }
      equalsFloats(XX, RX, CX) {
        return this.coX(XX, RX, CX)
      }
      coX(XX, RX, CX) {
        return this.r === XX && this.g === RX && this.b === CX
      }
      equalsWithEpsilon(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX.b;
        return (0, nX.WithinEpsilon)(this.r, XX.r, RX) && (0, nX.WithinEpsilon)(this.g, XX.g, RX) && (0, nX.WithinEpsilon)(this.b, XX.b, RX)
      }
      Ge() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(XX) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(XX) {
        return new dX(this.r * XX, this.g * XX, this.b * XX)
      }
      scaleInPlace(XX) {
        return this.r *= XX, this.g *= XX, this.b *= XX, this
      }
      scaleToRef(XX, RX) {
        return RX.r = this.r * XX, RX.g = this.g * XX, RX.b = this.b * XX, RX
      }
      scaleAndAddToRef(XX, RX) {
        return RX.r += this.r * XX, RX.g += this.g * XX, RX.b += this.b * XX, RX
      }
      clampToRef() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        return CX.r = (0, nX.Clamp)(this.r, XX, RX), CX.g = (0, nX.Clamp)(this.g, XX, RX), CX.b = (0, nX.Clamp)(this.b, XX, RX), CX
      }
      add(XX) {
        return new dX(this.r + XX.r, this.g + XX.g, this.b + XX.b)
      }
      addInPlace(XX) {
        return this.r += XX.r, this.g += XX.g, this.b += XX.b, this
      }
      addInPlaceFromFloats(XX, RX, CX) {
        return this.r += XX, this.g += RX, this.b += CX, this
      }
      addToRef(XX, RX) {
        return RX.r = this.r + XX.r, RX.g = this.g + XX.g, RX.b = this.b + XX.b, RX
      }
      subtract(XX) {
        return new dX(this.r - XX.r, this.g - XX.g, this.b - XX.b)
      }
      subtractToRef(XX, RX) {
        return RX.r = this.r - XX.r, RX.g = this.g - XX.g, RX.b = this.b - XX.b, RX
      }
      QaX(XX) {
        return this.r -= XX.r, this.g -= XX.g, this.b -= XX.b, this
      }
      subtractFromFloats(XX, RX, CX) {
        return new dX(this.r - XX, this.g - RX, this.b - CX)
      }
      subtractFromFloatsToRef(XX, RX, CX, fX) {
        return fX.r = this.r - XX, fX.g = this.g - RX, fX.b = this.b - CX, fX
      }
      clone() {
        return new dX(this.r, this.g, this.b)
      }
      YV(XX) {
        return this.r = XX.r, this.g = XX.g, this.b = XX.b, this
      }
      LXX(XX, RX, CX) {
        return this.r = XX, this.g = RX, this.b = CX, this
      }
      set(XX, RX, CX) {
        return this.LXX(XX, RX, CX)
      }
      v_(XX) {
        return this.r = this.g = this.b = XX, this
      }
      toHexString() {
        const XX = Math.round(255 * this.r),
          RX = Math.round(255 * this.g),
          CX = Math.round(255 * this.b);
        return "#" + (0, nX.ToHex)(XX) + (0, nX.ToHex)(RX) + (0, nX.ToHex)(CX)
      }
      fromHexString(XX) {
        return "#" !== XX.substring(0, 1) || 7 !== XX.length || (this.r = parseInt(XX.substring(1, 3), 16) / 255, this.g = parseInt(XX.substring(3, 5), 16) / 255, this.b = parseInt(XX.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new dX)
      }
      toHSVToRef(XX) {
        const RX = this.r,
          CX = this.g,
          fX = this.b,
          aX = Math.max(RX, CX, fX),
          nX = Math.min(RX, CX, fX);
        let AX = 0,
          oX = 0;
        const iX = aX,
          LX = aX - nX;
        return 0 !== aX && (oX = LX / aX), aX != nX && (aX == RX ? (AX = (CX - fX) / LX, CX < fX && (AX += 6)) : aX == CX ? AX = (fX - RX) / LX + 2 : aX == fX && (AX = (RX - CX) / LX + 4), AX *= 60), XX.r = AX, XX.g = oX, XX.b = iX, XX
      }
      toLinearSpace() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = new dX;
        return this.toLinearSpaceToRef(RX, XX), RX
      }
      toLinearSpaceToRef(XX) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (XX.r = iX(this.r), XX.g = iX(this.g), XX.b = iX(this.b)) : (XX.r = oX(this.r), XX.g = oX(this.g), XX.b = oX(this.b)), this
      }
      toGammaSpace() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = new dX;
        return this.toGammaSpaceToRef(RX, XX), RX
      }
      toGammaSpaceToRef(XX) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (XX.r = cX(this.r), XX.g = cX(this.g), XX.b = cX(this.b)) : (XX.r = LX(this.r), XX.g = LX(this.g), XX.b = LX(this.b)), this
      }
      static HSVtoRGBToRef(XX, RX, CX, fX) {
        const aX = CX * RX,
          nX = XX / 60,
          AX = aX * (1 - Math.abs(nX % 2 - 1));
        let oX = 0,
          iX = 0,
          LX = 0;
        nX >= 0 && nX <= 1 ? (oX = aX, iX = AX) : nX >= 1 && nX <= 2 ? (oX = AX, iX = aX) : nX >= 2 && nX <= 3 ? (iX = aX, LX = AX) : nX >= 3 && nX <= 4 ? (iX = AX, LX = aX) : nX >= 4 && nX <= 5 ? (oX = AX, LX = aX) : nX >= 5 && nX <= 6 && (oX = aX, LX = AX);
        const cX = CX - aX;
        return fX.r = oX + cX, fX.g = iX + cX, fX.b = LX + cX, fX
      }
      static FromHSV(XX, RX, CX) {
        const fX = new dX(0, 0, 0);
        return dX.HSVtoRGBToRef(XX, RX, CX, fX), fX
      }
      static FromHexString(XX) {
        return new dX(0, 0, 0).fromHexString(XX)
      }
      static FromArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new dX(XX[RX], XX[RX + 1], XX[RX + 2])
      }
      static FromArrayToRef(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        CX.r = XX[RX], CX.g = XX[RX + 1], CX.b = XX[RX + 2]
      }
      static FromInts(XX, RX, CX) {
        return new dX(XX / 255, RX / 255, CX / 255)
      }
      static Lerp(XX, RX, CX) {
        const fX = new dX(0, 0, 0);
        return dX.LerpToRef(XX, RX, CX, fX), fX
      }
      static LerpToRef(XX, RX, CX, fX) {
        fX.r = XX.r + (RX.r - XX.r) * CX, fX.g = XX.g + (RX.g - XX.g) * CX, fX.b = XX.b + (RX.b - XX.b) * CX
      }
      static Hermite(XX, RX, CX, fX, aX) {
        const nX = aX * aX,
          AX = aX * nX,
          oX = 2 * AX - 3 * nX + 1,
          iX = -2 * AX + 3 * nX,
          LX = AX - 2 * nX + aX,
          cX = AX - nX,
          hX = XX.r * oX + CX.r * iX + RX.r * LX + fX.r * cX,
          PX = XX.g * oX + CX.g * iX + RX.g * LX + fX.g * cX,
          GX = XX.b * oX + CX.b * iX + RX.b * LX + fX.b * cX;
        return new dX(hX, PX, GX)
      }
      static Hermite1stDerivative(XX, RX, CX, fX, aX) {
        const nX = dX.Black();
        return this.Hermite1stDerivativeToRef(XX, RX, CX, fX, aX, nX), nX
      }
      static Hermite1stDerivativeToRef(XX, RX, CX, fX, aX, nX) {
        const AX = aX * aX;
        nX.r = 6 * (AX - aX) * XX.r + (3 * AX - 4 * aX + 1) * RX.r + 6 * (-AX + aX) * CX.r + (3 * AX - 2 * aX) * fX.r, nX.g = 6 * (AX - aX) * XX.g + (3 * AX - 4 * aX + 1) * RX.g + 6 * (-AX + aX) * CX.g + (3 * AX - 2 * aX) * fX.g, nX.b = 6 * (AX - aX) * XX.b + (3 * AX - 4 * aX + 1) * RX.b + 6 * (-AX + aX) * CX.b + (3 * AX - 2 * aX) * fX.b
      }
      static Red() {
        return new dX(1, 0, 0)
      }
      static Green() {
        return new dX(0, 1, 0)
      }
      static Blue() {
        return new dX(0, 0, 1)
      }
      static Black() {
        return new dX(0, 0, 0)
      }
      static get BlackReadOnly() {
        return dX._BlackReadOnly
      }
      static White() {
        return new dX(1, 1, 1)
      }
      static Purple() {
        return new dX(.5, 0, .5)
      }
      static Magenta() {
        return new dX(1, 0, 1)
      }
      static Yellow() {
        return new dX(1, 1, 0)
      }
      static Gray() {
        return new dX(.5, .5, .5)
      }
      static Teal() {
        return new dX(0, 1, 1)
      }
      static Random() {
        return new dX(Math.random(), Math.random(), Math.random())
      }
    }
    dX._V8PerformanceHack = new dX(.5, .5, .5), dX._BlackReadOnly = dX.Black();
    class hX {
      constructor() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = XX, this.g = RX, this.b = CX, this.a = fX
      }
      CaX() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return XX[RX] = this.r, XX[RX + 1] = this.g, XX[RX + 2] = this.b, XX[RX + 3] = this.a, this
      }
      Qd(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = XX[RX], this.g = XX[RX + 1], this.b = XX[RX + 2], this.a = XX[RX + 3], this
      }
      equals(XX) {
        return XX && this.r === XX.r && this.g === XX.g && this.b === XX.b && this.a === XX.a
      }
      add(XX) {
        return new hX(this.r + XX.r, this.g + XX.g, this.b + XX.b, this.a + XX.a)
      }
      addToRef(XX, RX) {
        return RX.r = this.r + XX.r, RX.g = this.g + XX.g, RX.b = this.b + XX.b, RX.a = this.a + XX.a, RX
      }
      addInPlace(XX) {
        return this.r += XX.r, this.g += XX.g, this.b += XX.b, this.a += XX.a, this
      }
      addInPlaceFromFloats(XX, RX, CX, fX) {
        return this.r += XX, this.g += RX, this.b += CX, this.a += fX, this
      }
      subtract(XX) {
        return new hX(this.r - XX.r, this.g - XX.g, this.b - XX.b, this.a - XX.a)
      }
      subtractToRef(XX, RX) {
        return RX.r = this.r - XX.r, RX.g = this.g - XX.g, RX.b = this.b - XX.b, RX.a = this.a - XX.a, RX
      }
      QaX(XX) {
        return this.r -= XX.r, this.g -= XX.g, this.b -= XX.b, this.a -= XX.a, this
      }
      subtractFromFloats(XX, RX, CX, fX) {
        return new hX(this.r - XX, this.g - RX, this.b - CX, this.a - fX)
      }
      subtractFromFloatsToRef(XX, RX, CX, fX, aX) {
        return aX.r = this.r - XX, aX.g = this.g - RX, aX.b = this.b - CX, aX.a = this.a - fX, aX
      }
      scale(XX) {
        return new hX(this.r * XX, this.g * XX, this.b * XX, this.a * XX)
      }
      scaleInPlace(XX) {
        return this.r *= XX, this.g *= XX, this.b *= XX, this.a *= XX, this
      }
      scaleToRef(XX, RX) {
        return RX.r = this.r * XX, RX.g = this.g * XX, RX.b = this.b * XX, RX.a = this.a * XX, RX
      }
      scaleAndAddToRef(XX, RX) {
        return RX.r += this.r * XX, RX.g += this.g * XX, RX.b += this.b * XX, RX.a += this.a * XX, RX
      }
      clampToRef() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        return CX.r = (0, nX.Clamp)(this.r, XX, RX), CX.g = (0, nX.Clamp)(this.g, XX, RX), CX.b = (0, nX.Clamp)(this.b, XX, RX), CX.a = (0, nX.Clamp)(this.a, XX, RX), CX
      }
      multiply(XX) {
        return new hX(this.r * XX.r, this.g * XX.g, this.b * XX.b, this.a * XX.a)
      }
      multiplyToRef(XX, RX) {
        return RX.r = this.r * XX.r, RX.g = this.g * XX.g, RX.b = this.b * XX.b, RX.a = this.a * XX.a, RX
      }
      multiplyInPlace(XX) {
        return this.r *= XX.r, this.g *= XX.g, this.b *= XX.b, this.a *= XX.a, this
      }
      multiplyByFloats(XX, RX, CX, fX) {
        return new hX(this.r * XX, this.g * RX, this.b * CX, this.a * fX)
      }
      divide(XX) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(XX, RX) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(XX) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(XX) {
        return this.r = Math.min(this.r, XX.r), this.g = Math.min(this.g, XX.g), this.b = Math.min(this.b, XX.b), this.a = Math.min(this.a, XX.a), this
      }
      maximizeInPlace(XX) {
        return this.r = Math.max(this.r, XX.r), this.g = Math.max(this.g, XX.g), this.b = Math.max(this.b, XX.b), this.a = Math.max(this.a, XX.a), this
      }
      minimizeInPlaceFromFloats(XX, RX, CX, fX) {
        return this.r = Math.min(XX, this.r), this.g = Math.min(RX, this.g), this.b = Math.min(CX, this.b), this.a = Math.min(fX, this.a), this
      }
      maximizeInPlaceFromFloats(XX, RX, CX, fX) {
        return this.r = Math.max(XX, this.r), this.g = Math.max(RX, this.g), this.b = Math.max(CX, this.b), this.a = Math.max(fX, this.a), this
      }
      floorToRef(XX) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(XX) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      Ge() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(XX) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aX.b;
        return (0, nX.WithinEpsilon)(this.r, XX.r, RX) && (0, nX.WithinEpsilon)(this.g, XX.g, RX) && (0, nX.WithinEpsilon)(this.b, XX.b, RX) && (0, nX.WithinEpsilon)(this.a, XX.a, RX)
      }
      coX(XX, RX, CX, fX) {
        return this.r === XX && this.g === RX && this.b === CX && this.a === fX
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let XX = 255 * this.r | 0;
        return XX = 397 * XX ^ 255 * this.g, XX = 397 * XX ^ 255 * this.b, XX = 397 * XX ^ 255 * this.a, XX
      }
      clone() {
        return (new hX).YV(this)
      }
      YV(XX) {
        return this.r = XX.r, this.g = XX.g, this.b = XX.b, this.a = XX.a, this
      }
      LXX(XX, RX, CX, fX) {
        return this.r = XX, this.g = RX, this.b = CX, this.a = fX, this
      }
      set(XX, RX, CX, fX) {
        return this.LXX(XX, RX, CX, fX)
      }
      v_(XX) {
        return this.r = this.g = this.b = this.a = XX, this
      }
      toHexString() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = Math.round(255 * this.r),
          CX = Math.round(255 * this.g),
          fX = Math.round(255 * this.b);
        if (XX) return "#" + (0, nX.ToHex)(RX) + (0, nX.ToHex)(CX) + (0, nX.ToHex)(fX);
        const aX = Math.round(255 * this.a);
        return "#" + (0, nX.ToHex)(RX) + (0, nX.ToHex)(CX) + (0, nX.ToHex)(fX) + (0, nX.ToHex)(aX)
      }
      fromHexString(XX) {
        return "#" !== XX.substring(0, 1) || 9 !== XX.length && 7 !== XX.length || (this.r = parseInt(XX.substring(1, 3), 16) / 255, this.g = parseInt(XX.substring(3, 5), 16) / 255, this.b = parseInt(XX.substring(5, 7), 16) / 255, 9 === XX.length && (this.a = parseInt(XX.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = new hX;
        return this.toLinearSpaceToRef(RX, XX), RX
      }
      toLinearSpaceToRef(XX) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (XX.r = iX(this.r), XX.g = iX(this.g), XX.b = iX(this.b)) : (XX.r = oX(this.r), XX.g = oX(this.g), XX.b = oX(this.b)), XX.a = this.a, this
      }
      toGammaSpace() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RX = new hX;
        return this.toGammaSpaceToRef(RX, XX), RX
      }
      toGammaSpaceToRef(XX) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (XX.r = cX(this.r), XX.g = cX(this.g), XX.b = cX(this.b)) : (XX.r = LX(this.r), XX.g = LX(this.g), XX.b = LX(this.b)), XX.a = this.a, this
      }
      static FromHexString(XX) {
        return "#" !== XX.substring(0, 1) || 9 !== XX.length && 7 !== XX.length ? new hX(0, 0, 0, 0) : new hX(0, 0, 0, 1).fromHexString(XX)
      }
      static Lerp(XX, RX, CX) {
        return hX.LerpToRef(XX, RX, CX, new hX)
      }
      static LerpToRef(XX, RX, CX, fX) {
        return fX.r = XX.r + (RX.r - XX.r) * CX, fX.g = XX.g + (RX.g - XX.g) * CX, fX.b = XX.b + (RX.b - XX.b) * CX, fX.a = XX.a + (RX.a - XX.a) * CX, fX
      }
      static Hermite(XX, RX, CX, fX, aX) {
        const nX = aX * aX,
          AX = aX * nX,
          oX = 2 * AX - 3 * nX + 1,
          iX = -2 * AX + 3 * nX,
          LX = AX - 2 * nX + aX,
          cX = AX - nX,
          dX = XX.r * oX + CX.r * iX + RX.r * LX + fX.r * cX,
          PX = XX.g * oX + CX.g * iX + RX.g * LX + fX.g * cX,
          GX = XX.b * oX + CX.b * iX + RX.b * LX + fX.b * cX,
          NX = XX.a * oX + CX.a * iX + RX.a * LX + fX.a * cX;
        return new hX(dX, PX, GX, NX)
      }
      static Hermite1stDerivative(XX, RX, CX, fX, aX) {
        const nX = new hX;
        return this.Hermite1stDerivativeToRef(XX, RX, CX, fX, aX, nX), nX
      }
      static Hermite1stDerivativeToRef(XX, RX, CX, fX, aX, nX) {
        const AX = aX * aX;
        nX.r = 6 * (AX - aX) * XX.r + (3 * AX - 4 * aX + 1) * RX.r + 6 * (-AX + aX) * CX.r + (3 * AX - 2 * aX) * fX.r, nX.g = 6 * (AX - aX) * XX.g + (3 * AX - 4 * aX + 1) * RX.g + 6 * (-AX + aX) * CX.g + (3 * AX - 2 * aX) * fX.g, nX.b = 6 * (AX - aX) * XX.b + (3 * AX - 4 * aX + 1) * RX.b + 6 * (-AX + aX) * CX.b + (3 * AX - 2 * aX) * fX.b, nX.a = 6 * (AX - aX) * XX.a + (3 * AX - 4 * aX + 1) * RX.a + 6 * (-AX + aX) * CX.a + (3 * AX - 2 * aX) * fX.a
      }
      static FromColor3(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new hX(XX.r, XX.g, XX.b, RX)
      }
      static FromArray(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new hX(XX[RX], XX[RX + 1], XX[RX + 2], XX[RX + 3])
      }
      static FromArrayToRef(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          CX = arguments.length > 2 ? arguments[2] : void 0;
        CX.r = XX[RX], CX.g = XX[RX + 1], CX.b = XX[RX + 2], CX.a = XX[RX + 3]
      }
      static FromInts(XX, RX, CX, fX) {
        return new hX(XX / 255, RX / 255, CX / 255, fX / 255)
      }
      static CheckColors4(XX, RX) {
        if (XX.length === 3 * RX) {
          const RX = [];
          for (let CX = 0; CX < XX.length; CX += 3) {
            const fX = CX / 3 * 4;
            RX[fX] = XX[CX], RX[fX + 1] = XX[CX + 1], RX[fX + 2] = XX[CX + 2], RX[fX + 3] = 1
          }
          return RX
        }
        return XX
      }
    }
    hX._V8PerformanceHack = new hX(.5, .5, .5, .5);
    class PX {}
    PX.Color3 = (0, fX.d)(3, dX.Black), PX.Color4 = (0, fX.d)(3, (() => new hX(0, 0, 0, 0)));
    let GX = !1;

    function NX() {
      GX || (GX = !0, Object.defineProperties(dX.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(hX.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, AX.f)("BABYLON.Color3", dX), (0, AX.f)("BABYLON.Color4", hX))
    }
  },
  38552: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => nX,
      d: () => fX,
      f: () => aX
    });
    const fX = 1 / 2.2,
      aX = 2.2;
    Math.sqrt(5);
    let nX = .001
  },
  38584: (XX, RX, CX) => {
    function fX(XX) {
      return parseInt(XX.toString().replace(/\W/g, ""))
    }

    function aX(XX, RX) {
      let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(XX - RX) <= CX
    }

    function nX(XX, RX, CX) {
      let fX = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return XX < RX - fX || XX > CX + fX
    }

    function AX(XX, RX) {
      return XX === RX ? XX : Math.random() * (RX - XX) + XX
    }

    function oX(XX, RX, CX) {
      return XX + (RX - XX) * CX
    }

    function iX(XX, RX, CX) {
      let fX = eX(RX - XX, 360);
      return fX > 180 && (fX -= 360), XX + fX * hX(CX)
    }

    function LX(XX, RX, CX) {
      let fX;
      return fX = XX != RX ? hX((CX - XX) / (RX - XX)) : 0, fX
    }

    function cX(XX, RX, CX, fX, aX) {
      const nX = aX * aX,
        AX = aX * nX;
      return XX * (2 * AX - 3 * nX + 1) + CX * (-2 * AX + 3 * nX) + RX * (AX - 2 * nX + aX) + fX * (AX - nX)
    }

    function dX(XX, RX, CX, fX, aX) {
      const nX = aX * aX;
      return 6 * (nX - aX) * XX + (3 * nX - 4 * aX + 1) * RX + 6 * (-nX + aX) * CX + (3 * nX - 2 * aX) * fX
    }

    function hX(XX) {
      let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(CX, Math.max(RX, XX))
    }

    function PX(XX) {
      return XX -= 2 * Math.PI * Math.floor((XX + Math.PI) / (2 * Math.PI))
    }

    function GX(XX) {
      const RX = XX.toString(16);
      return XX <= 15 ? ("0" + RX).toUpperCase() : RX.toUpperCase()
    }

    function NX(XX) {
      if (Math.log2) return Math.floor(Math.log2(XX));
      if (XX < 0) return NaN;
      if (0 === XX) return -1 / 0;
      let RX = 0;
      if (XX < 1) {
        for (; XX < 1;) RX++, XX *= 2;
        RX = -RX
      } else if (XX > 1)
        for (; XX > 1;) RX++, XX = Math.floor(XX / 2);
      return RX
    }

    function eX(XX, RX) {
      return XX - Math.floor(XX / RX) * RX
    }

    function bX(XX, RX, CX) {
      return (XX - RX) / (CX - RX)
    }

    function QX(XX, RX, CX) {
      return XX * (CX - RX) + RX
    }

    function TX(XX, RX) {
      let CX = eX(RX - XX, 360);
      return CX > 180 && (CX -= 360), CX
    }

    function uX(XX, RX) {
      const CX = eX(XX, 2 * RX);
      return RX - Math.abs(CX - RX)
    }

    function jX(XX, RX, CX) {
      let fX = hX(CX);
      return fX = -2 * fX * fX * fX + 3 * fX * fX, RX * fX + XX * (1 - fX)
    }

    function SX(XX, RX, CX) {
      let fX;
      return fX = Math.abs(RX - XX) <= CX ? RX : XX + Math.sign(RX - XX) * CX, fX
    }

    function zX(XX, RX, CX) {
      const fX = TX(XX, RX);
      let aX;
      return aX = -CX < fX && fX < CX ? RX : SX(XX, RX = XX + fX, CX), aX
    }

    function WX(XX, RX, CX) {
      return (XX - RX) / (CX - RX)
    }

    function ZX(XX, RX, CX) {
      return (CX - RX) * XX + RX
    }

    function JX(XX, RX) {
      const CX = XX % RX;
      return 0 === CX ? RX : JX(RX, CX)
    }
    CX.r(RX), CX.d(RX, {
      Clamp: () => hX,
      DeltaAngle: () => TX,
      Denormalize: () => QX,
      ExtractAsInt: () => fX,
      Hermite: () => cX,
      Hermite1stDerivative: () => dX,
      HighestCommonFactor: () => JX,
      ILog2: () => NX,
      InverseLerp: () => LX,
      Lerp: () => oX,
      LerpAngle: () => iX,
      MoveTowards: () => SX,
      MoveTowardsAngle: () => zX,
      Normalize: () => bX,
      NormalizeRadians: () => PX,
      OutsideRange: () => nX,
      PercentToRange: () => ZX,
      PingPong: () => uX,
      RandomRange: () => AX,
      RangeToPercent: () => WX,
      Repeat: () => eX,
      SmoothStep: () => jX,
      ToHex: () => GX,
      WithinEpsilon: () => aX
    })
  },
  38561: (XX, RX, CX) => {
    function fX(XX, RX) {
      const CX = [];
      for (let fX = 0; fX < XX; ++fX) CX.push(RX());
      return CX
    }

    function aX(XX, RX) {
      return fX(XX, RX)
    }
    CX.d(RX, {
      d: () => fX,
      g: () => aX,
      k: () => AX
    });
    const nX = ["push", "splice", "pop", "shift", "unshift"];

    function AX(XX, RX) {
      const CX = nX.map((CX => function(XX, RX, CX) {
        const fX = XX[RX];
        if ("function" !== typeof fX) return null;
        const aX = function() {
          const fX = XX.length,
            nX = aX.previous.apply(XX, arguments);
          return CX(RX, fX), nX
        };
        return fX.next = aX, aX.previous = fX, XX[RX] = aX, () => {
          const CX = aX.previous;
          if (!CX) return;
          const fX = aX.next;
          fX ? (CX.next = fX, fX.previous = CX) : (CX.next = void 0, XX[RX] = CX), aX.next = void 0, aX.previous = void 0
        }
      }(XX, CX, RX)));
      return () => {
        for (const XX of CX) XX?.()
      }
    }
  },
  38593: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      f: () => aX
    });
    const fX = {};

    function aX(XX, RX) {
      fX[XX] = RX
    }

    function nX(XX) {
      return fX[XX]
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);