export const id = 291;
export const ids = [291];
export const modules = {
  40184: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => GF,
      e: () => kF,
      h: () => zF,
      j: () => QF
    });
    var KF = IF(40083),
      sF = IF(40076),
      AF = IF(40104),
      uF = IF(40111);

    function iF(FF) {
      return Math.pow(FF, sF.j)
    }

    function bF(FF) {
      return FF <= .04045 ? .0773993808 * FF : Math.pow(.947867299 * (FF + .055), 2.4)
    }

    function oF(FF) {
      return Math.pow(FF, sF.f)
    }

    function rF(FF) {
      return FF <= .0031308 ? 12.92 * FF : 1.055 * Math.pow(FF, .41666) - .055
    }
    class GF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = FF, this.g = cF, this.b = IF
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let FF = 255 * this.r | 0;
        return FF = 397 * FF ^ 255 * this.g, FF = 397 * FF ^ 255 * this.b, FF
      }
      toArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FF[cF] = this.r, FF[cF + 1] = this.g, FF[cF + 2] = this.b, this
      }
      JG(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return GF.FromArrayToRef(FF, cF, this), this
      }
      toColor4() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new kF(this.r, this.g, this.b, FF)
      }
      fuF() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(FF) {
        return new GF(this.r * FF.r, this.g * FF.g, this.b * FF.b)
      }
      multiplyToRef(FF, cF) {
        return cF.r = this.r * FF.r, cF.g = this.g * FF.g, cF.b = this.b * FF.b, cF
      }
      multiplyInPlace(FF) {
        return this.r *= FF.r, this.g *= FF.g, this.b *= FF.b, this
      }
      multiplyByFloats(FF, cF, IF) {
        return new GF(this.r * FF, this.g * cF, this.b * IF)
      }
      divide(FF) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(FF, cF) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(FF) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(FF) {
        return this.minimizeInPlaceFromFloats(FF.r, FF.g, FF.b)
      }
      maximizeInPlace(FF) {
        return this.maximizeInPlaceFromFloats(FF.r, FF.g, FF.b)
      }
      minimizeInPlaceFromFloats(FF, cF, IF) {
        return this.r = Math.min(FF, this.r), this.g = Math.min(cF, this.g), this.b = Math.min(IF, this.b), this
      }
      maximizeInPlaceFromFloats(FF, cF, IF) {
        return this.r = Math.max(FF, this.r), this.g = Math.max(cF, this.g), this.b = Math.max(IF, this.b), this
      }
      floorToRef(FF) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(FF) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(FF) {
        return FF && this.r === FF.r && this.g === FF.g && this.b === FF.b
      }
      equalsFloats(FF, cF, IF) {
        return this.goF(FF, cF, IF)
      }
      goF(FF, cF, IF) {
        return this.r === FF && this.g === cF && this.b === IF
      }
      equalsWithEpsilon(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF.b;
        return (0, AF.WithinEpsilon)(this.r, FF.r, cF) && (0, AF.WithinEpsilon)(this.g, FF.g, cF) && (0, AF.WithinEpsilon)(this.b, FF.b, cF)
      }
      nY() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(FF) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(FF) {
        return new GF(this.r * FF, this.g * FF, this.b * FF)
      }
      scaleInPlace(FF) {
        return this.r *= FF, this.g *= FF, this.b *= FF, this
      }
      scaleToRef(FF, cF) {
        return cF.r = this.r * FF, cF.g = this.g * FF, cF.b = this.b * FF, cF
      }
      scaleAndAddToRef(FF, cF) {
        return cF.r += this.r * FF, cF.g += this.g * FF, cF.b += this.b * FF, cF
      }
      clampToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        return IF.r = (0, AF.Clamp)(this.r, FF, cF), IF.g = (0, AF.Clamp)(this.g, FF, cF), IF.b = (0, AF.Clamp)(this.b, FF, cF), IF
      }
      add(FF) {
        return new GF(this.r + FF.r, this.g + FF.g, this.b + FF.b)
      }
      addInPlace(FF) {
        return this.r += FF.r, this.g += FF.g, this.b += FF.b, this
      }
      addInPlaceFromFloats(FF, cF, IF) {
        return this.r += FF, this.g += cF, this.b += IF, this
      }
      addToRef(FF, cF) {
        return cF.r = this.r + FF.r, cF.g = this.g + FF.g, cF.b = this.b + FF.b, cF
      }
      subtract(FF) {
        return new GF(this.r - FF.r, this.g - FF.g, this.b - FF.b)
      }
      subtractToRef(FF, cF) {
        return cF.r = this.r - FF.r, cF.g = this.g - FF.g, cF.b = this.b - FF.b, cF
      }
      VoF(FF) {
        return this.r -= FF.r, this.g -= FF.g, this.b -= FF.b, this
      }
      subtractFromFloats(FF, cF, IF) {
        return new GF(this.r - FF, this.g - cF, this.b - IF)
      }
      subtractFromFloatsToRef(FF, cF, IF, KF) {
        return KF.r = this.r - FF, KF.g = this.g - cF, KF.b = this.b - IF, KF
      }
      clone() {
        return new GF(this.r, this.g, this.b)
      }
      vy(FF) {
        return this.r = FF.r, this.g = FF.g, this.b = FF.b, this
      }
      gIF(FF, cF, IF) {
        return this.r = FF, this.g = cF, this.b = IF, this
      }
      set(FF, cF, IF) {
        return this.gIF(FF, cF, IF)
      }
      RIF(FF) {
        return this.r = this.g = this.b = FF, this
      }
      toHexString() {
        const FF = Math.round(255 * this.r),
          cF = Math.round(255 * this.g),
          IF = Math.round(255 * this.b);
        return "#" + (0, AF.ToHex)(FF) + (0, AF.ToHex)(cF) + (0, AF.ToHex)(IF)
      }
      fromHexString(FF) {
        return "#" !== FF.substring(0, 1) || 7 !== FF.length || (this.r = parseInt(FF.substring(1, 3), 16) / 255, this.g = parseInt(FF.substring(3, 5), 16) / 255, this.b = parseInt(FF.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new GF)
      }
      toHSVToRef(FF) {
        const cF = this.r,
          IF = this.g,
          KF = this.b,
          sF = Math.max(cF, IF, KF),
          AF = Math.min(cF, IF, KF);
        let uF = 0,
          iF = 0;
        const bF = sF,
          oF = sF - AF;
        return 0 !== sF && (iF = oF / sF), sF != AF && (sF == cF ? (uF = (IF - KF) / oF, IF < KF && (uF += 6)) : sF == IF ? uF = (KF - cF) / oF + 2 : sF == KF && (uF = (cF - IF) / oF + 4), uF *= 60), FF.r = uF, FF.g = iF, FF.b = bF, FF
      }
      toLinearSpace() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = new GF;
        return this.toLinearSpaceToRef(cF, FF), cF
      }
      toLinearSpaceToRef(FF) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = bF(this.r), FF.g = bF(this.g), FF.b = bF(this.b)) : (FF.r = iF(this.r), FF.g = iF(this.g), FF.b = iF(this.b)), this
      }
      toGammaSpace() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = new GF;
        return this.toGammaSpaceToRef(cF, FF), cF
      }
      toGammaSpaceToRef(FF) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = rF(this.r), FF.g = rF(this.g), FF.b = rF(this.b)) : (FF.r = oF(this.r), FF.g = oF(this.g), FF.b = oF(this.b)), this
      }
      static HSVtoRGBToRef(FF, cF, IF, KF) {
        const sF = IF * cF,
          AF = FF / 60,
          uF = sF * (1 - Math.abs(AF % 2 - 1));
        let iF = 0,
          bF = 0,
          oF = 0;
        AF >= 0 && AF <= 1 ? (iF = sF, bF = uF) : AF >= 1 && AF <= 2 ? (iF = uF, bF = sF) : AF >= 2 && AF <= 3 ? (bF = sF, oF = uF) : AF >= 3 && AF <= 4 ? (bF = uF, oF = sF) : AF >= 4 && AF <= 5 ? (iF = uF, oF = sF) : AF >= 5 && AF <= 6 && (iF = sF, oF = uF);
        const rF = IF - sF;
        return KF.r = iF + rF, KF.g = bF + rF, KF.b = oF + rF, KF
      }
      static FromHSV(FF, cF, IF) {
        const KF = new GF(0, 0, 0);
        return GF.HSVtoRGBToRef(FF, cF, IF, KF), KF
      }
      static FromHexString(FF) {
        return new GF(0, 0, 0).fromHexString(FF)
      }
      static FromArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new GF(FF[cF], FF[cF + 1], FF[cF + 2])
      }
      static FromArrayToRef(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        IF.r = FF[cF], IF.g = FF[cF + 1], IF.b = FF[cF + 2]
      }
      static FromInts(FF, cF, IF) {
        return new GF(FF / 255, cF / 255, IF / 255)
      }
      static Lerp(FF, cF, IF) {
        const KF = new GF(0, 0, 0);
        return GF.LerpToRef(FF, cF, IF, KF), KF
      }
      static LerpToRef(FF, cF, IF, KF) {
        KF.r = FF.r + (cF.r - FF.r) * IF, KF.g = FF.g + (cF.g - FF.g) * IF, KF.b = FF.b + (cF.b - FF.b) * IF
      }
      static Hermite(FF, cF, IF, KF, sF) {
        const AF = sF * sF,
          uF = sF * AF,
          iF = 2 * uF - 3 * AF + 1,
          bF = -2 * uF + 3 * AF,
          oF = uF - 2 * AF + sF,
          rF = uF - AF,
          kF = FF.r * iF + IF.r * bF + cF.r * oF + KF.r * rF,
          QF = FF.g * iF + IF.g * bF + cF.g * oF + KF.g * rF,
          YF = FF.b * iF + IF.b * bF + cF.b * oF + KF.b * rF;
        return new GF(kF, QF, YF)
      }
      static Hermite1stDerivative(FF, cF, IF, KF, sF) {
        const AF = GF.Black();
        return this.Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF), AF
      }
      static Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF) {
        const uF = sF * sF;
        AF.r = 6 * (uF - sF) * FF.r + (3 * uF - 4 * sF + 1) * cF.r + 6 * (-uF + sF) * IF.r + (3 * uF - 2 * sF) * KF.r, AF.g = 6 * (uF - sF) * FF.g + (3 * uF - 4 * sF + 1) * cF.g + 6 * (-uF + sF) * IF.g + (3 * uF - 2 * sF) * KF.g, AF.b = 6 * (uF - sF) * FF.b + (3 * uF - 4 * sF + 1) * cF.b + 6 * (-uF + sF) * IF.b + (3 * uF - 2 * sF) * KF.b
      }
      static Red() {
        return new GF(1, 0, 0)
      }
      static Green() {
        return new GF(0, 1, 0)
      }
      static Blue() {
        return new GF(0, 0, 1)
      }
      static Black() {
        return new GF(0, 0, 0)
      }
      static get BlackReadOnly() {
        return GF._BlackReadOnly
      }
      static White() {
        return new GF(1, 1, 1)
      }
      static Purple() {
        return new GF(.5, 0, .5)
      }
      static Magenta() {
        return new GF(1, 0, 1)
      }
      static Yellow() {
        return new GF(1, 1, 0)
      }
      static Gray() {
        return new GF(.5, .5, .5)
      }
      static Teal() {
        return new GF(0, 1, 1)
      }
      static Random() {
        return new GF(Math.random(), Math.random(), Math.random())
      }
    }
    GF._V8PerformanceHack = new GF(.5, .5, .5), GF._BlackReadOnly = GF.Black();
    class kF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = FF, this.g = cF, this.b = IF, this.a = KF
      }
      fuF() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FF[cF] = this.r, FF[cF + 1] = this.g, FF[cF + 2] = this.b, FF[cF + 3] = this.a, this
      }
      JG(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = FF[cF], this.g = FF[cF + 1], this.b = FF[cF + 2], this.a = FF[cF + 3], this
      }
      equals(FF) {
        return FF && this.r === FF.r && this.g === FF.g && this.b === FF.b && this.a === FF.a
      }
      add(FF) {
        return new kF(this.r + FF.r, this.g + FF.g, this.b + FF.b, this.a + FF.a)
      }
      addToRef(FF, cF) {
        return cF.r = this.r + FF.r, cF.g = this.g + FF.g, cF.b = this.b + FF.b, cF.a = this.a + FF.a, cF
      }
      addInPlace(FF) {
        return this.r += FF.r, this.g += FF.g, this.b += FF.b, this.a += FF.a, this
      }
      addInPlaceFromFloats(FF, cF, IF, KF) {
        return this.r += FF, this.g += cF, this.b += IF, this.a += KF, this
      }
      subtract(FF) {
        return new kF(this.r - FF.r, this.g - FF.g, this.b - FF.b, this.a - FF.a)
      }
      subtractToRef(FF, cF) {
        return cF.r = this.r - FF.r, cF.g = this.g - FF.g, cF.b = this.b - FF.b, cF.a = this.a - FF.a, cF
      }
      VoF(FF) {
        return this.r -= FF.r, this.g -= FF.g, this.b -= FF.b, this.a -= FF.a, this
      }
      subtractFromFloats(FF, cF, IF, KF) {
        return new kF(this.r - FF, this.g - cF, this.b - IF, this.a - KF)
      }
      subtractFromFloatsToRef(FF, cF, IF, KF, sF) {
        return sF.r = this.r - FF, sF.g = this.g - cF, sF.b = this.b - IF, sF.a = this.a - KF, sF
      }
      scale(FF) {
        return new kF(this.r * FF, this.g * FF, this.b * FF, this.a * FF)
      }
      scaleInPlace(FF) {
        return this.r *= FF, this.g *= FF, this.b *= FF, this.a *= FF, this
      }
      scaleToRef(FF, cF) {
        return cF.r = this.r * FF, cF.g = this.g * FF, cF.b = this.b * FF, cF.a = this.a * FF, cF
      }
      scaleAndAddToRef(FF, cF) {
        return cF.r += this.r * FF, cF.g += this.g * FF, cF.b += this.b * FF, cF.a += this.a * FF, cF
      }
      clampToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        return IF.r = (0, AF.Clamp)(this.r, FF, cF), IF.g = (0, AF.Clamp)(this.g, FF, cF), IF.b = (0, AF.Clamp)(this.b, FF, cF), IF.a = (0, AF.Clamp)(this.a, FF, cF), IF
      }
      multiply(FF) {
        return new kF(this.r * FF.r, this.g * FF.g, this.b * FF.b, this.a * FF.a)
      }
      multiplyToRef(FF, cF) {
        return cF.r = this.r * FF.r, cF.g = this.g * FF.g, cF.b = this.b * FF.b, cF.a = this.a * FF.a, cF
      }
      multiplyInPlace(FF) {
        return this.r *= FF.r, this.g *= FF.g, this.b *= FF.b, this.a *= FF.a, this
      }
      multiplyByFloats(FF, cF, IF, KF) {
        return new kF(this.r * FF, this.g * cF, this.b * IF, this.a * KF)
      }
      divide(FF) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(FF, cF) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(FF) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(FF) {
        return this.r = Math.min(this.r, FF.r), this.g = Math.min(this.g, FF.g), this.b = Math.min(this.b, FF.b), this.a = Math.min(this.a, FF.a), this
      }
      maximizeInPlace(FF) {
        return this.r = Math.max(this.r, FF.r), this.g = Math.max(this.g, FF.g), this.b = Math.max(this.b, FF.b), this.a = Math.max(this.a, FF.a), this
      }
      minimizeInPlaceFromFloats(FF, cF, IF, KF) {
        return this.r = Math.min(FF, this.r), this.g = Math.min(cF, this.g), this.b = Math.min(IF, this.b), this.a = Math.min(KF, this.a), this
      }
      maximizeInPlaceFromFloats(FF, cF, IF, KF) {
        return this.r = Math.max(FF, this.r), this.g = Math.max(cF, this.g), this.b = Math.max(IF, this.b), this.a = Math.max(KF, this.a), this
      }
      floorToRef(FF) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(FF) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      nY() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(FF) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sF.b;
        return (0, AF.WithinEpsilon)(this.r, FF.r, cF) && (0, AF.WithinEpsilon)(this.g, FF.g, cF) && (0, AF.WithinEpsilon)(this.b, FF.b, cF) && (0, AF.WithinEpsilon)(this.a, FF.a, cF)
      }
      goF(FF, cF, IF, KF) {
        return this.r === FF && this.g === cF && this.b === IF && this.a === KF
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let FF = 255 * this.r | 0;
        return FF = 397 * FF ^ 255 * this.g, FF = 397 * FF ^ 255 * this.b, FF = 397 * FF ^ 255 * this.a, FF
      }
      clone() {
        return (new kF).vy(this)
      }
      vy(FF) {
        return this.r = FF.r, this.g = FF.g, this.b = FF.b, this.a = FF.a, this
      }
      gIF(FF, cF, IF, KF) {
        return this.r = FF, this.g = cF, this.b = IF, this.a = KF, this
      }
      set(FF, cF, IF, KF) {
        return this.gIF(FF, cF, IF, KF)
      }
      RIF(FF) {
        return this.r = this.g = this.b = this.a = FF, this
      }
      toHexString() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = Math.round(255 * this.r),
          IF = Math.round(255 * this.g),
          KF = Math.round(255 * this.b);
        if (FF) return "#" + (0, AF.ToHex)(cF) + (0, AF.ToHex)(IF) + (0, AF.ToHex)(KF);
        const sF = Math.round(255 * this.a);
        return "#" + (0, AF.ToHex)(cF) + (0, AF.ToHex)(IF) + (0, AF.ToHex)(KF) + (0, AF.ToHex)(sF)
      }
      fromHexString(FF) {
        return "#" !== FF.substring(0, 1) || 9 !== FF.length && 7 !== FF.length || (this.r = parseInt(FF.substring(1, 3), 16) / 255, this.g = parseInt(FF.substring(3, 5), 16) / 255, this.b = parseInt(FF.substring(5, 7), 16) / 255, 9 === FF.length && (this.a = parseInt(FF.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = new kF;
        return this.toLinearSpaceToRef(cF, FF), cF
      }
      toLinearSpaceToRef(FF) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = bF(this.r), FF.g = bF(this.g), FF.b = bF(this.b)) : (FF.r = iF(this.r), FF.g = iF(this.g), FF.b = iF(this.b)), FF.a = this.a, this
      }
      toGammaSpace() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const cF = new kF;
        return this.toGammaSpaceToRef(cF, FF), cF
      }
      toGammaSpaceToRef(FF) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = rF(this.r), FF.g = rF(this.g), FF.b = rF(this.b)) : (FF.r = oF(this.r), FF.g = oF(this.g), FF.b = oF(this.b)), FF.a = this.a, this
      }
      static FromHexString(FF) {
        return "#" !== FF.substring(0, 1) || 9 !== FF.length && 7 !== FF.length ? new kF(0, 0, 0, 0) : new kF(0, 0, 0, 1).fromHexString(FF)
      }
      static Lerp(FF, cF, IF) {
        return kF.LerpToRef(FF, cF, IF, new kF)
      }
      static LerpToRef(FF, cF, IF, KF) {
        return KF.r = FF.r + (cF.r - FF.r) * IF, KF.g = FF.g + (cF.g - FF.g) * IF, KF.b = FF.b + (cF.b - FF.b) * IF, KF.a = FF.a + (cF.a - FF.a) * IF, KF
      }
      static Hermite(FF, cF, IF, KF, sF) {
        const AF = sF * sF,
          uF = sF * AF,
          iF = 2 * uF - 3 * AF + 1,
          bF = -2 * uF + 3 * AF,
          oF = uF - 2 * AF + sF,
          rF = uF - AF,
          GF = FF.r * iF + IF.r * bF + cF.r * oF + KF.r * rF,
          QF = FF.g * iF + IF.g * bF + cF.g * oF + KF.g * rF,
          YF = FF.b * iF + IF.b * bF + cF.b * oF + KF.b * rF,
          zF = FF.a * iF + IF.a * bF + cF.a * oF + KF.a * rF;
        return new kF(GF, QF, YF, zF)
      }
      static Hermite1stDerivative(FF, cF, IF, KF, sF) {
        const AF = new kF;
        return this.Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF), AF
      }
      static Hermite1stDerivativeToRef(FF, cF, IF, KF, sF, AF) {
        const uF = sF * sF;
        AF.r = 6 * (uF - sF) * FF.r + (3 * uF - 4 * sF + 1) * cF.r + 6 * (-uF + sF) * IF.r + (3 * uF - 2 * sF) * KF.r, AF.g = 6 * (uF - sF) * FF.g + (3 * uF - 4 * sF + 1) * cF.g + 6 * (-uF + sF) * IF.g + (3 * uF - 2 * sF) * KF.g, AF.b = 6 * (uF - sF) * FF.b + (3 * uF - 4 * sF + 1) * cF.b + 6 * (-uF + sF) * IF.b + (3 * uF - 2 * sF) * KF.b, AF.a = 6 * (uF - sF) * FF.a + (3 * uF - 4 * sF + 1) * cF.a + 6 * (-uF + sF) * IF.a + (3 * uF - 2 * sF) * KF.a
      }
      static FromColor3(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new kF(FF.r, FF.g, FF.b, cF)
      }
      static FromArray(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new kF(FF[cF], FF[cF + 1], FF[cF + 2], FF[cF + 3])
      }
      static FromArrayToRef(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          IF = arguments.length > 2 ? arguments[2] : void 0;
        IF.r = FF[cF], IF.g = FF[cF + 1], IF.b = FF[cF + 2], IF.a = FF[cF + 3]
      }
      static FromInts(FF, cF, IF, KF) {
        return new kF(FF / 255, cF / 255, IF / 255, KF / 255)
      }
      static CheckColors4(FF, cF) {
        if (FF.length === 3 * cF) {
          const cF = [];
          for (let IF = 0; IF < FF.length; IF += 3) {
            const KF = IF / 3 * 4;
            cF[KF] = FF[IF], cF[KF + 1] = FF[IF + 1], cF[KF + 2] = FF[IF + 2], cF[KF + 3] = 1
          }
          return cF
        }
        return FF
      }
    }
    kF._V8PerformanceHack = new kF(.5, .5, .5, .5);
    class QF {}
    QF.Color3 = (0, KF.b)(3, GF.Black), QF.Color4 = (0, KF.b)(3, (() => new kF(0, 0, 0, 0)));
    let YF = !1;

    function zF() {
      YF || (YF = !0, Object.defineProperties(GF.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(kF.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, uF.i)("BABYLON.Color3", GF), (0, uF.i)("BABYLON.Color4", kF))
    }
  },
  40076: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      f: () => KF,
      j: () => sF
    });
    const KF = 1 / 2.2,
      sF = 2.2;
    Math.sqrt(5);
    let AF = .001
  },
  40104: (FF, cF, IF) => {
    function KF(FF) {
      return parseInt(FF.toString().replace(/\W/g, ""))
    }

    function sF(FF, cF) {
      let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(FF - cF) <= IF
    }

    function AF(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return FF < cF - KF || FF > IF + KF
    }

    function uF(FF, cF) {
      return FF === cF ? FF : Math.random() * (cF - FF) + FF
    }

    function iF(FF, cF, IF) {
      return FF + (cF - FF) * IF
    }

    function bF(FF, cF, IF) {
      let KF = BF(cF - FF, 360);
      return KF > 180 && (KF -= 360), FF + KF * kF(IF)
    }

    function oF(FF, cF, IF) {
      let KF;
      return KF = FF != cF ? kF((IF - FF) / (cF - FF)) : 0, KF
    }

    function rF(FF, cF, IF, KF, sF) {
      const AF = sF * sF,
        uF = sF * AF;
      return FF * (2 * uF - 3 * AF + 1) + IF * (-2 * uF + 3 * AF) + cF * (uF - 2 * AF + sF) + KF * (uF - AF)
    }

    function GF(FF, cF, IF, KF, sF) {
      const AF = sF * sF;
      return 6 * (AF - sF) * FF + (3 * AF - 4 * sF + 1) * cF + 6 * (-AF + sF) * IF + (3 * AF - 2 * sF) * KF
    }

    function kF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(IF, Math.max(cF, FF))
    }

    function QF(FF) {
      return FF -= 2 * Math.PI * Math.floor((FF + Math.PI) / (2 * Math.PI))
    }

    function YF(FF) {
      const cF = FF.toString(16);
      return FF <= 15 ? ("0" + cF).toUpperCase() : cF.toUpperCase()
    }

    function zF(FF) {
      if (Math.log2) return Math.floor(Math.log2(FF));
      if (FF < 0) return NaN;
      if (0 === FF) return -1 / 0;
      let cF = 0;
      if (FF < 1) {
        for (; FF < 1;) cF++, FF *= 2;
        cF = -cF
      } else if (FF > 1)
        for (; FF > 1;) cF++, FF = Math.floor(FF / 2);
      return cF
    }

    function BF(FF, cF) {
      return FF - Math.floor(FF / cF) * cF
    }

    function JF(FF, cF, IF) {
      return (FF - cF) / (IF - cF)
    }

    function SF(FF, cF, IF) {
      return FF * (IF - cF) + cF
    }

    function VF(FF, cF) {
      let IF = BF(cF - FF, 360);
      return IF > 180 && (IF -= 360), IF
    }

    function tF(FF, cF) {
      const IF = BF(FF, 2 * cF);
      return cF - Math.abs(IF - cF)
    }

    function RF(FF, cF, IF) {
      let KF = kF(IF);
      return KF = -2 * KF * KF * KF + 3 * KF * KF, cF * KF + FF * (1 - KF)
    }

    function pF(FF, cF, IF) {
      let KF;
      return KF = Math.abs(cF - FF) <= IF ? cF : FF + Math.sign(cF - FF) * IF, KF
    }

    function fF(FF, cF, IF) {
      const KF = VF(FF, cF);
      let sF;
      return sF = -IF < KF && KF < IF ? cF : pF(FF, cF = FF + KF, IF), sF
    }

    function MF(FF, cF, IF) {
      return (FF - cF) / (IF - cF)
    }

    function eF(FF, cF, IF) {
      return (IF - cF) * FF + cF
    }

    function DF(FF, cF) {
      const IF = FF % cF;
      return 0 === IF ? cF : DF(cF, IF)
    }
    IF.r(cF), IF.d(cF, {
      Clamp: () => kF,
      DeltaAngle: () => VF,
      Denormalize: () => SF,
      ExtractAsInt: () => KF,
      Hermite: () => rF,
      Hermite1stDerivative: () => GF,
      HighestCommonFactor: () => DF,
      ILog2: () => zF,
      InverseLerp: () => oF,
      Lerp: () => iF,
      LerpAngle: () => bF,
      MoveTowards: () => pF,
      MoveTowardsAngle: () => fF,
      Normalize: () => JF,
      NormalizeRadians: () => QF,
      OutsideRange: () => AF,
      PercentToRange: () => eF,
      PingPong: () => tF,
      RandomRange: () => uF,
      RangeToPercent: () => MF,
      Repeat: () => BF,
      SmoothStep: () => RF,
      ToHex: () => YF,
      WithinEpsilon: () => sF
    })
  },
  40083: (FF, cF, IF) => {
    function KF(FF, cF) {
      const IF = [];
      for (let KF = 0; KF < FF; ++KF) IF.push(cF());
      return IF
    }

    function sF(FF, cF) {
      return KF(FF, cF)
    }
    IF.d(cF, {
      b: () => KF,
      c: () => sF,
      d: () => uF
    });
    const AF = ["push", "splice", "pop", "shift", "unshift"];

    function uF(FF, cF) {
      const IF = AF.map((IF => function(FF, cF, IF) {
        const KF = FF[cF];
        if ("function" !== typeof KF) return null;
        const sF = function() {
          const KF = FF.length,
            AF = sF.previous.apply(FF, arguments);
          return IF(cF, KF), AF
        };
        return KF.next = sF, sF.previous = KF, FF[cF] = sF, () => {
          const IF = sF.previous;
          if (!IF) return;
          const KF = sF.next;
          KF ? (IF.next = KF, KF.previous = IF) : (IF.next = void 0, FF[cF] = IF), sF.next = void 0, sF.previous = void 0
        }
      }(FF, IF, cF)));
      return () => {
        for (const FF of IF) FF?.()
      }
    }
  },
  40111: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      i: () => sF
    });
    const KF = {};

    function sF(FF, cF) {
      KF[FF] = cF
    }

    function AF(FF) {
      return KF[FF]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);