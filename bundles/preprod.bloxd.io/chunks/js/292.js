export const id = 292;
export const ids = [292];
export const modules = {
  40354: (II, RI, sI) => {
    sI.d(RI, {
      e: () => AI,
      f: () => cI,
      i: () => qI,
      k: () => zI
    });
    var WI = sI(40251),
      QI = sI(40249),
      TI = sI(40271),
      eI = sI(40277);

    function gI(II) {
      return Math.pow(II, QI.g)
    }

    function MI(II) {
      return II <= .04045 ? .0773993808 * II : Math.pow(.947867299 * (II + .055), 2.4)
    }

    function OI(II) {
      return Math.pow(II, QI.e)
    }

    function lI(II) {
      return II <= .0031308 ? 12.92 * II : 1.055 * Math.pow(II, .41666) - .055
    }
    class AI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = II, this.g = RI, this.b = sI
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let II = 255 * this.r | 0;
        return II = 397 * II ^ 255 * this.g, II = 397 * II ^ 255 * this.b, II
      }
      toArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return II[RI] = this.r, II[RI + 1] = this.g, II[RI + 2] = this.b, this
      }
      eA(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return AI.FromArrayToRef(II, RI, this), this
      }
      toColor4() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new cI(this.r, this.g, this.b, II)
      }
      AeI() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(II) {
        return new AI(this.r * II.r, this.g * II.g, this.b * II.b)
      }
      multiplyToRef(II, RI) {
        return RI.r = this.r * II.r, RI.g = this.g * II.g, RI.b = this.b * II.b, RI
      }
      multiplyInPlace(II) {
        return this.r *= II.r, this.g *= II.g, this.b *= II.b, this
      }
      multiplyByFloats(II, RI, sI) {
        return new AI(this.r * II, this.g * RI, this.b * sI)
      }
      divide(II) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(II, RI) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(II) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(II) {
        return this.minimizeInPlaceFromFloats(II.r, II.g, II.b)
      }
      maximizeInPlace(II) {
        return this.maximizeInPlaceFromFloats(II.r, II.g, II.b)
      }
      minimizeInPlaceFromFloats(II, RI, sI) {
        return this.r = Math.min(II, this.r), this.g = Math.min(RI, this.g), this.b = Math.min(sI, this.b), this
      }
      maximizeInPlaceFromFloats(II, RI, sI) {
        return this.r = Math.max(II, this.r), this.g = Math.max(RI, this.g), this.b = Math.max(sI, this.b), this
      }
      floorToRef(II) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(II) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(II) {
        return II && this.r === II.r && this.g === II.g && this.b === II.b
      }
      equalsFloats(II, RI, sI) {
        return this.BOI(II, RI, sI)
      }
      BOI(II, RI, sI) {
        return this.r === II && this.g === RI && this.b === sI
      }
      equalsWithEpsilon(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QI.c;
        return (0, TI.WithinEpsilon)(this.r, II.r, RI) && (0, TI.WithinEpsilon)(this.g, II.g, RI) && (0, TI.WithinEpsilon)(this.b, II.b, RI)
      }
      gq() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(II) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(II) {
        return new AI(this.r * II, this.g * II, this.b * II)
      }
      scaleInPlace(II) {
        return this.r *= II, this.g *= II, this.b *= II, this
      }
      scaleToRef(II, RI) {
        return RI.r = this.r * II, RI.g = this.g * II, RI.b = this.b * II, RI
      }
      scaleAndAddToRef(II, RI) {
        return RI.r += this.r * II, RI.g += this.g * II, RI.b += this.b * II, RI
      }
      clampToRef() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        return sI.r = (0, TI.Clamp)(this.r, II, RI), sI.g = (0, TI.Clamp)(this.g, II, RI), sI.b = (0, TI.Clamp)(this.b, II, RI), sI
      }
      add(II) {
        return new AI(this.r + II.r, this.g + II.g, this.b + II.b)
      }
      addInPlace(II) {
        return this.r += II.r, this.g += II.g, this.b += II.b, this
      }
      addInPlaceFromFloats(II, RI, sI) {
        return this.r += II, this.g += RI, this.b += sI, this
      }
      addToRef(II, RI) {
        return RI.r = this.r + II.r, RI.g = this.g + II.g, RI.b = this.b + II.b, RI
      }
      subtract(II) {
        return new AI(this.r - II.r, this.g - II.g, this.b - II.b)
      }
      subtractToRef(II, RI) {
        return RI.r = this.r - II.r, RI.g = this.g - II.g, RI.b = this.b - II.b, RI
      }
      MOI(II) {
        return this.r -= II.r, this.g -= II.g, this.b -= II.b, this
      }
      subtractFromFloats(II, RI, sI) {
        return new AI(this.r - II, this.g - RI, this.b - sI)
      }
      subtractFromFloatsToRef(II, RI, sI, WI) {
        return WI.r = this.r - II, WI.g = this.g - RI, WI.b = this.b - sI, WI
      }
      clone() {
        return new AI(this.r, this.g, this.b)
      }
      VV(II) {
        return this.r = II.r, this.g = II.g, this.b = II.b, this
      }
      GsI(II, RI, sI) {
        return this.r = II, this.g = RI, this.b = sI, this
      }
      set(II, RI, sI) {
        return this.GsI(II, RI, sI)
      }
      qsI(II) {
        return this.r = this.g = this.b = II, this
      }
      toHexString() {
        const II = Math.round(255 * this.r),
          RI = Math.round(255 * this.g),
          sI = Math.round(255 * this.b);
        return "#" + (0, TI.ToHex)(II) + (0, TI.ToHex)(RI) + (0, TI.ToHex)(sI)
      }
      fromHexString(II) {
        return "#" !== II.substring(0, 1) || 7 !== II.length || (this.r = parseInt(II.substring(1, 3), 16) / 255, this.g = parseInt(II.substring(3, 5), 16) / 255, this.b = parseInt(II.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new AI)
      }
      toHSVToRef(II) {
        const RI = this.r,
          sI = this.g,
          WI = this.b,
          QI = Math.max(RI, sI, WI),
          TI = Math.min(RI, sI, WI);
        let eI = 0,
          gI = 0;
        const MI = QI,
          OI = QI - TI;
        return 0 !== QI && (gI = OI / QI), QI != TI && (QI == RI ? (eI = (sI - WI) / OI, sI < WI && (eI += 6)) : QI == sI ? eI = (WI - RI) / OI + 2 : QI == WI && (eI = (RI - sI) / OI + 4), eI *= 60), II.r = eI, II.g = gI, II.b = MI, II
      }
      toLinearSpace() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = new AI;
        return this.toLinearSpaceToRef(RI, II), RI
      }
      toLinearSpaceToRef(II) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (II.r = MI(this.r), II.g = MI(this.g), II.b = MI(this.b)) : (II.r = gI(this.r), II.g = gI(this.g), II.b = gI(this.b)), this
      }
      toGammaSpace() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = new AI;
        return this.toGammaSpaceToRef(RI, II), RI
      }
      toGammaSpaceToRef(II) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (II.r = lI(this.r), II.g = lI(this.g), II.b = lI(this.b)) : (II.r = OI(this.r), II.g = OI(this.g), II.b = OI(this.b)), this
      }
      static HSVtoRGBToRef(II, RI, sI, WI) {
        const QI = sI * RI,
          TI = II / 60,
          eI = QI * (1 - Math.abs(TI % 2 - 1));
        let gI = 0,
          MI = 0,
          OI = 0;
        TI >= 0 && TI <= 1 ? (gI = QI, MI = eI) : TI >= 1 && TI <= 2 ? (gI = eI, MI = QI) : TI >= 2 && TI <= 3 ? (MI = QI, OI = eI) : TI >= 3 && TI <= 4 ? (MI = eI, OI = QI) : TI >= 4 && TI <= 5 ? (gI = eI, OI = QI) : TI >= 5 && TI <= 6 && (gI = QI, OI = eI);
        const lI = sI - QI;
        return WI.r = gI + lI, WI.g = MI + lI, WI.b = OI + lI, WI
      }
      static FromHSV(II, RI, sI) {
        const WI = new AI(0, 0, 0);
        return AI.HSVtoRGBToRef(II, RI, sI, WI), WI
      }
      static FromHexString(II) {
        return new AI(0, 0, 0).fromHexString(II)
      }
      static FromArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new AI(II[RI], II[RI + 1], II[RI + 2])
      }
      static FromArrayToRef(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        sI.r = II[RI], sI.g = II[RI + 1], sI.b = II[RI + 2]
      }
      static FromInts(II, RI, sI) {
        return new AI(II / 255, RI / 255, sI / 255)
      }
      static Lerp(II, RI, sI) {
        const WI = new AI(0, 0, 0);
        return AI.LerpToRef(II, RI, sI, WI), WI
      }
      static LerpToRef(II, RI, sI, WI) {
        WI.r = II.r + (RI.r - II.r) * sI, WI.g = II.g + (RI.g - II.g) * sI, WI.b = II.b + (RI.b - II.b) * sI
      }
      static Hermite(II, RI, sI, WI, QI) {
        const TI = QI * QI,
          eI = QI * TI,
          gI = 2 * eI - 3 * TI + 1,
          MI = -2 * eI + 3 * TI,
          OI = eI - 2 * TI + QI,
          lI = eI - TI,
          cI = II.r * gI + sI.r * MI + RI.r * OI + WI.r * lI,
          zI = II.g * gI + sI.g * MI + RI.g * OI + WI.g * lI,
          JI = II.b * gI + sI.b * MI + RI.b * OI + WI.b * lI;
        return new AI(cI, zI, JI)
      }
      static Hermite1stDerivative(II, RI, sI, WI, QI) {
        const TI = AI.Black();
        return this.Hermite1stDerivativeToRef(II, RI, sI, WI, QI, TI), TI
      }
      static Hermite1stDerivativeToRef(II, RI, sI, WI, QI, TI) {
        const eI = QI * QI;
        TI.r = 6 * (eI - QI) * II.r + (3 * eI - 4 * QI + 1) * RI.r + 6 * (-eI + QI) * sI.r + (3 * eI - 2 * QI) * WI.r, TI.g = 6 * (eI - QI) * II.g + (3 * eI - 4 * QI + 1) * RI.g + 6 * (-eI + QI) * sI.g + (3 * eI - 2 * QI) * WI.g, TI.b = 6 * (eI - QI) * II.b + (3 * eI - 4 * QI + 1) * RI.b + 6 * (-eI + QI) * sI.b + (3 * eI - 2 * QI) * WI.b
      }
      static Red() {
        return new AI(1, 0, 0)
      }
      static Green() {
        return new AI(0, 1, 0)
      }
      static Blue() {
        return new AI(0, 0, 1)
      }
      static Black() {
        return new AI(0, 0, 0)
      }
      static get BlackReadOnly() {
        return AI._BlackReadOnly
      }
      static White() {
        return new AI(1, 1, 1)
      }
      static Purple() {
        return new AI(.5, 0, .5)
      }
      static Magenta() {
        return new AI(1, 0, 1)
      }
      static Yellow() {
        return new AI(1, 1, 0)
      }
      static Gray() {
        return new AI(.5, .5, .5)
      }
      static Teal() {
        return new AI(0, 1, 1)
      }
      static Random() {
        return new AI(Math.random(), Math.random(), Math.random())
      }
    }
    AI._V8PerformanceHack = new AI(.5, .5, .5), AI._BlackReadOnly = AI.Black();
    class cI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = II, this.g = RI, this.b = sI, this.a = WI
      }
      AeI() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return II[RI] = this.r, II[RI + 1] = this.g, II[RI + 2] = this.b, II[RI + 3] = this.a, this
      }
      eA(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = II[RI], this.g = II[RI + 1], this.b = II[RI + 2], this.a = II[RI + 3], this
      }
      equals(II) {
        return II && this.r === II.r && this.g === II.g && this.b === II.b && this.a === II.a
      }
      add(II) {
        return new cI(this.r + II.r, this.g + II.g, this.b + II.b, this.a + II.a)
      }
      addToRef(II, RI) {
        return RI.r = this.r + II.r, RI.g = this.g + II.g, RI.b = this.b + II.b, RI.a = this.a + II.a, RI
      }
      addInPlace(II) {
        return this.r += II.r, this.g += II.g, this.b += II.b, this.a += II.a, this
      }
      addInPlaceFromFloats(II, RI, sI, WI) {
        return this.r += II, this.g += RI, this.b += sI, this.a += WI, this
      }
      subtract(II) {
        return new cI(this.r - II.r, this.g - II.g, this.b - II.b, this.a - II.a)
      }
      subtractToRef(II, RI) {
        return RI.r = this.r - II.r, RI.g = this.g - II.g, RI.b = this.b - II.b, RI.a = this.a - II.a, RI
      }
      MOI(II) {
        return this.r -= II.r, this.g -= II.g, this.b -= II.b, this.a -= II.a, this
      }
      subtractFromFloats(II, RI, sI, WI) {
        return new cI(this.r - II, this.g - RI, this.b - sI, this.a - WI)
      }
      subtractFromFloatsToRef(II, RI, sI, WI, QI) {
        return QI.r = this.r - II, QI.g = this.g - RI, QI.b = this.b - sI, QI.a = this.a - WI, QI
      }
      scale(II) {
        return new cI(this.r * II, this.g * II, this.b * II, this.a * II)
      }
      scaleInPlace(II) {
        return this.r *= II, this.g *= II, this.b *= II, this.a *= II, this
      }
      scaleToRef(II, RI) {
        return RI.r = this.r * II, RI.g = this.g * II, RI.b = this.b * II, RI.a = this.a * II, RI
      }
      scaleAndAddToRef(II, RI) {
        return RI.r += this.r * II, RI.g += this.g * II, RI.b += this.b * II, RI.a += this.a * II, RI
      }
      clampToRef() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        return sI.r = (0, TI.Clamp)(this.r, II, RI), sI.g = (0, TI.Clamp)(this.g, II, RI), sI.b = (0, TI.Clamp)(this.b, II, RI), sI.a = (0, TI.Clamp)(this.a, II, RI), sI
      }
      multiply(II) {
        return new cI(this.r * II.r, this.g * II.g, this.b * II.b, this.a * II.a)
      }
      multiplyToRef(II, RI) {
        return RI.r = this.r * II.r, RI.g = this.g * II.g, RI.b = this.b * II.b, RI.a = this.a * II.a, RI
      }
      multiplyInPlace(II) {
        return this.r *= II.r, this.g *= II.g, this.b *= II.b, this.a *= II.a, this
      }
      multiplyByFloats(II, RI, sI, WI) {
        return new cI(this.r * II, this.g * RI, this.b * sI, this.a * WI)
      }
      divide(II) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(II, RI) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(II) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(II) {
        return this.r = Math.min(this.r, II.r), this.g = Math.min(this.g, II.g), this.b = Math.min(this.b, II.b), this.a = Math.min(this.a, II.a), this
      }
      maximizeInPlace(II) {
        return this.r = Math.max(this.r, II.r), this.g = Math.max(this.g, II.g), this.b = Math.max(this.b, II.b), this.a = Math.max(this.a, II.a), this
      }
      minimizeInPlaceFromFloats(II, RI, sI, WI) {
        return this.r = Math.min(II, this.r), this.g = Math.min(RI, this.g), this.b = Math.min(sI, this.b), this.a = Math.min(WI, this.a), this
      }
      maximizeInPlaceFromFloats(II, RI, sI, WI) {
        return this.r = Math.max(II, this.r), this.g = Math.max(RI, this.g), this.b = Math.max(sI, this.b), this.a = Math.max(WI, this.a), this
      }
      floorToRef(II) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(II) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      gq() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(II) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QI.c;
        return (0, TI.WithinEpsilon)(this.r, II.r, RI) && (0, TI.WithinEpsilon)(this.g, II.g, RI) && (0, TI.WithinEpsilon)(this.b, II.b, RI) && (0, TI.WithinEpsilon)(this.a, II.a, RI)
      }
      BOI(II, RI, sI, WI) {
        return this.r === II && this.g === RI && this.b === sI && this.a === WI
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let II = 255 * this.r | 0;
        return II = 397 * II ^ 255 * this.g, II = 397 * II ^ 255 * this.b, II = 397 * II ^ 255 * this.a, II
      }
      clone() {
        return (new cI).VV(this)
      }
      VV(II) {
        return this.r = II.r, this.g = II.g, this.b = II.b, this.a = II.a, this
      }
      GsI(II, RI, sI, WI) {
        return this.r = II, this.g = RI, this.b = sI, this.a = WI, this
      }
      set(II, RI, sI, WI) {
        return this.GsI(II, RI, sI, WI)
      }
      qsI(II) {
        return this.r = this.g = this.b = this.a = II, this
      }
      toHexString() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = Math.round(255 * this.r),
          sI = Math.round(255 * this.g),
          WI = Math.round(255 * this.b);
        if (II) return "#" + (0, TI.ToHex)(RI) + (0, TI.ToHex)(sI) + (0, TI.ToHex)(WI);
        const QI = Math.round(255 * this.a);
        return "#" + (0, TI.ToHex)(RI) + (0, TI.ToHex)(sI) + (0, TI.ToHex)(WI) + (0, TI.ToHex)(QI)
      }
      fromHexString(II) {
        return "#" !== II.substring(0, 1) || 9 !== II.length && 7 !== II.length || (this.r = parseInt(II.substring(1, 3), 16) / 255, this.g = parseInt(II.substring(3, 5), 16) / 255, this.b = parseInt(II.substring(5, 7), 16) / 255, 9 === II.length && (this.a = parseInt(II.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = new cI;
        return this.toLinearSpaceToRef(RI, II), RI
      }
      toLinearSpaceToRef(II) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (II.r = MI(this.r), II.g = MI(this.g), II.b = MI(this.b)) : (II.r = gI(this.r), II.g = gI(this.g), II.b = gI(this.b)), II.a = this.a, this
      }
      toGammaSpace() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const RI = new cI;
        return this.toGammaSpaceToRef(RI, II), RI
      }
      toGammaSpaceToRef(II) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (II.r = lI(this.r), II.g = lI(this.g), II.b = lI(this.b)) : (II.r = OI(this.r), II.g = OI(this.g), II.b = OI(this.b)), II.a = this.a, this
      }
      static FromHexString(II) {
        return "#" !== II.substring(0, 1) || 9 !== II.length && 7 !== II.length ? new cI(0, 0, 0, 0) : new cI(0, 0, 0, 1).fromHexString(II)
      }
      static Lerp(II, RI, sI) {
        return cI.LerpToRef(II, RI, sI, new cI)
      }
      static LerpToRef(II, RI, sI, WI) {
        return WI.r = II.r + (RI.r - II.r) * sI, WI.g = II.g + (RI.g - II.g) * sI, WI.b = II.b + (RI.b - II.b) * sI, WI.a = II.a + (RI.a - II.a) * sI, WI
      }
      static Hermite(II, RI, sI, WI, QI) {
        const TI = QI * QI,
          eI = QI * TI,
          gI = 2 * eI - 3 * TI + 1,
          MI = -2 * eI + 3 * TI,
          OI = eI - 2 * TI + QI,
          lI = eI - TI,
          AI = II.r * gI + sI.r * MI + RI.r * OI + WI.r * lI,
          zI = II.g * gI + sI.g * MI + RI.g * OI + WI.g * lI,
          JI = II.b * gI + sI.b * MI + RI.b * OI + WI.b * lI,
          qI = II.a * gI + sI.a * MI + RI.a * OI + WI.a * lI;
        return new cI(AI, zI, JI, qI)
      }
      static Hermite1stDerivative(II, RI, sI, WI, QI) {
        const TI = new cI;
        return this.Hermite1stDerivativeToRef(II, RI, sI, WI, QI, TI), TI
      }
      static Hermite1stDerivativeToRef(II, RI, sI, WI, QI, TI) {
        const eI = QI * QI;
        TI.r = 6 * (eI - QI) * II.r + (3 * eI - 4 * QI + 1) * RI.r + 6 * (-eI + QI) * sI.r + (3 * eI - 2 * QI) * WI.r, TI.g = 6 * (eI - QI) * II.g + (3 * eI - 4 * QI + 1) * RI.g + 6 * (-eI + QI) * sI.g + (3 * eI - 2 * QI) * WI.g, TI.b = 6 * (eI - QI) * II.b + (3 * eI - 4 * QI + 1) * RI.b + 6 * (-eI + QI) * sI.b + (3 * eI - 2 * QI) * WI.b, TI.a = 6 * (eI - QI) * II.a + (3 * eI - 4 * QI + 1) * RI.a + 6 * (-eI + QI) * sI.a + (3 * eI - 2 * QI) * WI.a
      }
      static FromColor3(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new cI(II.r, II.g, II.b, RI)
      }
      static FromArray(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new cI(II[RI], II[RI + 1], II[RI + 2], II[RI + 3])
      }
      static FromArrayToRef(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          sI = arguments.length > 2 ? arguments[2] : void 0;
        sI.r = II[RI], sI.g = II[RI + 1], sI.b = II[RI + 2], sI.a = II[RI + 3]
      }
      static FromInts(II, RI, sI, WI) {
        return new cI(II / 255, RI / 255, sI / 255, WI / 255)
      }
      static CheckColors4(II, RI) {
        if (II.length === 3 * RI) {
          const RI = [];
          for (let sI = 0; sI < II.length; sI += 3) {
            const WI = sI / 3 * 4;
            RI[WI] = II[sI], RI[WI + 1] = II[sI + 1], RI[WI + 2] = II[sI + 2], RI[WI + 3] = 1
          }
          return RI
        }
        return II
      }
    }
    cI._V8PerformanceHack = new cI(.5, .5, .5, .5);
    class zI {}
    zI.Color3 = (0, WI.c)(3, AI.Black), zI.Color4 = (0, WI.c)(3, (() => new cI(0, 0, 0, 0)));
    let JI = !1;

    function qI() {
      JI || (JI = !0, Object.defineProperties(AI.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(cI.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, eI.e)("BABYLON.Color3", AI), (0, eI.e)("BABYLON.Color4", cI))
    }
  },
  40249: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      e: () => WI,
      g: () => QI
    });
    const WI = 1 / 2.2,
      QI = 2.2;
    Math.sqrt(5);
    let TI = .001
  },
  40271: (II, RI, sI) => {
    function WI(II) {
      return parseInt(II.toString().replace(/\W/g, ""))
    }

    function QI(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(II - RI) <= sI
    }

    function TI(II, RI, sI) {
      let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return II < RI - WI || II > sI + WI
    }

    function eI(II, RI) {
      return II === RI ? II : Math.random() * (RI - II) + II
    }

    function gI(II, RI, sI) {
      return II + (RI - II) * sI
    }

    function MI(II, RI, sI) {
      let WI = XI(RI - II, 360);
      return WI > 180 && (WI -= 360), II + WI * cI(sI)
    }

    function OI(II, RI, sI) {
      let WI;
      return WI = II != RI ? cI((sI - II) / (RI - II)) : 0, WI
    }

    function lI(II, RI, sI, WI, QI) {
      const TI = QI * QI,
        eI = QI * TI;
      return II * (2 * eI - 3 * TI + 1) + sI * (-2 * eI + 3 * TI) + RI * (eI - 2 * TI + QI) + WI * (eI - TI)
    }

    function AI(II, RI, sI, WI, QI) {
      const TI = QI * QI;
      return 6 * (TI - QI) * II + (3 * TI - 4 * QI + 1) * RI + 6 * (-TI + QI) * sI + (3 * TI - 2 * QI) * WI
    }

    function cI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(sI, Math.max(RI, II))
    }

    function zI(II) {
      return II -= 2 * Math.PI * Math.floor((II + Math.PI) / (2 * Math.PI))
    }

    function JI(II) {
      const RI = II.toString(16);
      return II <= 15 ? ("0" + RI).toUpperCase() : RI.toUpperCase()
    }

    function qI(II) {
      if (Math.log2) return Math.floor(Math.log2(II));
      if (II < 0) return NaN;
      if (0 === II) return -1 / 0;
      let RI = 0;
      if (II < 1) {
        for (; II < 1;) RI++, II *= 2;
        RI = -RI
      } else if (II > 1)
        for (; II > 1;) RI++, II = Math.floor(II / 2);
      return RI
    }

    function XI(II, RI) {
      return II - Math.floor(II / RI) * RI
    }

    function wI(II, RI, sI) {
      return (II - RI) / (sI - RI)
    }

    function EI(II, RI, sI) {
      return II * (sI - RI) + RI
    }

    function kI(II, RI) {
      let sI = XI(RI - II, 360);
      return sI > 180 && (sI -= 360), sI
    }

    function bI(II, RI) {
      const sI = XI(II, 2 * RI);
      return RI - Math.abs(sI - RI)
    }

    function xI(II, RI, sI) {
      let WI = cI(sI);
      return WI = -2 * WI * WI * WI + 3 * WI * WI, RI * WI + II * (1 - WI)
    }

    function SI(II, RI, sI) {
      let WI;
      return WI = Math.abs(RI - II) <= sI ? RI : II + Math.sign(RI - II) * sI, WI
    }

    function HI(II, RI, sI) {
      const WI = kI(II, RI);
      let QI;
      return QI = -sI < WI && WI < sI ? RI : SI(II, RI = II + WI, sI), QI
    }

    function pI(II, RI, sI) {
      return (II - RI) / (sI - RI)
    }

    function vI(II, RI, sI) {
      return (sI - RI) * II + RI
    }

    function KI(II, RI) {
      const sI = II % RI;
      return 0 === sI ? RI : KI(RI, sI)
    }
    sI.r(RI), sI.d(RI, {
      Clamp: () => cI,
      DeltaAngle: () => kI,
      Denormalize: () => EI,
      ExtractAsInt: () => WI,
      Hermite: () => lI,
      Hermite1stDerivative: () => AI,
      HighestCommonFactor: () => KI,
      ILog2: () => qI,
      InverseLerp: () => OI,
      Lerp: () => gI,
      LerpAngle: () => MI,
      MoveTowards: () => SI,
      MoveTowardsAngle: () => HI,
      Normalize: () => wI,
      NormalizeRadians: () => zI,
      OutsideRange: () => TI,
      PercentToRange: () => vI,
      PingPong: () => bI,
      RandomRange: () => eI,
      RangeToPercent: () => pI,
      Repeat: () => XI,
      SmoothStep: () => xI,
      ToHex: () => JI,
      WithinEpsilon: () => QI
    })
  },
  40251: (II, RI, sI) => {
    function WI(II, RI) {
      const sI = [];
      for (let WI = 0; WI < II; ++WI) sI.push(RI());
      return sI
    }

    function QI(II, RI) {
      return WI(II, RI)
    }
    sI.d(RI, {
      c: () => WI,
      g: () => QI,
      h: () => eI
    });
    const TI = ["push", "splice", "pop", "shift", "unshift"];

    function eI(II, RI) {
      const sI = TI.map((sI => function(II, RI, sI) {
        const WI = II[RI];
        if ("function" !== typeof WI) return null;
        const QI = function() {
          const WI = II.length,
            TI = QI.previous.apply(II, arguments);
          return sI(RI, WI), TI
        };
        return WI.next = QI, QI.previous = WI, II[RI] = QI, () => {
          const sI = QI.previous;
          if (!sI) return;
          const WI = QI.next;
          WI ? (sI.next = WI, WI.previous = sI) : (sI.next = void 0, II[RI] = sI), QI.next = void 0, QI.previous = void 0
        }
      }(II, sI, RI)));
      return () => {
        for (const II of sI) II?.()
      }
    }
  },
  40277: (II, RI, sI) => {
    sI.d(RI, {
      c: () => TI,
      e: () => QI
    });
    const WI = {};

    function QI(II, RI) {
      WI[II] = RI
    }

    function TI(II) {
      return WI[II]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);