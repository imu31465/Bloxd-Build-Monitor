export const id = 272;
export const ids = [272];
export const modules = {
  39268: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => cC,
      f: () => hC,
      g: () => rC,
      j: () => kC
    });
    var oC = lC(39150),
      aC = lC(39147),
      PC = lC(39177),
      AC = lC(39182);

    function KC(CC) {
      return Math.pow(CC, aC.i)
    }

    function LC(CC) {
      return CC <= .04045 ? .0773993808 * CC : Math.pow(.947867299 * (CC + .055), 2.4)
    }

    function vC(CC) {
      return Math.pow(CC, aC.e)
    }

    function bC(CC) {
      return CC <= .0031308 ? 12.92 * CC : 1.055 * Math.pow(CC, .41666) - .055
    }
    class cC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = CC, this.g = DC, this.b = lC
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let CC = 255 * this.r | 0;
        return CC = 397 * CC ^ 255 * this.g, CC = 397 * CC ^ 255 * this.b, CC
      }
      toArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return CC[DC] = this.r, CC[DC + 1] = this.g, CC[DC + 2] = this.b, this
      }
      Nb(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return cC.FromArrayToRef(CC, DC, this), this
      }
      toColor4() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new hC(this.r, this.g, this.b, CC)
      }
      OaC() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(CC) {
        return new cC(this.r * CC.r, this.g * CC.g, this.b * CC.b)
      }
      multiplyToRef(CC, DC) {
        return DC.r = this.r * CC.r, DC.g = this.g * CC.g, DC.b = this.b * CC.b, DC
      }
      multiplyInPlace(CC) {
        return this.r *= CC.r, this.g *= CC.g, this.b *= CC.b, this
      }
      multiplyByFloats(CC, DC, lC) {
        return new cC(this.r * CC, this.g * DC, this.b * lC)
      }
      divide(CC) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(CC, DC) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(CC) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(CC) {
        return this.minimizeInPlaceFromFloats(CC.r, CC.g, CC.b)
      }
      maximizeInPlace(CC) {
        return this.maximizeInPlaceFromFloats(CC.r, CC.g, CC.b)
      }
      minimizeInPlaceFromFloats(CC, DC, lC) {
        return this.r = Math.min(CC, this.r), this.g = Math.min(DC, this.g), this.b = Math.min(lC, this.b), this
      }
      maximizeInPlaceFromFloats(CC, DC, lC) {
        return this.r = Math.max(CC, this.r), this.g = Math.max(DC, this.g), this.b = Math.max(lC, this.b), this
      }
      floorToRef(CC) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(CC) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(CC) {
        return CC && this.r === CC.r && this.g === CC.g && this.b === CC.b
      }
      equalsFloats(CC, DC, lC) {
        return this.ILC(CC, DC, lC)
      }
      ILC(CC, DC, lC) {
        return this.r === CC && this.g === DC && this.b === lC
      }
      equalsWithEpsilon(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC.c;
        return (0, PC.WithinEpsilon)(this.r, CC.r, DC) && (0, PC.WithinEpsilon)(this.g, CC.g, DC) && (0, PC.WithinEpsilon)(this.b, CC.b, DC)
      }
      gr() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(CC) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(CC) {
        return new cC(this.r * CC, this.g * CC, this.b * CC)
      }
      scaleInPlace(CC) {
        return this.r *= CC, this.g *= CC, this.b *= CC, this
      }
      scaleToRef(CC, DC) {
        return DC.r = this.r * CC, DC.g = this.g * CC, DC.b = this.b * CC, DC
      }
      scaleAndAddToRef(CC, DC) {
        return DC.r += this.r * CC, DC.g += this.g * CC, DC.b += this.b * CC, DC
      }
      clampToRef() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        return lC.r = (0, PC.Clamp)(this.r, CC, DC), lC.g = (0, PC.Clamp)(this.g, CC, DC), lC.b = (0, PC.Clamp)(this.b, CC, DC), lC
      }
      add(CC) {
        return new cC(this.r + CC.r, this.g + CC.g, this.b + CC.b)
      }
      addInPlace(CC) {
        return this.r += CC.r, this.g += CC.g, this.b += CC.b, this
      }
      addInPlaceFromFloats(CC, DC, lC) {
        return this.r += CC, this.g += DC, this.b += lC, this
      }
      addToRef(CC, DC) {
        return DC.r = this.r + CC.r, DC.g = this.g + CC.g, DC.b = this.b + CC.b, DC
      }
      subtract(CC) {
        return new cC(this.r - CC.r, this.g - CC.g, this.b - CC.b)
      }
      subtractToRef(CC, DC) {
        return DC.r = this.r - CC.r, DC.g = this.g - CC.g, DC.b = this.b - CC.b, DC
      }
      fKC(CC) {
        return this.r -= CC.r, this.g -= CC.g, this.b -= CC.b, this
      }
      subtractFromFloats(CC, DC, lC) {
        return new cC(this.r - CC, this.g - DC, this.b - lC)
      }
      subtractFromFloatsToRef(CC, DC, lC, oC) {
        return oC.r = this.r - CC, oC.g = this.g - DC, oC.b = this.b - lC, oC
      }
      clone() {
        return new cC(this.r, this.g, this.b)
      }
      mF(CC) {
        return this.r = CC.r, this.g = CC.g, this.b = CC.b, this
      }
      ZDC(CC, DC, lC) {
        return this.r = CC, this.g = DC, this.b = lC, this
      }
      set(CC, DC, lC) {
        return this.ZDC(CC, DC, lC)
      }
      pCC(CC) {
        return this.r = this.g = this.b = CC, this
      }
      toHexString() {
        const CC = Math.round(255 * this.r),
          DC = Math.round(255 * this.g),
          lC = Math.round(255 * this.b);
        return "#" + (0, PC.ToHex)(CC) + (0, PC.ToHex)(DC) + (0, PC.ToHex)(lC)
      }
      fromHexString(CC) {
        return "#" !== CC.substring(0, 1) || 7 !== CC.length || (this.r = parseInt(CC.substring(1, 3), 16) / 255, this.g = parseInt(CC.substring(3, 5), 16) / 255, this.b = parseInt(CC.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new cC)
      }
      toHSVToRef(CC) {
        const DC = this.r,
          lC = this.g,
          oC = this.b,
          aC = Math.max(DC, lC, oC),
          PC = Math.min(DC, lC, oC);
        let AC = 0,
          KC = 0;
        const LC = aC,
          vC = aC - PC;
        return 0 !== aC && (KC = vC / aC), aC != PC && (aC == DC ? (AC = (lC - oC) / vC, lC < oC && (AC += 6)) : aC == lC ? AC = (oC - DC) / vC + 2 : aC == oC && (AC = (DC - lC) / vC + 4), AC *= 60), CC.r = AC, CC.g = KC, CC.b = LC, CC
      }
      toLinearSpace() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = new cC;
        return this.toLinearSpaceToRef(DC, CC), DC
      }
      toLinearSpaceToRef(CC) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (CC.r = LC(this.r), CC.g = LC(this.g), CC.b = LC(this.b)) : (CC.r = KC(this.r), CC.g = KC(this.g), CC.b = KC(this.b)), this
      }
      toGammaSpace() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = new cC;
        return this.toGammaSpaceToRef(DC, CC), DC
      }
      toGammaSpaceToRef(CC) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (CC.r = bC(this.r), CC.g = bC(this.g), CC.b = bC(this.b)) : (CC.r = vC(this.r), CC.g = vC(this.g), CC.b = vC(this.b)), this
      }
      static HSVtoRGBToRef(CC, DC, lC, oC) {
        const aC = lC * DC,
          PC = CC / 60,
          AC = aC * (1 - Math.abs(PC % 2 - 1));
        let KC = 0,
          LC = 0,
          vC = 0;
        PC >= 0 && PC <= 1 ? (KC = aC, LC = AC) : PC >= 1 && PC <= 2 ? (KC = AC, LC = aC) : PC >= 2 && PC <= 3 ? (LC = aC, vC = AC) : PC >= 3 && PC <= 4 ? (LC = AC, vC = aC) : PC >= 4 && PC <= 5 ? (KC = AC, vC = aC) : PC >= 5 && PC <= 6 && (KC = aC, vC = AC);
        const bC = lC - aC;
        return oC.r = KC + bC, oC.g = LC + bC, oC.b = vC + bC, oC
      }
      static FromHSV(CC, DC, lC) {
        const oC = new cC(0, 0, 0);
        return cC.HSVtoRGBToRef(CC, DC, lC, oC), oC
      }
      static FromHexString(CC) {
        return new cC(0, 0, 0).fromHexString(CC)
      }
      static FromArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new cC(CC[DC], CC[DC + 1], CC[DC + 2])
      }
      static FromArrayToRef(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        lC.r = CC[DC], lC.g = CC[DC + 1], lC.b = CC[DC + 2]
      }
      static FromInts(CC, DC, lC) {
        return new cC(CC / 255, DC / 255, lC / 255)
      }
      static Lerp(CC, DC, lC) {
        const oC = new cC(0, 0, 0);
        return cC.LerpToRef(CC, DC, lC, oC), oC
      }
      static LerpToRef(CC, DC, lC, oC) {
        oC.r = CC.r + (DC.r - CC.r) * lC, oC.g = CC.g + (DC.g - CC.g) * lC, oC.b = CC.b + (DC.b - CC.b) * lC
      }
      static Hermite(CC, DC, lC, oC, aC) {
        const PC = aC * aC,
          AC = aC * PC,
          KC = 2 * AC - 3 * PC + 1,
          LC = -2 * AC + 3 * PC,
          vC = AC - 2 * PC + aC,
          bC = AC - PC,
          hC = CC.r * KC + lC.r * LC + DC.r * vC + oC.r * bC,
          kC = CC.g * KC + lC.g * LC + DC.g * vC + oC.g * bC,
          QC = CC.b * KC + lC.b * LC + DC.b * vC + oC.b * bC;
        return new cC(hC, kC, QC)
      }
      static Hermite1stDerivative(CC, DC, lC, oC, aC) {
        const PC = cC.Black();
        return this.Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC), PC
      }
      static Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC) {
        const AC = aC * aC;
        PC.r = 6 * (AC - aC) * CC.r + (3 * AC - 4 * aC + 1) * DC.r + 6 * (-AC + aC) * lC.r + (3 * AC - 2 * aC) * oC.r, PC.g = 6 * (AC - aC) * CC.g + (3 * AC - 4 * aC + 1) * DC.g + 6 * (-AC + aC) * lC.g + (3 * AC - 2 * aC) * oC.g, PC.b = 6 * (AC - aC) * CC.b + (3 * AC - 4 * aC + 1) * DC.b + 6 * (-AC + aC) * lC.b + (3 * AC - 2 * aC) * oC.b
      }
      static Red() {
        return new cC(1, 0, 0)
      }
      static Green() {
        return new cC(0, 1, 0)
      }
      static Blue() {
        return new cC(0, 0, 1)
      }
      static Black() {
        return new cC(0, 0, 0)
      }
      static get BlackReadOnly() {
        return cC._BlackReadOnly
      }
      static White() {
        return new cC(1, 1, 1)
      }
      static Purple() {
        return new cC(.5, 0, .5)
      }
      static Magenta() {
        return new cC(1, 0, 1)
      }
      static Yellow() {
        return new cC(1, 1, 0)
      }
      static Gray() {
        return new cC(.5, .5, .5)
      }
      static Teal() {
        return new cC(0, 1, 1)
      }
      static Random() {
        return new cC(Math.random(), Math.random(), Math.random())
      }
    }
    cC._V8PerformanceHack = new cC(.5, .5, .5), cC._BlackReadOnly = cC.Black();
    class hC {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = CC, this.g = DC, this.b = lC, this.a = oC
      }
      OaC() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return CC[DC] = this.r, CC[DC + 1] = this.g, CC[DC + 2] = this.b, CC[DC + 3] = this.a, this
      }
      Nb(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = CC[DC], this.g = CC[DC + 1], this.b = CC[DC + 2], this.a = CC[DC + 3], this
      }
      equals(CC) {
        return CC && this.r === CC.r && this.g === CC.g && this.b === CC.b && this.a === CC.a
      }
      add(CC) {
        return new hC(this.r + CC.r, this.g + CC.g, this.b + CC.b, this.a + CC.a)
      }
      addToRef(CC, DC) {
        return DC.r = this.r + CC.r, DC.g = this.g + CC.g, DC.b = this.b + CC.b, DC.a = this.a + CC.a, DC
      }
      addInPlace(CC) {
        return this.r += CC.r, this.g += CC.g, this.b += CC.b, this.a += CC.a, this
      }
      addInPlaceFromFloats(CC, DC, lC, oC) {
        return this.r += CC, this.g += DC, this.b += lC, this.a += oC, this
      }
      subtract(CC) {
        return new hC(this.r - CC.r, this.g - CC.g, this.b - CC.b, this.a - CC.a)
      }
      subtractToRef(CC, DC) {
        return DC.r = this.r - CC.r, DC.g = this.g - CC.g, DC.b = this.b - CC.b, DC.a = this.a - CC.a, DC
      }
      fKC(CC) {
        return this.r -= CC.r, this.g -= CC.g, this.b -= CC.b, this.a -= CC.a, this
      }
      subtractFromFloats(CC, DC, lC, oC) {
        return new hC(this.r - CC, this.g - DC, this.b - lC, this.a - oC)
      }
      subtractFromFloatsToRef(CC, DC, lC, oC, aC) {
        return aC.r = this.r - CC, aC.g = this.g - DC, aC.b = this.b - lC, aC.a = this.a - oC, aC
      }
      scale(CC) {
        return new hC(this.r * CC, this.g * CC, this.b * CC, this.a * CC)
      }
      scaleInPlace(CC) {
        return this.r *= CC, this.g *= CC, this.b *= CC, this.a *= CC, this
      }
      scaleToRef(CC, DC) {
        return DC.r = this.r * CC, DC.g = this.g * CC, DC.b = this.b * CC, DC.a = this.a * CC, DC
      }
      scaleAndAddToRef(CC, DC) {
        return DC.r += this.r * CC, DC.g += this.g * CC, DC.b += this.b * CC, DC.a += this.a * CC, DC
      }
      clampToRef() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        return lC.r = (0, PC.Clamp)(this.r, CC, DC), lC.g = (0, PC.Clamp)(this.g, CC, DC), lC.b = (0, PC.Clamp)(this.b, CC, DC), lC.a = (0, PC.Clamp)(this.a, CC, DC), lC
      }
      multiply(CC) {
        return new hC(this.r * CC.r, this.g * CC.g, this.b * CC.b, this.a * CC.a)
      }
      multiplyToRef(CC, DC) {
        return DC.r = this.r * CC.r, DC.g = this.g * CC.g, DC.b = this.b * CC.b, DC.a = this.a * CC.a, DC
      }
      multiplyInPlace(CC) {
        return this.r *= CC.r, this.g *= CC.g, this.b *= CC.b, this.a *= CC.a, this
      }
      multiplyByFloats(CC, DC, lC, oC) {
        return new hC(this.r * CC, this.g * DC, this.b * lC, this.a * oC)
      }
      divide(CC) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(CC, DC) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(CC) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(CC) {
        return this.r = Math.min(this.r, CC.r), this.g = Math.min(this.g, CC.g), this.b = Math.min(this.b, CC.b), this.a = Math.min(this.a, CC.a), this
      }
      maximizeInPlace(CC) {
        return this.r = Math.max(this.r, CC.r), this.g = Math.max(this.g, CC.g), this.b = Math.max(this.b, CC.b), this.a = Math.max(this.a, CC.a), this
      }
      minimizeInPlaceFromFloats(CC, DC, lC, oC) {
        return this.r = Math.min(CC, this.r), this.g = Math.min(DC, this.g), this.b = Math.min(lC, this.b), this.a = Math.min(oC, this.a), this
      }
      maximizeInPlaceFromFloats(CC, DC, lC, oC) {
        return this.r = Math.max(CC, this.r), this.g = Math.max(DC, this.g), this.b = Math.max(lC, this.b), this.a = Math.max(oC, this.a), this
      }
      floorToRef(CC) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(CC) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      gr() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(CC) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC.c;
        return (0, PC.WithinEpsilon)(this.r, CC.r, DC) && (0, PC.WithinEpsilon)(this.g, CC.g, DC) && (0, PC.WithinEpsilon)(this.b, CC.b, DC) && (0, PC.WithinEpsilon)(this.a, CC.a, DC)
      }
      ILC(CC, DC, lC, oC) {
        return this.r === CC && this.g === DC && this.b === lC && this.a === oC
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let CC = 255 * this.r | 0;
        return CC = 397 * CC ^ 255 * this.g, CC = 397 * CC ^ 255 * this.b, CC = 397 * CC ^ 255 * this.a, CC
      }
      clone() {
        return (new hC).mF(this)
      }
      mF(CC) {
        return this.r = CC.r, this.g = CC.g, this.b = CC.b, this.a = CC.a, this
      }
      ZDC(CC, DC, lC, oC) {
        return this.r = CC, this.g = DC, this.b = lC, this.a = oC, this
      }
      set(CC, DC, lC, oC) {
        return this.ZDC(CC, DC, lC, oC)
      }
      pCC(CC) {
        return this.r = this.g = this.b = this.a = CC, this
      }
      toHexString() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = Math.round(255 * this.r),
          lC = Math.round(255 * this.g),
          oC = Math.round(255 * this.b);
        if (CC) return "#" + (0, PC.ToHex)(DC) + (0, PC.ToHex)(lC) + (0, PC.ToHex)(oC);
        const aC = Math.round(255 * this.a);
        return "#" + (0, PC.ToHex)(DC) + (0, PC.ToHex)(lC) + (0, PC.ToHex)(oC) + (0, PC.ToHex)(aC)
      }
      fromHexString(CC) {
        return "#" !== CC.substring(0, 1) || 9 !== CC.length && 7 !== CC.length || (this.r = parseInt(CC.substring(1, 3), 16) / 255, this.g = parseInt(CC.substring(3, 5), 16) / 255, this.b = parseInt(CC.substring(5, 7), 16) / 255, 9 === CC.length && (this.a = parseInt(CC.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = new hC;
        return this.toLinearSpaceToRef(DC, CC), DC
      }
      toLinearSpaceToRef(CC) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (CC.r = LC(this.r), CC.g = LC(this.g), CC.b = LC(this.b)) : (CC.r = KC(this.r), CC.g = KC(this.g), CC.b = KC(this.b)), CC.a = this.a, this
      }
      toGammaSpace() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const DC = new hC;
        return this.toGammaSpaceToRef(DC, CC), DC
      }
      toGammaSpaceToRef(CC) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (CC.r = bC(this.r), CC.g = bC(this.g), CC.b = bC(this.b)) : (CC.r = vC(this.r), CC.g = vC(this.g), CC.b = vC(this.b)), CC.a = this.a, this
      }
      static FromHexString(CC) {
        return "#" !== CC.substring(0, 1) || 9 !== CC.length && 7 !== CC.length ? new hC(0, 0, 0, 0) : new hC(0, 0, 0, 1).fromHexString(CC)
      }
      static Lerp(CC, DC, lC) {
        return hC.LerpToRef(CC, DC, lC, new hC)
      }
      static LerpToRef(CC, DC, lC, oC) {
        return oC.r = CC.r + (DC.r - CC.r) * lC, oC.g = CC.g + (DC.g - CC.g) * lC, oC.b = CC.b + (DC.b - CC.b) * lC, oC.a = CC.a + (DC.a - CC.a) * lC, oC
      }
      static Hermite(CC, DC, lC, oC, aC) {
        const PC = aC * aC,
          AC = aC * PC,
          KC = 2 * AC - 3 * PC + 1,
          LC = -2 * AC + 3 * PC,
          vC = AC - 2 * PC + aC,
          bC = AC - PC,
          cC = CC.r * KC + lC.r * LC + DC.r * vC + oC.r * bC,
          kC = CC.g * KC + lC.g * LC + DC.g * vC + oC.g * bC,
          QC = CC.b * KC + lC.b * LC + DC.b * vC + oC.b * bC,
          rC = CC.a * KC + lC.a * LC + DC.a * vC + oC.a * bC;
        return new hC(cC, kC, QC, rC)
      }
      static Hermite1stDerivative(CC, DC, lC, oC, aC) {
        const PC = new hC;
        return this.Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC), PC
      }
      static Hermite1stDerivativeToRef(CC, DC, lC, oC, aC, PC) {
        const AC = aC * aC;
        PC.r = 6 * (AC - aC) * CC.r + (3 * AC - 4 * aC + 1) * DC.r + 6 * (-AC + aC) * lC.r + (3 * AC - 2 * aC) * oC.r, PC.g = 6 * (AC - aC) * CC.g + (3 * AC - 4 * aC + 1) * DC.g + 6 * (-AC + aC) * lC.g + (3 * AC - 2 * aC) * oC.g, PC.b = 6 * (AC - aC) * CC.b + (3 * AC - 4 * aC + 1) * DC.b + 6 * (-AC + aC) * lC.b + (3 * AC - 2 * aC) * oC.b, PC.a = 6 * (AC - aC) * CC.a + (3 * AC - 4 * aC + 1) * DC.a + 6 * (-AC + aC) * lC.a + (3 * AC - 2 * aC) * oC.a
      }
      static FromColor3(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new hC(CC.r, CC.g, CC.b, DC)
      }
      static FromArray(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new hC(CC[DC], CC[DC + 1], CC[DC + 2], CC[DC + 3])
      }
      static FromArrayToRef(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          lC = arguments.length > 2 ? arguments[2] : void 0;
        lC.r = CC[DC], lC.g = CC[DC + 1], lC.b = CC[DC + 2], lC.a = CC[DC + 3]
      }
      static FromInts(CC, DC, lC, oC) {
        return new hC(CC / 255, DC / 255, lC / 255, oC / 255)
      }
      static CheckColors4(CC, DC) {
        if (CC.length === 3 * DC) {
          const DC = [];
          for (let lC = 0; lC < CC.length; lC += 3) {
            const oC = lC / 3 * 4;
            DC[oC] = CC[lC], DC[oC + 1] = CC[lC + 1], DC[oC + 2] = CC[lC + 2], DC[oC + 3] = 1
          }
          return DC
        }
        return CC
      }
    }
    hC._V8PerformanceHack = new hC(.5, .5, .5, .5);
    class kC {}
    kC.Color3 = (0, oC.d)(3, cC.Black), kC.Color4 = (0, oC.d)(3, (() => new hC(0, 0, 0, 0)));
    let QC = !1;

    function rC() {
      QC || (QC = !0, Object.defineProperties(cC.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(hC.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, AC.f)("BABYLON.Color3", cC), (0, AC.f)("BABYLON.Color4", hC))
    }
  },
  39147: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      e: () => oC,
      i: () => aC
    });
    const oC = 1 / 2.2,
      aC = 2.2;
    Math.sqrt(5);
    let PC = .001
  },
  39177: (CC, DC, lC) => {
    function oC(CC) {
      return parseInt(CC.toString().replace(/\W/g, ""))
    }

    function aC(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(CC - DC) <= lC
    }

    function PC(CC, DC, lC) {
      let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return CC < DC - oC || CC > lC + oC
    }

    function AC(CC, DC) {
      return CC === DC ? CC : Math.random() * (DC - CC) + CC
    }

    function KC(CC, DC, lC) {
      return CC + (DC - CC) * lC
    }

    function LC(CC, DC, lC) {
      let oC = yC(DC - CC, 360);
      return oC > 180 && (oC -= 360), CC + oC * hC(lC)
    }

    function vC(CC, DC, lC) {
      let oC;
      return oC = CC != DC ? hC((lC - CC) / (DC - CC)) : 0, oC
    }

    function bC(CC, DC, lC, oC, aC) {
      const PC = aC * aC,
        AC = aC * PC;
      return CC * (2 * AC - 3 * PC + 1) + lC * (-2 * AC + 3 * PC) + DC * (AC - 2 * PC + aC) + oC * (AC - PC)
    }

    function cC(CC, DC, lC, oC, aC) {
      const PC = aC * aC;
      return 6 * (PC - aC) * CC + (3 * PC - 4 * aC + 1) * DC + 6 * (-PC + aC) * lC + (3 * PC - 2 * aC) * oC
    }

    function hC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(lC, Math.max(DC, CC))
    }

    function kC(CC) {
      return CC -= 2 * Math.PI * Math.floor((CC + Math.PI) / (2 * Math.PI))
    }

    function QC(CC) {
      const DC = CC.toString(16);
      return CC <= 15 ? ("0" + DC).toUpperCase() : DC.toUpperCase()
    }

    function rC(CC) {
      if (Math.log2) return Math.floor(Math.log2(CC));
      if (CC < 0) return NaN;
      if (0 === CC) return -1 / 0;
      let DC = 0;
      if (CC < 1) {
        for (; CC < 1;) DC++, CC *= 2;
        DC = -DC
      } else if (CC > 1)
        for (; CC > 1;) DC++, CC = Math.floor(CC / 2);
      return DC
    }

    function yC(CC, DC) {
      return CC - Math.floor(CC / DC) * DC
    }

    function iC(CC, DC, lC) {
      return (CC - DC) / (lC - DC)
    }

    function XC(CC, DC, lC) {
      return CC * (lC - DC) + DC
    }

    function RC(CC, DC) {
      let lC = yC(DC - CC, 360);
      return lC > 180 && (lC -= 360), lC
    }

    function EC(CC, DC) {
      const lC = yC(CC, 2 * DC);
      return DC - Math.abs(lC - DC)
    }

    function xC(CC, DC, lC) {
      let oC = hC(lC);
      return oC = -2 * oC * oC * oC + 3 * oC * oC, DC * oC + CC * (1 - oC)
    }

    function nC(CC, DC, lC) {
      let oC;
      return oC = Math.abs(DC - CC) <= lC ? DC : CC + Math.sign(DC - CC) * lC, oC
    }

    function wC(CC, DC, lC) {
      const oC = RC(CC, DC);
      let aC;
      return aC = -lC < oC && oC < lC ? DC : nC(CC, DC = CC + oC, lC), aC
    }

    function uC(CC, DC, lC) {
      return (CC - DC) / (lC - DC)
    }

    function jC(CC, DC, lC) {
      return (lC - DC) * CC + DC
    }

    function SC(CC, DC) {
      const lC = CC % DC;
      return 0 === lC ? DC : SC(DC, lC)
    }
    lC.r(DC), lC.d(DC, {
      Clamp: () => hC,
      DeltaAngle: () => RC,
      Denormalize: () => XC,
      ExtractAsInt: () => oC,
      Hermite: () => bC,
      Hermite1stDerivative: () => cC,
      HighestCommonFactor: () => SC,
      ILog2: () => rC,
      InverseLerp: () => vC,
      Lerp: () => KC,
      LerpAngle: () => LC,
      MoveTowards: () => nC,
      MoveTowardsAngle: () => wC,
      Normalize: () => iC,
      NormalizeRadians: () => kC,
      OutsideRange: () => PC,
      PercentToRange: () => jC,
      PingPong: () => EC,
      RandomRange: () => AC,
      RangeToPercent: () => uC,
      Repeat: () => yC,
      SmoothStep: () => xC,
      ToHex: () => QC,
      WithinEpsilon: () => aC
    })
  },
  39150: (CC, DC, lC) => {
    function oC(CC, DC) {
      const lC = [];
      for (let oC = 0; oC < CC; ++oC) lC.push(DC());
      return lC
    }

    function aC(CC, DC) {
      return oC(CC, DC)
    }
    lC.d(DC, {
      d: () => oC,
      h: () => aC,
      i: () => AC
    });
    const PC = ["push", "splice", "pop", "shift", "unshift"];

    function AC(CC, DC) {
      const lC = PC.map((lC => function(CC, DC, lC) {
        const oC = CC[DC];
        if ("function" !== typeof oC) return null;
        const aC = function() {
          const oC = CC.length,
            PC = aC.previous.apply(CC, arguments);
          return lC(DC, oC), PC
        };
        return oC.next = aC, aC.previous = oC, CC[DC] = aC, () => {
          const lC = aC.previous;
          if (!lC) return;
          const oC = aC.next;
          oC ? (lC.next = oC, oC.previous = lC) : (lC.next = void 0, CC[DC] = lC), aC.next = void 0, aC.previous = void 0
        }
      }(CC, lC, DC)));
      return () => {
        for (const CC of lC) CC?.()
      }
    }
  },
  39182: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => aC
    });
    const oC = {};

    function aC(CC, DC) {
      oC[CC] = DC
    }

    function PC(CC) {
      return oC[CC]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);