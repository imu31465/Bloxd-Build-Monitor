export const id = 305;
export const ids = [305];
export const modules = {
  41365: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => rN,
      f: () => dN,
      h: () => jN,
      l: () => LN
    });
    var tN = eN(41267),
      ON = eN(41263),
      VN = eN(41289),
      uN = eN(41304);

    function KN(NN) {
      return Math.pow(NN, ON.k)
    }

    function HN(NN) {
      return NN <= .04045 ? .0773993808 * NN : Math.pow(.947867299 * (NN + .055), 2.4)
    }

    function FN(NN) {
      return Math.pow(NN, ON.h)
    }

    function fN(NN) {
      return NN <= .0031308 ? 12.92 * NN : 1.055 * Math.pow(NN, .41666) - .055
    }
    class rN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = NN, this.g = nN, this.b = eN
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let NN = 255 * this.r | 0;
        return NN = 397 * NN ^ 255 * this.g, NN = 397 * NN ^ 255 * this.b, NN
      }
      toArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return NN[nN] = this.r, NN[nN + 1] = this.g, NN[nN + 2] = this.b, this
      }
      Br(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return rN.FromArrayToRef(NN, nN, this), this
      }
      toColor4() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new dN(this.r, this.g, this.b, NN)
      }
      muN() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(NN) {
        return new rN(this.r * NN.r, this.g * NN.g, this.b * NN.b)
      }
      multiplyToRef(NN, nN) {
        return nN.r = this.r * NN.r, nN.g = this.g * NN.g, nN.b = this.b * NN.b, nN
      }
      multiplyInPlace(NN) {
        return this.r *= NN.r, this.g *= NN.g, this.b *= NN.b, this
      }
      multiplyByFloats(NN, nN, eN) {
        return new rN(this.r * NN, this.g * nN, this.b * eN)
      }
      divide(NN) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(NN, nN) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(NN) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(NN) {
        return this.minimizeInPlaceFromFloats(NN.r, NN.g, NN.b)
      }
      maximizeInPlace(NN) {
        return this.maximizeInPlaceFromFloats(NN.r, NN.g, NN.b)
      }
      minimizeInPlaceFromFloats(NN, nN, eN) {
        return this.r = Math.min(NN, this.r), this.g = Math.min(nN, this.g), this.b = Math.min(eN, this.b), this
      }
      maximizeInPlaceFromFloats(NN, nN, eN) {
        return this.r = Math.max(NN, this.r), this.g = Math.max(nN, this.g), this.b = Math.max(eN, this.b), this
      }
      floorToRef(NN) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(NN) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(NN) {
        return NN && this.r === NN.r && this.g === NN.g && this.b === NN.b
      }
      equalsFloats(NN, nN, eN) {
        return this.RfN(NN, nN, eN)
      }
      RfN(NN, nN, eN) {
        return this.r === NN && this.g === nN && this.b === eN
      }
      equalsWithEpsilon(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ON.e;
        return (0, VN.WithinEpsilon)(this.r, NN.r, nN) && (0, VN.WithinEpsilon)(this.g, NN.g, nN) && (0, VN.WithinEpsilon)(this.b, NN.b, nN)
      }
      TT() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(NN) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(NN) {
        return new rN(this.r * NN, this.g * NN, this.b * NN)
      }
      scaleInPlace(NN) {
        return this.r *= NN, this.g *= NN, this.b *= NN, this
      }
      scaleToRef(NN, nN) {
        return nN.r = this.r * NN, nN.g = this.g * NN, nN.b = this.b * NN, nN
      }
      scaleAndAddToRef(NN, nN) {
        return nN.r += this.r * NN, nN.g += this.g * NN, nN.b += this.b * NN, nN
      }
      clampToRef() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        return eN.r = (0, VN.Clamp)(this.r, NN, nN), eN.g = (0, VN.Clamp)(this.g, NN, nN), eN.b = (0, VN.Clamp)(this.b, NN, nN), eN
      }
      add(NN) {
        return new rN(this.r + NN.r, this.g + NN.g, this.b + NN.b)
      }
      addInPlace(NN) {
        return this.r += NN.r, this.g += NN.g, this.b += NN.b, this
      }
      addInPlaceFromFloats(NN, nN, eN) {
        return this.r += NN, this.g += nN, this.b += eN, this
      }
      addToRef(NN, nN) {
        return nN.r = this.r + NN.r, nN.g = this.g + NN.g, nN.b = this.b + NN.b, nN
      }
      subtract(NN) {
        return new rN(this.r - NN.r, this.g - NN.g, this.b - NN.b)
      }
      subtractToRef(NN, nN) {
        return nN.r = this.r - NN.r, nN.g = this.g - NN.g, nN.b = this.b - NN.b, nN
      }
      IFN(NN) {
        return this.r -= NN.r, this.g -= NN.g, this.b -= NN.b, this
      }
      subtractFromFloats(NN, nN, eN) {
        return new rN(this.r - NN, this.g - nN, this.b - eN)
      }
      subtractFromFloatsToRef(NN, nN, eN, tN) {
        return tN.r = this.r - NN, tN.g = this.g - nN, tN.b = this.b - eN, tN
      }
      clone() {
        return new rN(this.r, this.g, this.b)
      }
      bS(NN) {
        return this.r = NN.r, this.g = NN.g, this.b = NN.b, this
      }
      RtN(NN, nN, eN) {
        return this.r = NN, this.g = nN, this.b = eN, this
      }
      set(NN, nN, eN) {
        return this.RtN(NN, nN, eN)
      }
      QeN(NN) {
        return this.r = this.g = this.b = NN, this
      }
      toHexString() {
        const NN = Math.round(255 * this.r),
          nN = Math.round(255 * this.g),
          eN = Math.round(255 * this.b);
        return "#" + (0, VN.ToHex)(NN) + (0, VN.ToHex)(nN) + (0, VN.ToHex)(eN)
      }
      fromHexString(NN) {
        return "#" !== NN.substring(0, 1) || 7 !== NN.length || (this.r = parseInt(NN.substring(1, 3), 16) / 255, this.g = parseInt(NN.substring(3, 5), 16) / 255, this.b = parseInt(NN.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new rN)
      }
      toHSVToRef(NN) {
        const nN = this.r,
          eN = this.g,
          tN = this.b,
          ON = Math.max(nN, eN, tN),
          VN = Math.min(nN, eN, tN);
        let uN = 0,
          KN = 0;
        const HN = ON,
          FN = ON - VN;
        return 0 !== ON && (KN = FN / ON), ON != VN && (ON == nN ? (uN = (eN - tN) / FN, eN < tN && (uN += 6)) : ON == eN ? uN = (tN - nN) / FN + 2 : ON == tN && (uN = (nN - eN) / FN + 4), uN *= 60), NN.r = uN, NN.g = KN, NN.b = HN, NN
      }
      toLinearSpace() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = new rN;
        return this.toLinearSpaceToRef(nN, NN), nN
      }
      toLinearSpaceToRef(NN) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (NN.r = HN(this.r), NN.g = HN(this.g), NN.b = HN(this.b)) : (NN.r = KN(this.r), NN.g = KN(this.g), NN.b = KN(this.b)), this
      }
      toGammaSpace() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = new rN;
        return this.toGammaSpaceToRef(nN, NN), nN
      }
      toGammaSpaceToRef(NN) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (NN.r = fN(this.r), NN.g = fN(this.g), NN.b = fN(this.b)) : (NN.r = FN(this.r), NN.g = FN(this.g), NN.b = FN(this.b)), this
      }
      static HSVtoRGBToRef(NN, nN, eN, tN) {
        const ON = eN * nN,
          VN = NN / 60,
          uN = ON * (1 - Math.abs(VN % 2 - 1));
        let KN = 0,
          HN = 0,
          FN = 0;
        VN >= 0 && VN <= 1 ? (KN = ON, HN = uN) : VN >= 1 && VN <= 2 ? (KN = uN, HN = ON) : VN >= 2 && VN <= 3 ? (HN = ON, FN = uN) : VN >= 3 && VN <= 4 ? (HN = uN, FN = ON) : VN >= 4 && VN <= 5 ? (KN = uN, FN = ON) : VN >= 5 && VN <= 6 && (KN = ON, FN = uN);
        const fN = eN - ON;
        return tN.r = KN + fN, tN.g = HN + fN, tN.b = FN + fN, tN
      }
      static FromHSV(NN, nN, eN) {
        const tN = new rN(0, 0, 0);
        return rN.HSVtoRGBToRef(NN, nN, eN, tN), tN
      }
      static FromHexString(NN) {
        return new rN(0, 0, 0).fromHexString(NN)
      }
      static FromArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new rN(NN[nN], NN[nN + 1], NN[nN + 2])
      }
      static FromArrayToRef(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        eN.r = NN[nN], eN.g = NN[nN + 1], eN.b = NN[nN + 2]
      }
      static FromInts(NN, nN, eN) {
        return new rN(NN / 255, nN / 255, eN / 255)
      }
      static Lerp(NN, nN, eN) {
        const tN = new rN(0, 0, 0);
        return rN.LerpToRef(NN, nN, eN, tN), tN
      }
      static LerpToRef(NN, nN, eN, tN) {
        tN.r = NN.r + (nN.r - NN.r) * eN, tN.g = NN.g + (nN.g - NN.g) * eN, tN.b = NN.b + (nN.b - NN.b) * eN
      }
      static Hermite(NN, nN, eN, tN, ON) {
        const VN = ON * ON,
          uN = ON * VN,
          KN = 2 * uN - 3 * VN + 1,
          HN = -2 * uN + 3 * VN,
          FN = uN - 2 * VN + ON,
          fN = uN - VN,
          dN = NN.r * KN + eN.r * HN + nN.r * FN + tN.r * fN,
          LN = NN.g * KN + eN.g * HN + nN.g * FN + tN.g * fN,
          BN = NN.b * KN + eN.b * HN + nN.b * FN + tN.b * fN;
        return new rN(dN, LN, BN)
      }
      static Hermite1stDerivative(NN, nN, eN, tN, ON) {
        const VN = rN.Black();
        return this.Hermite1stDerivativeToRef(NN, nN, eN, tN, ON, VN), VN
      }
      static Hermite1stDerivativeToRef(NN, nN, eN, tN, ON, VN) {
        const uN = ON * ON;
        VN.r = 6 * (uN - ON) * NN.r + (3 * uN - 4 * ON + 1) * nN.r + 6 * (-uN + ON) * eN.r + (3 * uN - 2 * ON) * tN.r, VN.g = 6 * (uN - ON) * NN.g + (3 * uN - 4 * ON + 1) * nN.g + 6 * (-uN + ON) * eN.g + (3 * uN - 2 * ON) * tN.g, VN.b = 6 * (uN - ON) * NN.b + (3 * uN - 4 * ON + 1) * nN.b + 6 * (-uN + ON) * eN.b + (3 * uN - 2 * ON) * tN.b
      }
      static Red() {
        return new rN(1, 0, 0)
      }
      static Green() {
        return new rN(0, 1, 0)
      }
      static Blue() {
        return new rN(0, 0, 1)
      }
      static Black() {
        return new rN(0, 0, 0)
      }
      static get BlackReadOnly() {
        return rN._BlackReadOnly
      }
      static White() {
        return new rN(1, 1, 1)
      }
      static Purple() {
        return new rN(.5, 0, .5)
      }
      static Magenta() {
        return new rN(1, 0, 1)
      }
      static Yellow() {
        return new rN(1, 1, 0)
      }
      static Gray() {
        return new rN(.5, .5, .5)
      }
      static Teal() {
        return new rN(0, 1, 1)
      }
      static Random() {
        return new rN(Math.random(), Math.random(), Math.random())
      }
    }
    rN._V8PerformanceHack = new rN(.5, .5, .5), rN._BlackReadOnly = rN.Black();
    class dN {
      constructor() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = NN, this.g = nN, this.b = eN, this.a = tN
      }
      muN() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return NN[nN] = this.r, NN[nN + 1] = this.g, NN[nN + 2] = this.b, NN[nN + 3] = this.a, this
      }
      Br(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = NN[nN], this.g = NN[nN + 1], this.b = NN[nN + 2], this.a = NN[nN + 3], this
      }
      equals(NN) {
        return NN && this.r === NN.r && this.g === NN.g && this.b === NN.b && this.a === NN.a
      }
      add(NN) {
        return new dN(this.r + NN.r, this.g + NN.g, this.b + NN.b, this.a + NN.a)
      }
      addToRef(NN, nN) {
        return nN.r = this.r + NN.r, nN.g = this.g + NN.g, nN.b = this.b + NN.b, nN.a = this.a + NN.a, nN
      }
      addInPlace(NN) {
        return this.r += NN.r, this.g += NN.g, this.b += NN.b, this.a += NN.a, this
      }
      addInPlaceFromFloats(NN, nN, eN, tN) {
        return this.r += NN, this.g += nN, this.b += eN, this.a += tN, this
      }
      subtract(NN) {
        return new dN(this.r - NN.r, this.g - NN.g, this.b - NN.b, this.a - NN.a)
      }
      subtractToRef(NN, nN) {
        return nN.r = this.r - NN.r, nN.g = this.g - NN.g, nN.b = this.b - NN.b, nN.a = this.a - NN.a, nN
      }
      IFN(NN) {
        return this.r -= NN.r, this.g -= NN.g, this.b -= NN.b, this.a -= NN.a, this
      }
      subtractFromFloats(NN, nN, eN, tN) {
        return new dN(this.r - NN, this.g - nN, this.b - eN, this.a - tN)
      }
      subtractFromFloatsToRef(NN, nN, eN, tN, ON) {
        return ON.r = this.r - NN, ON.g = this.g - nN, ON.b = this.b - eN, ON.a = this.a - tN, ON
      }
      scale(NN) {
        return new dN(this.r * NN, this.g * NN, this.b * NN, this.a * NN)
      }
      scaleInPlace(NN) {
        return this.r *= NN, this.g *= NN, this.b *= NN, this.a *= NN, this
      }
      scaleToRef(NN, nN) {
        return nN.r = this.r * NN, nN.g = this.g * NN, nN.b = this.b * NN, nN.a = this.a * NN, nN
      }
      scaleAndAddToRef(NN, nN) {
        return nN.r += this.r * NN, nN.g += this.g * NN, nN.b += this.b * NN, nN.a += this.a * NN, nN
      }
      clampToRef() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        return eN.r = (0, VN.Clamp)(this.r, NN, nN), eN.g = (0, VN.Clamp)(this.g, NN, nN), eN.b = (0, VN.Clamp)(this.b, NN, nN), eN.a = (0, VN.Clamp)(this.a, NN, nN), eN
      }
      multiply(NN) {
        return new dN(this.r * NN.r, this.g * NN.g, this.b * NN.b, this.a * NN.a)
      }
      multiplyToRef(NN, nN) {
        return nN.r = this.r * NN.r, nN.g = this.g * NN.g, nN.b = this.b * NN.b, nN.a = this.a * NN.a, nN
      }
      multiplyInPlace(NN) {
        return this.r *= NN.r, this.g *= NN.g, this.b *= NN.b, this.a *= NN.a, this
      }
      multiplyByFloats(NN, nN, eN, tN) {
        return new dN(this.r * NN, this.g * nN, this.b * eN, this.a * tN)
      }
      divide(NN) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(NN, nN) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(NN) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(NN) {
        return this.r = Math.min(this.r, NN.r), this.g = Math.min(this.g, NN.g), this.b = Math.min(this.b, NN.b), this.a = Math.min(this.a, NN.a), this
      }
      maximizeInPlace(NN) {
        return this.r = Math.max(this.r, NN.r), this.g = Math.max(this.g, NN.g), this.b = Math.max(this.b, NN.b), this.a = Math.max(this.a, NN.a), this
      }
      minimizeInPlaceFromFloats(NN, nN, eN, tN) {
        return this.r = Math.min(NN, this.r), this.g = Math.min(nN, this.g), this.b = Math.min(eN, this.b), this.a = Math.min(tN, this.a), this
      }
      maximizeInPlaceFromFloats(NN, nN, eN, tN) {
        return this.r = Math.max(NN, this.r), this.g = Math.max(nN, this.g), this.b = Math.max(eN, this.b), this.a = Math.max(tN, this.a), this
      }
      floorToRef(NN) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(NN) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      TT() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(NN) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ON.e;
        return (0, VN.WithinEpsilon)(this.r, NN.r, nN) && (0, VN.WithinEpsilon)(this.g, NN.g, nN) && (0, VN.WithinEpsilon)(this.b, NN.b, nN) && (0, VN.WithinEpsilon)(this.a, NN.a, nN)
      }
      RfN(NN, nN, eN, tN) {
        return this.r === NN && this.g === nN && this.b === eN && this.a === tN
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let NN = 255 * this.r | 0;
        return NN = 397 * NN ^ 255 * this.g, NN = 397 * NN ^ 255 * this.b, NN = 397 * NN ^ 255 * this.a, NN
      }
      clone() {
        return (new dN).bS(this)
      }
      bS(NN) {
        return this.r = NN.r, this.g = NN.g, this.b = NN.b, this.a = NN.a, this
      }
      RtN(NN, nN, eN, tN) {
        return this.r = NN, this.g = nN, this.b = eN, this.a = tN, this
      }
      set(NN, nN, eN, tN) {
        return this.RtN(NN, nN, eN, tN)
      }
      QeN(NN) {
        return this.r = this.g = this.b = this.a = NN, this
      }
      toHexString() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = Math.round(255 * this.r),
          eN = Math.round(255 * this.g),
          tN = Math.round(255 * this.b);
        if (NN) return "#" + (0, VN.ToHex)(nN) + (0, VN.ToHex)(eN) + (0, VN.ToHex)(tN);
        const ON = Math.round(255 * this.a);
        return "#" + (0, VN.ToHex)(nN) + (0, VN.ToHex)(eN) + (0, VN.ToHex)(tN) + (0, VN.ToHex)(ON)
      }
      fromHexString(NN) {
        return "#" !== NN.substring(0, 1) || 9 !== NN.length && 7 !== NN.length || (this.r = parseInt(NN.substring(1, 3), 16) / 255, this.g = parseInt(NN.substring(3, 5), 16) / 255, this.b = parseInt(NN.substring(5, 7), 16) / 255, 9 === NN.length && (this.a = parseInt(NN.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = new dN;
        return this.toLinearSpaceToRef(nN, NN), nN
      }
      toLinearSpaceToRef(NN) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (NN.r = HN(this.r), NN.g = HN(this.g), NN.b = HN(this.b)) : (NN.r = KN(this.r), NN.g = KN(this.g), NN.b = KN(this.b)), NN.a = this.a, this
      }
      toGammaSpace() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const nN = new dN;
        return this.toGammaSpaceToRef(nN, NN), nN
      }
      toGammaSpaceToRef(NN) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (NN.r = fN(this.r), NN.g = fN(this.g), NN.b = fN(this.b)) : (NN.r = FN(this.r), NN.g = FN(this.g), NN.b = FN(this.b)), NN.a = this.a, this
      }
      static FromHexString(NN) {
        return "#" !== NN.substring(0, 1) || 9 !== NN.length && 7 !== NN.length ? new dN(0, 0, 0, 0) : new dN(0, 0, 0, 1).fromHexString(NN)
      }
      static Lerp(NN, nN, eN) {
        return dN.LerpToRef(NN, nN, eN, new dN)
      }
      static LerpToRef(NN, nN, eN, tN) {
        return tN.r = NN.r + (nN.r - NN.r) * eN, tN.g = NN.g + (nN.g - NN.g) * eN, tN.b = NN.b + (nN.b - NN.b) * eN, tN.a = NN.a + (nN.a - NN.a) * eN, tN
      }
      static Hermite(NN, nN, eN, tN, ON) {
        const VN = ON * ON,
          uN = ON * VN,
          KN = 2 * uN - 3 * VN + 1,
          HN = -2 * uN + 3 * VN,
          FN = uN - 2 * VN + ON,
          fN = uN - VN,
          rN = NN.r * KN + eN.r * HN + nN.r * FN + tN.r * fN,
          LN = NN.g * KN + eN.g * HN + nN.g * FN + tN.g * fN,
          BN = NN.b * KN + eN.b * HN + nN.b * FN + tN.b * fN,
          jN = NN.a * KN + eN.a * HN + nN.a * FN + tN.a * fN;
        return new dN(rN, LN, BN, jN)
      }
      static Hermite1stDerivative(NN, nN, eN, tN, ON) {
        const VN = new dN;
        return this.Hermite1stDerivativeToRef(NN, nN, eN, tN, ON, VN), VN
      }
      static Hermite1stDerivativeToRef(NN, nN, eN, tN, ON, VN) {
        const uN = ON * ON;
        VN.r = 6 * (uN - ON) * NN.r + (3 * uN - 4 * ON + 1) * nN.r + 6 * (-uN + ON) * eN.r + (3 * uN - 2 * ON) * tN.r, VN.g = 6 * (uN - ON) * NN.g + (3 * uN - 4 * ON + 1) * nN.g + 6 * (-uN + ON) * eN.g + (3 * uN - 2 * ON) * tN.g, VN.b = 6 * (uN - ON) * NN.b + (3 * uN - 4 * ON + 1) * nN.b + 6 * (-uN + ON) * eN.b + (3 * uN - 2 * ON) * tN.b, VN.a = 6 * (uN - ON) * NN.a + (3 * uN - 4 * ON + 1) * nN.a + 6 * (-uN + ON) * eN.a + (3 * uN - 2 * ON) * tN.a
      }
      static FromColor3(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new dN(NN.r, NN.g, NN.b, nN)
      }
      static FromArray(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new dN(NN[nN], NN[nN + 1], NN[nN + 2], NN[nN + 3])
      }
      static FromArrayToRef(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          eN = arguments.length > 2 ? arguments[2] : void 0;
        eN.r = NN[nN], eN.g = NN[nN + 1], eN.b = NN[nN + 2], eN.a = NN[nN + 3]
      }
      static FromInts(NN, nN, eN, tN) {
        return new dN(NN / 255, nN / 255, eN / 255, tN / 255)
      }
      static CheckColors4(NN, nN) {
        if (NN.length === 3 * nN) {
          const nN = [];
          for (let eN = 0; eN < NN.length; eN += 3) {
            const tN = eN / 3 * 4;
            nN[tN] = NN[eN], nN[tN + 1] = NN[eN + 1], nN[tN + 2] = NN[eN + 2], nN[tN + 3] = 1
          }
          return nN
        }
        return NN
      }
    }
    dN._V8PerformanceHack = new dN(.5, .5, .5, .5);
    class LN {}
    LN.Color3 = (0, tN.e)(3, rN.Black), LN.Color4 = (0, tN.e)(3, (() => new dN(0, 0, 0, 0)));
    let BN = !1;

    function jN() {
      BN || (BN = !0, Object.defineProperties(rN.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(dN.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, uN.e)("BABYLON.Color3", rN), (0, uN.e)("BABYLON.Color4", dN))
    }
  },
  41263: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN,
      h: () => tN,
      k: () => ON
    });
    const tN = 1 / 2.2,
      ON = 2.2;
    Math.sqrt(5);
    let VN = .001
  },
  41289: (NN, nN, eN) => {
    function tN(NN) {
      return parseInt(NN.toString().replace(/\W/g, ""))
    }

    function ON(NN, nN) {
      let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(NN - nN) <= eN
    }

    function VN(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return NN < nN - tN || NN > eN + tN
    }

    function uN(NN, nN) {
      return NN === nN ? NN : Math.random() * (nN - NN) + NN
    }

    function KN(NN, nN, eN) {
      return NN + (nN - NN) * eN
    }

    function HN(NN, nN, eN) {
      let tN = TN(nN - NN, 360);
      return tN > 180 && (tN -= 360), NN + tN * dN(eN)
    }

    function FN(NN, nN, eN) {
      let tN;
      return tN = NN != nN ? dN((eN - NN) / (nN - NN)) : 0, tN
    }

    function fN(NN, nN, eN, tN, ON) {
      const VN = ON * ON,
        uN = ON * VN;
      return NN * (2 * uN - 3 * VN + 1) + eN * (-2 * uN + 3 * VN) + nN * (uN - 2 * VN + ON) + tN * (uN - VN)
    }

    function rN(NN, nN, eN, tN, ON) {
      const VN = ON * ON;
      return 6 * (VN - ON) * NN + (3 * VN - 4 * ON + 1) * nN + 6 * (-VN + ON) * eN + (3 * VN - 2 * ON) * tN
    }

    function dN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(eN, Math.max(nN, NN))
    }

    function LN(NN) {
      return NN -= 2 * Math.PI * Math.floor((NN + Math.PI) / (2 * Math.PI))
    }

    function BN(NN) {
      const nN = NN.toString(16);
      return NN <= 15 ? ("0" + nN).toUpperCase() : nN.toUpperCase()
    }

    function jN(NN) {
      if (Math.log2) return Math.floor(Math.log2(NN));
      if (NN < 0) return NaN;
      if (0 === NN) return -1 / 0;
      let nN = 0;
      if (NN < 1) {
        for (; NN < 1;) nN++, NN *= 2;
        nN = -nN
      } else if (NN > 1)
        for (; NN > 1;) nN++, NN = Math.floor(NN / 2);
      return nN
    }

    function TN(NN, nN) {
      return NN - Math.floor(NN / nN) * nN
    }

    function hN(NN, nN, eN) {
      return (NN - nN) / (eN - nN)
    }

    function RN(NN, nN, eN) {
      return NN * (eN - nN) + nN
    }

    function XN(NN, nN) {
      let eN = TN(nN - NN, 360);
      return eN > 180 && (eN -= 360), eN
    }

    function YN(NN, nN) {
      const eN = TN(NN, 2 * nN);
      return nN - Math.abs(eN - nN)
    }

    function gN(NN, nN, eN) {
      let tN = dN(eN);
      return tN = -2 * tN * tN * tN + 3 * tN * tN, nN * tN + NN * (1 - tN)
    }

    function JN(NN, nN, eN) {
      let tN;
      return tN = Math.abs(nN - NN) <= eN ? nN : NN + Math.sign(nN - NN) * eN, tN
    }

    function iN(NN, nN, eN) {
      const tN = XN(NN, nN);
      let ON;
      return ON = -eN < tN && tN < eN ? nN : JN(NN, nN = NN + tN, eN), ON
    }

    function wN(NN, nN, eN) {
      return (NN - nN) / (eN - nN)
    }

    function ZN(NN, nN, eN) {
      return (eN - nN) * NN + nN
    }

    function bN(NN, nN) {
      const eN = NN % nN;
      return 0 === eN ? nN : bN(nN, eN)
    }
    eN.r(nN), eN.d(nN, {
      Clamp: () => dN,
      DeltaAngle: () => XN,
      Denormalize: () => RN,
      ExtractAsInt: () => tN,
      Hermite: () => fN,
      Hermite1stDerivative: () => rN,
      HighestCommonFactor: () => bN,
      ILog2: () => jN,
      InverseLerp: () => FN,
      Lerp: () => KN,
      LerpAngle: () => HN,
      MoveTowards: () => JN,
      MoveTowardsAngle: () => iN,
      Normalize: () => hN,
      NormalizeRadians: () => LN,
      OutsideRange: () => VN,
      PercentToRange: () => ZN,
      PingPong: () => YN,
      RandomRange: () => uN,
      RangeToPercent: () => wN,
      Repeat: () => TN,
      SmoothStep: () => gN,
      ToHex: () => BN,
      WithinEpsilon: () => ON
    })
  },
  41267: (NN, nN, eN) => {
    function tN(NN, nN) {
      const eN = [];
      for (let tN = 0; tN < NN; ++tN) eN.push(nN());
      return eN
    }

    function ON(NN, nN) {
      return tN(NN, nN)
    }
    eN.d(nN, {
      e: () => tN,
      i: () => ON,
      l: () => uN
    });
    const VN = ["push", "splice", "pop", "shift", "unshift"];

    function uN(NN, nN) {
      const eN = VN.map((eN => function(NN, nN, eN) {
        const tN = NN[nN];
        if ("function" !== typeof tN) return null;
        const ON = function() {
          const tN = NN.length,
            VN = ON.previous.apply(NN, arguments);
          return eN(nN, tN), VN
        };
        return tN.next = ON, ON.previous = tN, NN[nN] = ON, () => {
          const eN = ON.previous;
          if (!eN) return;
          const tN = ON.next;
          tN ? (eN.next = tN, tN.previous = eN) : (eN.next = void 0, NN[nN] = eN), ON.next = void 0, ON.previous = void 0
        }
      }(NN, eN, nN)));
      return () => {
        for (const NN of eN) NN?.()
      }
    }
  },
  41304: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      e: () => ON
    });
    const tN = {};

    function ON(NN, nN) {
      tN[NN] = nN
    }

    function VN(NN) {
      return tN[NN]
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);