export const id = 299;
export const ids = [299];
export const modules = {
  41088: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => gP,
      g: () => jP,
      h: () => zP,
      i: () => vP
    });
    var AP = RP(40981),
      fP = RP(40976),
      sP = RP(41003),
      SP = RP(41014);

    function GP(PP) {
      return Math.pow(PP, fP.j)
    }

    function lP(PP) {
      return PP <= .04045 ? .0773993808 * PP : Math.pow(.947867299 * (PP + .055), 2.4)
    }

    function wP(PP) {
      return Math.pow(PP, fP.h)
    }

    function IP(PP) {
      return PP <= .0031308 ? 12.92 * PP : 1.055 * Math.pow(PP, .41666) - .055
    }
    class gP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = PP, this.g = JP, this.b = RP
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let PP = 255 * this.r | 0;
        return PP = 397 * PP ^ 255 * this.g, PP = 397 * PP ^ 255 * this.b, PP
      }
      toArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return PP[JP] = this.r, PP[JP + 1] = this.g, PP[JP + 2] = this.b, this
      }
      gg(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return gP.FromArrayToRef(PP, JP, this), this
      }
      toColor4() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new jP(this.r, this.g, this.b, PP)
      }
      sGP() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(PP) {
        return new gP(this.r * PP.r, this.g * PP.g, this.b * PP.b)
      }
      multiplyToRef(PP, JP) {
        return JP.r = this.r * PP.r, JP.g = this.g * PP.g, JP.b = this.b * PP.b, JP
      }
      multiplyInPlace(PP) {
        return this.r *= PP.r, this.g *= PP.g, this.b *= PP.b, this
      }
      multiplyByFloats(PP, JP, RP) {
        return new gP(this.r * PP, this.g * JP, this.b * RP)
      }
      divide(PP) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(PP, JP) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(PP) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(PP) {
        return this.minimizeInPlaceFromFloats(PP.r, PP.g, PP.b)
      }
      maximizeInPlace(PP) {
        return this.maximizeInPlaceFromFloats(PP.r, PP.g, PP.b)
      }
      minimizeInPlaceFromFloats(PP, JP, RP) {
        return this.r = Math.min(PP, this.r), this.g = Math.min(JP, this.g), this.b = Math.min(RP, this.b), this
      }
      maximizeInPlaceFromFloats(PP, JP, RP) {
        return this.r = Math.max(PP, this.r), this.g = Math.max(JP, this.g), this.b = Math.max(RP, this.b), this
      }
      floorToRef(PP) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(PP) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(PP) {
        return PP && this.r === PP.r && this.g === PP.g && this.b === PP.b
      }
      equalsFloats(PP, JP, RP) {
        return this.GgP(PP, JP, RP)
      }
      GgP(PP, JP, RP) {
        return this.r === PP && this.g === JP && this.b === RP
      }
      equalsWithEpsilon(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP.e;
        return (0, sP.WithinEpsilon)(this.r, PP.r, JP) && (0, sP.WithinEpsilon)(this.g, PP.g, JP) && (0, sP.WithinEpsilon)(this.b, PP.b, JP)
      }
      By() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(PP) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(PP) {
        return new gP(this.r * PP, this.g * PP, this.b * PP)
      }
      scaleInPlace(PP) {
        return this.r *= PP, this.g *= PP, this.b *= PP, this
      }
      scaleToRef(PP, JP) {
        return JP.r = this.r * PP, JP.g = this.g * PP, JP.b = this.b * PP, JP
      }
      scaleAndAddToRef(PP, JP) {
        return JP.r += this.r * PP, JP.g += this.g * PP, JP.b += this.b * PP, JP
      }
      clampToRef() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        return RP.r = (0, sP.Clamp)(this.r, PP, JP), RP.g = (0, sP.Clamp)(this.g, PP, JP), RP.b = (0, sP.Clamp)(this.b, PP, JP), RP
      }
      add(PP) {
        return new gP(this.r + PP.r, this.g + PP.g, this.b + PP.b)
      }
      addInPlace(PP) {
        return this.r += PP.r, this.g += PP.g, this.b += PP.b, this
      }
      addInPlaceFromFloats(PP, JP, RP) {
        return this.r += PP, this.g += JP, this.b += RP, this
      }
      addToRef(PP, JP) {
        return JP.r = this.r + PP.r, JP.g = this.g + PP.g, JP.b = this.b + PP.b, JP
      }
      subtract(PP) {
        return new gP(this.r - PP.r, this.g - PP.g, this.b - PP.b)
      }
      subtractToRef(PP, JP) {
        return JP.r = this.r - PP.r, JP.g = this.g - PP.g, JP.b = this.b - PP.b, JP
      }
      DIP(PP) {
        return this.r -= PP.r, this.g -= PP.g, this.b -= PP.b, this
      }
      subtractFromFloats(PP, JP, RP) {
        return new gP(this.r - PP, this.g - JP, this.b - RP)
      }
      subtractFromFloatsToRef(PP, JP, RP, AP) {
        return AP.r = this.r - PP, AP.g = this.g - JP, AP.b = this.b - RP, AP
      }
      clone() {
        return new gP(this.r, this.g, this.b)
      }
      Wk(PP) {
        return this.r = PP.r, this.g = PP.g, this.b = PP.b, this
      }
      nAP(PP, JP, RP) {
        return this.r = PP, this.g = JP, this.b = RP, this
      }
      set(PP, JP, RP) {
        return this.nAP(PP, JP, RP)
      }
      BRP(PP) {
        return this.r = this.g = this.b = PP, this
      }
      toHexString() {
        const PP = Math.round(255 * this.r),
          JP = Math.round(255 * this.g),
          RP = Math.round(255 * this.b);
        return "#" + (0, sP.ToHex)(PP) + (0, sP.ToHex)(JP) + (0, sP.ToHex)(RP)
      }
      fromHexString(PP) {
        return "#" !== PP.substring(0, 1) || 7 !== PP.length || (this.r = parseInt(PP.substring(1, 3), 16) / 255, this.g = parseInt(PP.substring(3, 5), 16) / 255, this.b = parseInt(PP.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new gP)
      }
      toHSVToRef(PP) {
        const JP = this.r,
          RP = this.g,
          AP = this.b,
          fP = Math.max(JP, RP, AP),
          sP = Math.min(JP, RP, AP);
        let SP = 0,
          GP = 0;
        const lP = fP,
          wP = fP - sP;
        return 0 !== fP && (GP = wP / fP), fP != sP && (fP == JP ? (SP = (RP - AP) / wP, RP < AP && (SP += 6)) : fP == RP ? SP = (AP - JP) / wP + 2 : fP == AP && (SP = (JP - RP) / wP + 4), SP *= 60), PP.r = SP, PP.g = GP, PP.b = lP, PP
      }
      toLinearSpace() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = new gP;
        return this.toLinearSpaceToRef(JP, PP), JP
      }
      toLinearSpaceToRef(PP) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (PP.r = lP(this.r), PP.g = lP(this.g), PP.b = lP(this.b)) : (PP.r = GP(this.r), PP.g = GP(this.g), PP.b = GP(this.b)), this
      }
      toGammaSpace() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = new gP;
        return this.toGammaSpaceToRef(JP, PP), JP
      }
      toGammaSpaceToRef(PP) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (PP.r = IP(this.r), PP.g = IP(this.g), PP.b = IP(this.b)) : (PP.r = wP(this.r), PP.g = wP(this.g), PP.b = wP(this.b)), this
      }
      static HSVtoRGBToRef(PP, JP, RP, AP) {
        const fP = RP * JP,
          sP = PP / 60,
          SP = fP * (1 - Math.abs(sP % 2 - 1));
        let GP = 0,
          lP = 0,
          wP = 0;
        sP >= 0 && sP <= 1 ? (GP = fP, lP = SP) : sP >= 1 && sP <= 2 ? (GP = SP, lP = fP) : sP >= 2 && sP <= 3 ? (lP = fP, wP = SP) : sP >= 3 && sP <= 4 ? (lP = SP, wP = fP) : sP >= 4 && sP <= 5 ? (GP = SP, wP = fP) : sP >= 5 && sP <= 6 && (GP = fP, wP = SP);
        const IP = RP - fP;
        return AP.r = GP + IP, AP.g = lP + IP, AP.b = wP + IP, AP
      }
      static FromHSV(PP, JP, RP) {
        const AP = new gP(0, 0, 0);
        return gP.HSVtoRGBToRef(PP, JP, RP, AP), AP
      }
      static FromHexString(PP) {
        return new gP(0, 0, 0).fromHexString(PP)
      }
      static FromArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new gP(PP[JP], PP[JP + 1], PP[JP + 2])
      }
      static FromArrayToRef(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        RP.r = PP[JP], RP.g = PP[JP + 1], RP.b = PP[JP + 2]
      }
      static FromInts(PP, JP, RP) {
        return new gP(PP / 255, JP / 255, RP / 255)
      }
      static Lerp(PP, JP, RP) {
        const AP = new gP(0, 0, 0);
        return gP.LerpToRef(PP, JP, RP, AP), AP
      }
      static LerpToRef(PP, JP, RP, AP) {
        AP.r = PP.r + (JP.r - PP.r) * RP, AP.g = PP.g + (JP.g - PP.g) * RP, AP.b = PP.b + (JP.b - PP.b) * RP
      }
      static Hermite(PP, JP, RP, AP, fP) {
        const sP = fP * fP,
          SP = fP * sP,
          GP = 2 * SP - 3 * sP + 1,
          lP = -2 * SP + 3 * sP,
          wP = SP - 2 * sP + fP,
          IP = SP - sP,
          jP = PP.r * GP + RP.r * lP + JP.r * wP + AP.r * IP,
          vP = PP.g * GP + RP.g * lP + JP.g * wP + AP.g * IP,
          yP = PP.b * GP + RP.b * lP + JP.b * wP + AP.b * IP;
        return new gP(jP, vP, yP)
      }
      static Hermite1stDerivative(PP, JP, RP, AP, fP) {
        const sP = gP.Black();
        return this.Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, sP), sP
      }
      static Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, sP) {
        const SP = fP * fP;
        sP.r = 6 * (SP - fP) * PP.r + (3 * SP - 4 * fP + 1) * JP.r + 6 * (-SP + fP) * RP.r + (3 * SP - 2 * fP) * AP.r, sP.g = 6 * (SP - fP) * PP.g + (3 * SP - 4 * fP + 1) * JP.g + 6 * (-SP + fP) * RP.g + (3 * SP - 2 * fP) * AP.g, sP.b = 6 * (SP - fP) * PP.b + (3 * SP - 4 * fP + 1) * JP.b + 6 * (-SP + fP) * RP.b + (3 * SP - 2 * fP) * AP.b
      }
      static Red() {
        return new gP(1, 0, 0)
      }
      static Green() {
        return new gP(0, 1, 0)
      }
      static Blue() {
        return new gP(0, 0, 1)
      }
      static Black() {
        return new gP(0, 0, 0)
      }
      static get BlackReadOnly() {
        return gP._BlackReadOnly
      }
      static White() {
        return new gP(1, 1, 1)
      }
      static Purple() {
        return new gP(.5, 0, .5)
      }
      static Magenta() {
        return new gP(1, 0, 1)
      }
      static Yellow() {
        return new gP(1, 1, 0)
      }
      static Gray() {
        return new gP(.5, .5, .5)
      }
      static Teal() {
        return new gP(0, 1, 1)
      }
      static Random() {
        return new gP(Math.random(), Math.random(), Math.random())
      }
    }
    gP._V8PerformanceHack = new gP(.5, .5, .5), gP._BlackReadOnly = gP.Black();
    class jP {
      constructor() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = PP, this.g = JP, this.b = RP, this.a = AP
      }
      sGP() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return PP[JP] = this.r, PP[JP + 1] = this.g, PP[JP + 2] = this.b, PP[JP + 3] = this.a, this
      }
      gg(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = PP[JP], this.g = PP[JP + 1], this.b = PP[JP + 2], this.a = PP[JP + 3], this
      }
      equals(PP) {
        return PP && this.r === PP.r && this.g === PP.g && this.b === PP.b && this.a === PP.a
      }
      add(PP) {
        return new jP(this.r + PP.r, this.g + PP.g, this.b + PP.b, this.a + PP.a)
      }
      addToRef(PP, JP) {
        return JP.r = this.r + PP.r, JP.g = this.g + PP.g, JP.b = this.b + PP.b, JP.a = this.a + PP.a, JP
      }
      addInPlace(PP) {
        return this.r += PP.r, this.g += PP.g, this.b += PP.b, this.a += PP.a, this
      }
      addInPlaceFromFloats(PP, JP, RP, AP) {
        return this.r += PP, this.g += JP, this.b += RP, this.a += AP, this
      }
      subtract(PP) {
        return new jP(this.r - PP.r, this.g - PP.g, this.b - PP.b, this.a - PP.a)
      }
      subtractToRef(PP, JP) {
        return JP.r = this.r - PP.r, JP.g = this.g - PP.g, JP.b = this.b - PP.b, JP.a = this.a - PP.a, JP
      }
      DIP(PP) {
        return this.r -= PP.r, this.g -= PP.g, this.b -= PP.b, this.a -= PP.a, this
      }
      subtractFromFloats(PP, JP, RP, AP) {
        return new jP(this.r - PP, this.g - JP, this.b - RP, this.a - AP)
      }
      subtractFromFloatsToRef(PP, JP, RP, AP, fP) {
        return fP.r = this.r - PP, fP.g = this.g - JP, fP.b = this.b - RP, fP.a = this.a - AP, fP
      }
      scale(PP) {
        return new jP(this.r * PP, this.g * PP, this.b * PP, this.a * PP)
      }
      scaleInPlace(PP) {
        return this.r *= PP, this.g *= PP, this.b *= PP, this.a *= PP, this
      }
      scaleToRef(PP, JP) {
        return JP.r = this.r * PP, JP.g = this.g * PP, JP.b = this.b * PP, JP.a = this.a * PP, JP
      }
      scaleAndAddToRef(PP, JP) {
        return JP.r += this.r * PP, JP.g += this.g * PP, JP.b += this.b * PP, JP.a += this.a * PP, JP
      }
      clampToRef() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        return RP.r = (0, sP.Clamp)(this.r, PP, JP), RP.g = (0, sP.Clamp)(this.g, PP, JP), RP.b = (0, sP.Clamp)(this.b, PP, JP), RP.a = (0, sP.Clamp)(this.a, PP, JP), RP
      }
      multiply(PP) {
        return new jP(this.r * PP.r, this.g * PP.g, this.b * PP.b, this.a * PP.a)
      }
      multiplyToRef(PP, JP) {
        return JP.r = this.r * PP.r, JP.g = this.g * PP.g, JP.b = this.b * PP.b, JP.a = this.a * PP.a, JP
      }
      multiplyInPlace(PP) {
        return this.r *= PP.r, this.g *= PP.g, this.b *= PP.b, this.a *= PP.a, this
      }
      multiplyByFloats(PP, JP, RP, AP) {
        return new jP(this.r * PP, this.g * JP, this.b * RP, this.a * AP)
      }
      divide(PP) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(PP, JP) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(PP) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(PP) {
        return this.r = Math.min(this.r, PP.r), this.g = Math.min(this.g, PP.g), this.b = Math.min(this.b, PP.b), this.a = Math.min(this.a, PP.a), this
      }
      maximizeInPlace(PP) {
        return this.r = Math.max(this.r, PP.r), this.g = Math.max(this.g, PP.g), this.b = Math.max(this.b, PP.b), this.a = Math.max(this.a, PP.a), this
      }
      minimizeInPlaceFromFloats(PP, JP, RP, AP) {
        return this.r = Math.min(PP, this.r), this.g = Math.min(JP, this.g), this.b = Math.min(RP, this.b), this.a = Math.min(AP, this.a), this
      }
      maximizeInPlaceFromFloats(PP, JP, RP, AP) {
        return this.r = Math.max(PP, this.r), this.g = Math.max(JP, this.g), this.b = Math.max(RP, this.b), this.a = Math.max(AP, this.a), this
      }
      floorToRef(PP) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(PP) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      By() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(PP) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fP.e;
        return (0, sP.WithinEpsilon)(this.r, PP.r, JP) && (0, sP.WithinEpsilon)(this.g, PP.g, JP) && (0, sP.WithinEpsilon)(this.b, PP.b, JP) && (0, sP.WithinEpsilon)(this.a, PP.a, JP)
      }
      GgP(PP, JP, RP, AP) {
        return this.r === PP && this.g === JP && this.b === RP && this.a === AP
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let PP = 255 * this.r | 0;
        return PP = 397 * PP ^ 255 * this.g, PP = 397 * PP ^ 255 * this.b, PP = 397 * PP ^ 255 * this.a, PP
      }
      clone() {
        return (new jP).Wk(this)
      }
      Wk(PP) {
        return this.r = PP.r, this.g = PP.g, this.b = PP.b, this.a = PP.a, this
      }
      nAP(PP, JP, RP, AP) {
        return this.r = PP, this.g = JP, this.b = RP, this.a = AP, this
      }
      set(PP, JP, RP, AP) {
        return this.nAP(PP, JP, RP, AP)
      }
      BRP(PP) {
        return this.r = this.g = this.b = this.a = PP, this
      }
      toHexString() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = Math.round(255 * this.r),
          RP = Math.round(255 * this.g),
          AP = Math.round(255 * this.b);
        if (PP) return "#" + (0, sP.ToHex)(JP) + (0, sP.ToHex)(RP) + (0, sP.ToHex)(AP);
        const fP = Math.round(255 * this.a);
        return "#" + (0, sP.ToHex)(JP) + (0, sP.ToHex)(RP) + (0, sP.ToHex)(AP) + (0, sP.ToHex)(fP)
      }
      fromHexString(PP) {
        return "#" !== PP.substring(0, 1) || 9 !== PP.length && 7 !== PP.length || (this.r = parseInt(PP.substring(1, 3), 16) / 255, this.g = parseInt(PP.substring(3, 5), 16) / 255, this.b = parseInt(PP.substring(5, 7), 16) / 255, 9 === PP.length && (this.a = parseInt(PP.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = new jP;
        return this.toLinearSpaceToRef(JP, PP), JP
      }
      toLinearSpaceToRef(PP) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (PP.r = lP(this.r), PP.g = lP(this.g), PP.b = lP(this.b)) : (PP.r = GP(this.r), PP.g = GP(this.g), PP.b = GP(this.b)), PP.a = this.a, this
      }
      toGammaSpace() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const JP = new jP;
        return this.toGammaSpaceToRef(JP, PP), JP
      }
      toGammaSpaceToRef(PP) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (PP.r = IP(this.r), PP.g = IP(this.g), PP.b = IP(this.b)) : (PP.r = wP(this.r), PP.g = wP(this.g), PP.b = wP(this.b)), PP.a = this.a, this
      }
      static FromHexString(PP) {
        return "#" !== PP.substring(0, 1) || 9 !== PP.length && 7 !== PP.length ? new jP(0, 0, 0, 0) : new jP(0, 0, 0, 1).fromHexString(PP)
      }
      static Lerp(PP, JP, RP) {
        return jP.LerpToRef(PP, JP, RP, new jP)
      }
      static LerpToRef(PP, JP, RP, AP) {
        return AP.r = PP.r + (JP.r - PP.r) * RP, AP.g = PP.g + (JP.g - PP.g) * RP, AP.b = PP.b + (JP.b - PP.b) * RP, AP.a = PP.a + (JP.a - PP.a) * RP, AP
      }
      static Hermite(PP, JP, RP, AP, fP) {
        const sP = fP * fP,
          SP = fP * sP,
          GP = 2 * SP - 3 * sP + 1,
          lP = -2 * SP + 3 * sP,
          wP = SP - 2 * sP + fP,
          IP = SP - sP,
          gP = PP.r * GP + RP.r * lP + JP.r * wP + AP.r * IP,
          vP = PP.g * GP + RP.g * lP + JP.g * wP + AP.g * IP,
          yP = PP.b * GP + RP.b * lP + JP.b * wP + AP.b * IP,
          zP = PP.a * GP + RP.a * lP + JP.a * wP + AP.a * IP;
        return new jP(gP, vP, yP, zP)
      }
      static Hermite1stDerivative(PP, JP, RP, AP, fP) {
        const sP = new jP;
        return this.Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, sP), sP
      }
      static Hermite1stDerivativeToRef(PP, JP, RP, AP, fP, sP) {
        const SP = fP * fP;
        sP.r = 6 * (SP - fP) * PP.r + (3 * SP - 4 * fP + 1) * JP.r + 6 * (-SP + fP) * RP.r + (3 * SP - 2 * fP) * AP.r, sP.g = 6 * (SP - fP) * PP.g + (3 * SP - 4 * fP + 1) * JP.g + 6 * (-SP + fP) * RP.g + (3 * SP - 2 * fP) * AP.g, sP.b = 6 * (SP - fP) * PP.b + (3 * SP - 4 * fP + 1) * JP.b + 6 * (-SP + fP) * RP.b + (3 * SP - 2 * fP) * AP.b, sP.a = 6 * (SP - fP) * PP.a + (3 * SP - 4 * fP + 1) * JP.a + 6 * (-SP + fP) * RP.a + (3 * SP - 2 * fP) * AP.a
      }
      static FromColor3(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new jP(PP.r, PP.g, PP.b, JP)
      }
      static FromArray(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new jP(PP[JP], PP[JP + 1], PP[JP + 2], PP[JP + 3])
      }
      static FromArrayToRef(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          RP = arguments.length > 2 ? arguments[2] : void 0;
        RP.r = PP[JP], RP.g = PP[JP + 1], RP.b = PP[JP + 2], RP.a = PP[JP + 3]
      }
      static FromInts(PP, JP, RP, AP) {
        return new jP(PP / 255, JP / 255, RP / 255, AP / 255)
      }
      static CheckColors4(PP, JP) {
        if (PP.length === 3 * JP) {
          const JP = [];
          for (let RP = 0; RP < PP.length; RP += 3) {
            const AP = RP / 3 * 4;
            JP[AP] = PP[RP], JP[AP + 1] = PP[RP + 1], JP[AP + 2] = PP[RP + 2], JP[AP + 3] = 1
          }
          return JP
        }
        return PP
      }
    }
    jP._V8PerformanceHack = new jP(.5, .5, .5, .5);
    class vP {}
    vP.Color3 = (0, AP.b)(3, gP.Black), vP.Color4 = (0, AP.b)(3, (() => new jP(0, 0, 0, 0)));
    let yP = !1;

    function zP() {
      yP || (yP = !0, Object.defineProperties(gP.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(jP.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, SP.f)("BABYLON.Color3", gP), (0, SP.f)("BABYLON.Color4", jP))
    }
  },
  40976: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP,
      h: () => AP,
      j: () => fP
    });
    const AP = 1 / 2.2,
      fP = 2.2;
    Math.sqrt(5);
    let sP = .001
  },
  41003: (PP, JP, RP) => {
    function AP(PP) {
      return parseInt(PP.toString().replace(/\W/g, ""))
    }

    function fP(PP, JP) {
      let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(PP - JP) <= RP
    }

    function sP(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return PP < JP - AP || PP > RP + AP
    }

    function SP(PP, JP) {
      return PP === JP ? PP : Math.random() * (JP - PP) + PP
    }

    function GP(PP, JP, RP) {
      return PP + (JP - PP) * RP
    }

    function lP(PP, JP, RP) {
      let AP = pP(JP - PP, 360);
      return AP > 180 && (AP -= 360), PP + AP * jP(RP)
    }

    function wP(PP, JP, RP) {
      let AP;
      return AP = PP != JP ? jP((RP - PP) / (JP - PP)) : 0, AP
    }

    function IP(PP, JP, RP, AP, fP) {
      const sP = fP * fP,
        SP = fP * sP;
      return PP * (2 * SP - 3 * sP + 1) + RP * (-2 * SP + 3 * sP) + JP * (SP - 2 * sP + fP) + AP * (SP - sP)
    }

    function gP(PP, JP, RP, AP, fP) {
      const sP = fP * fP;
      return 6 * (sP - fP) * PP + (3 * sP - 4 * fP + 1) * JP + 6 * (-sP + fP) * RP + (3 * sP - 2 * fP) * AP
    }

    function jP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(RP, Math.max(JP, PP))
    }

    function vP(PP) {
      return PP -= 2 * Math.PI * Math.floor((PP + Math.PI) / (2 * Math.PI))
    }

    function yP(PP) {
      const JP = PP.toString(16);
      return PP <= 15 ? ("0" + JP).toUpperCase() : JP.toUpperCase()
    }

    function zP(PP) {
      if (Math.log2) return Math.floor(Math.log2(PP));
      if (PP < 0) return NaN;
      if (0 === PP) return -1 / 0;
      let JP = 0;
      if (PP < 1) {
        for (; PP < 1;) JP++, PP *= 2;
        JP = -JP
      } else if (PP > 1)
        for (; PP > 1;) JP++, PP = Math.floor(PP / 2);
      return JP
    }

    function pP(PP, JP) {
      return PP - Math.floor(PP / JP) * JP
    }

    function xP(PP, JP, RP) {
      return (PP - JP) / (RP - JP)
    }

    function LP(PP, JP, RP) {
      return PP * (RP - JP) + JP
    }

    function HP(PP, JP) {
      let RP = pP(JP - PP, 360);
      return RP > 180 && (RP -= 360), RP
    }

    function ZP(PP, JP) {
      const RP = pP(PP, 2 * JP);
      return JP - Math.abs(RP - JP)
    }

    function nP(PP, JP, RP) {
      let AP = jP(RP);
      return AP = -2 * AP * AP * AP + 3 * AP * AP, JP * AP + PP * (1 - AP)
    }

    function DP(PP, JP, RP) {
      let AP;
      return AP = Math.abs(JP - PP) <= RP ? JP : PP + Math.sign(JP - PP) * RP, AP
    }

    function TP(PP, JP, RP) {
      const AP = HP(PP, JP);
      let fP;
      return fP = -RP < AP && AP < RP ? JP : DP(PP, JP = PP + AP, RP), fP
    }

    function hP(PP, JP, RP) {
      return (PP - JP) / (RP - JP)
    }

    function aP(PP, JP, RP) {
      return (RP - JP) * PP + JP
    }

    function YP(PP, JP) {
      const RP = PP % JP;
      return 0 === RP ? JP : YP(JP, RP)
    }
    RP.r(JP), RP.d(JP, {
      Clamp: () => jP,
      DeltaAngle: () => HP,
      Denormalize: () => LP,
      ExtractAsInt: () => AP,
      Hermite: () => IP,
      Hermite1stDerivative: () => gP,
      HighestCommonFactor: () => YP,
      ILog2: () => zP,
      InverseLerp: () => wP,
      Lerp: () => GP,
      LerpAngle: () => lP,
      MoveTowards: () => DP,
      MoveTowardsAngle: () => TP,
      Normalize: () => xP,
      NormalizeRadians: () => vP,
      OutsideRange: () => sP,
      PercentToRange: () => aP,
      PingPong: () => ZP,
      RandomRange: () => SP,
      RangeToPercent: () => hP,
      Repeat: () => pP,
      SmoothStep: () => nP,
      ToHex: () => yP,
      WithinEpsilon: () => fP
    })
  },
  40981: (PP, JP, RP) => {
    function AP(PP, JP) {
      const RP = [];
      for (let AP = 0; AP < PP; ++AP) RP.push(JP());
      return RP
    }

    function fP(PP, JP) {
      return AP(PP, JP)
    }
    RP.d(JP, {
      b: () => AP,
      e: () => fP,
      g: () => SP
    });
    const sP = ["push", "splice", "pop", "shift", "unshift"];

    function SP(PP, JP) {
      const RP = sP.map((RP => function(PP, JP, RP) {
        const AP = PP[JP];
        if ("function" !== typeof AP) return null;
        const fP = function() {
          const AP = PP.length,
            sP = fP.previous.apply(PP, arguments);
          return RP(JP, AP), sP
        };
        return AP.next = fP, fP.previous = AP, PP[JP] = fP, () => {
          const RP = fP.previous;
          if (!RP) return;
          const AP = fP.next;
          AP ? (RP.next = AP, AP.previous = RP) : (RP.next = void 0, PP[JP] = RP), fP.next = void 0, fP.previous = void 0
        }
      }(PP, RP, JP)));
      return () => {
        for (const PP of RP) PP?.()
      }
    }
  },
  41014: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      f: () => fP
    });
    const AP = {};

    function fP(PP, JP) {
      AP[PP] = JP
    }

    function sP(PP) {
      return AP[PP]
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);