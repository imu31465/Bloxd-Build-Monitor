export const id = 278;
export const ids = [278];
export const modules = {
  39509: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => qF,
      h: () => gF,
      j: () => sF,
      k: () => iF
    });
    var HF = pF(39420),
      oF = pF(39416),
      vF = pF(39433),
      WF = pF(39443);

    function tF(FF) {
      return Math.pow(FF, oF.g)
    }

    function KF(FF) {
      return FF <= .04045 ? .0773993808 * FF : Math.pow(.947867299 * (FF + .055), 2.4)
    }

    function zF(FF) {
      return Math.pow(FF, oF.e)
    }

    function CF(FF) {
      return FF <= .0031308 ? 12.92 * FF : 1.055 * Math.pow(FF, .41666) - .055
    }
    class qF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = FF, this.g = jF, this.b = pF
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
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FF[jF] = this.r, FF[jF + 1] = this.g, FF[jF + 2] = this.b, this
      }
      vq(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return qF.FromArrayToRef(FF, jF, this), this
      }
      toColor4() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new gF(this.r, this.g, this.b, FF)
      }
      RvF() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(FF) {
        return new qF(this.r * FF.r, this.g * FF.g, this.b * FF.b)
      }
      multiplyToRef(FF, jF) {
        return jF.r = this.r * FF.r, jF.g = this.g * FF.g, jF.b = this.b * FF.b, jF
      }
      multiplyInPlace(FF) {
        return this.r *= FF.r, this.g *= FF.g, this.b *= FF.b, this
      }
      multiplyByFloats(FF, jF, pF) {
        return new qF(this.r * FF, this.g * jF, this.b * pF)
      }
      divide(FF) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(FF, jF) {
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
      minimizeInPlaceFromFloats(FF, jF, pF) {
        return this.r = Math.min(FF, this.r), this.g = Math.min(jF, this.g), this.b = Math.min(pF, this.b), this
      }
      maximizeInPlaceFromFloats(FF, jF, pF) {
        return this.r = Math.max(FF, this.r), this.g = Math.max(jF, this.g), this.b = Math.max(pF, this.b), this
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
      equalsFloats(FF, jF, pF) {
        return this.wKF(FF, jF, pF)
      }
      wKF(FF, jF, pF) {
        return this.r === FF && this.g === jF && this.b === pF
      }
      equalsWithEpsilon(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF.b;
        return (0, vF.WithinEpsilon)(this.r, FF.r, jF) && (0, vF.WithinEpsilon)(this.g, FF.g, jF) && (0, vF.WithinEpsilon)(this.b, FF.b, jF)
      }
      wi() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(FF) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(FF) {
        return new qF(this.r * FF, this.g * FF, this.b * FF)
      }
      scaleInPlace(FF) {
        return this.r *= FF, this.g *= FF, this.b *= FF, this
      }
      scaleToRef(FF, jF) {
        return jF.r = this.r * FF, jF.g = this.g * FF, jF.b = this.b * FF, jF
      }
      scaleAndAddToRef(FF, jF) {
        return jF.r += this.r * FF, jF.g += this.g * FF, jF.b += this.b * FF, jF
      }
      clampToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        return pF.r = (0, vF.Clamp)(this.r, FF, jF), pF.g = (0, vF.Clamp)(this.g, FF, jF), pF.b = (0, vF.Clamp)(this.b, FF, jF), pF
      }
      add(FF) {
        return new qF(this.r + FF.r, this.g + FF.g, this.b + FF.b)
      }
      addInPlace(FF) {
        return this.r += FF.r, this.g += FF.g, this.b += FF.b, this
      }
      addInPlaceFromFloats(FF, jF, pF) {
        return this.r += FF, this.g += jF, this.b += pF, this
      }
      addToRef(FF, jF) {
        return jF.r = this.r + FF.r, jF.g = this.g + FF.g, jF.b = this.b + FF.b, jF
      }
      subtract(FF) {
        return new qF(this.r - FF.r, this.g - FF.g, this.b - FF.b)
      }
      subtractToRef(FF, jF) {
        return jF.r = this.r - FF.r, jF.g = this.g - FF.g, jF.b = this.b - FF.b, jF
      }
      ZKF(FF) {
        return this.r -= FF.r, this.g -= FF.g, this.b -= FF.b, this
      }
      subtractFromFloats(FF, jF, pF) {
        return new qF(this.r - FF, this.g - jF, this.b - pF)
      }
      subtractFromFloatsToRef(FF, jF, pF, HF) {
        return HF.r = this.r - FF, HF.g = this.g - jF, HF.b = this.b - pF, HF
      }
      clone() {
        return new qF(this.r, this.g, this.b)
      }
      wT(FF) {
        return this.r = FF.r, this.g = FF.g, this.b = FF.b, this
      }
      FpF(FF, jF, pF) {
        return this.r = FF, this.g = jF, this.b = pF, this
      }
      set(FF, jF, pF) {
        return this.FpF(FF, jF, pF)
      }
      OjF(FF) {
        return this.r = this.g = this.b = FF, this
      }
      toHexString() {
        const FF = Math.round(255 * this.r),
          jF = Math.round(255 * this.g),
          pF = Math.round(255 * this.b);
        return "#" + (0, vF.ToHex)(FF) + (0, vF.ToHex)(jF) + (0, vF.ToHex)(pF)
      }
      fromHexString(FF) {
        return "#" !== FF.substring(0, 1) || 7 !== FF.length || (this.r = parseInt(FF.substring(1, 3), 16) / 255, this.g = parseInt(FF.substring(3, 5), 16) / 255, this.b = parseInt(FF.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new qF)
      }
      toHSVToRef(FF) {
        const jF = this.r,
          pF = this.g,
          HF = this.b,
          oF = Math.max(jF, pF, HF),
          vF = Math.min(jF, pF, HF);
        let WF = 0,
          tF = 0;
        const KF = oF,
          zF = oF - vF;
        return 0 !== oF && (tF = zF / oF), oF != vF && (oF == jF ? (WF = (pF - HF) / zF, pF < HF && (WF += 6)) : oF == pF ? WF = (HF - jF) / zF + 2 : oF == HF && (WF = (jF - pF) / zF + 4), WF *= 60), FF.r = WF, FF.g = tF, FF.b = KF, FF
      }
      toLinearSpace() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = new qF;
        return this.toLinearSpaceToRef(jF, FF), jF
      }
      toLinearSpaceToRef(FF) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = KF(this.r), FF.g = KF(this.g), FF.b = KF(this.b)) : (FF.r = tF(this.r), FF.g = tF(this.g), FF.b = tF(this.b)), this
      }
      toGammaSpace() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = new qF;
        return this.toGammaSpaceToRef(jF, FF), jF
      }
      toGammaSpaceToRef(FF) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = CF(this.r), FF.g = CF(this.g), FF.b = CF(this.b)) : (FF.r = zF(this.r), FF.g = zF(this.g), FF.b = zF(this.b)), this
      }
      static HSVtoRGBToRef(FF, jF, pF, HF) {
        const oF = pF * jF,
          vF = FF / 60,
          WF = oF * (1 - Math.abs(vF % 2 - 1));
        let tF = 0,
          KF = 0,
          zF = 0;
        vF >= 0 && vF <= 1 ? (tF = oF, KF = WF) : vF >= 1 && vF <= 2 ? (tF = WF, KF = oF) : vF >= 2 && vF <= 3 ? (KF = oF, zF = WF) : vF >= 3 && vF <= 4 ? (KF = WF, zF = oF) : vF >= 4 && vF <= 5 ? (tF = WF, zF = oF) : vF >= 5 && vF <= 6 && (tF = oF, zF = WF);
        const CF = pF - oF;
        return HF.r = tF + CF, HF.g = KF + CF, HF.b = zF + CF, HF
      }
      static FromHSV(FF, jF, pF) {
        const HF = new qF(0, 0, 0);
        return qF.HSVtoRGBToRef(FF, jF, pF, HF), HF
      }
      static FromHexString(FF) {
        return new qF(0, 0, 0).fromHexString(FF)
      }
      static FromArray(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new qF(FF[jF], FF[jF + 1], FF[jF + 2])
      }
      static FromArrayToRef(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        pF.r = FF[jF], pF.g = FF[jF + 1], pF.b = FF[jF + 2]
      }
      static FromInts(FF, jF, pF) {
        return new qF(FF / 255, jF / 255, pF / 255)
      }
      static Lerp(FF, jF, pF) {
        const HF = new qF(0, 0, 0);
        return qF.LerpToRef(FF, jF, pF, HF), HF
      }
      static LerpToRef(FF, jF, pF, HF) {
        HF.r = FF.r + (jF.r - FF.r) * pF, HF.g = FF.g + (jF.g - FF.g) * pF, HF.b = FF.b + (jF.b - FF.b) * pF
      }
      static Hermite(FF, jF, pF, HF, oF) {
        const vF = oF * oF,
          WF = oF * vF,
          tF = 2 * WF - 3 * vF + 1,
          KF = -2 * WF + 3 * vF,
          zF = WF - 2 * vF + oF,
          CF = WF - vF,
          gF = FF.r * tF + pF.r * KF + jF.r * zF + HF.r * CF,
          iF = FF.g * tF + pF.g * KF + jF.g * zF + HF.g * CF,
          lF = FF.b * tF + pF.b * KF + jF.b * zF + HF.b * CF;
        return new qF(gF, iF, lF)
      }
      static Hermite1stDerivative(FF, jF, pF, HF, oF) {
        const vF = qF.Black();
        return this.Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF), vF
      }
      static Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF) {
        const WF = oF * oF;
        vF.r = 6 * (WF - oF) * FF.r + (3 * WF - 4 * oF + 1) * jF.r + 6 * (-WF + oF) * pF.r + (3 * WF - 2 * oF) * HF.r, vF.g = 6 * (WF - oF) * FF.g + (3 * WF - 4 * oF + 1) * jF.g + 6 * (-WF + oF) * pF.g + (3 * WF - 2 * oF) * HF.g, vF.b = 6 * (WF - oF) * FF.b + (3 * WF - 4 * oF + 1) * jF.b + 6 * (-WF + oF) * pF.b + (3 * WF - 2 * oF) * HF.b
      }
      static Red() {
        return new qF(1, 0, 0)
      }
      static Green() {
        return new qF(0, 1, 0)
      }
      static Blue() {
        return new qF(0, 0, 1)
      }
      static Black() {
        return new qF(0, 0, 0)
      }
      static get BlackReadOnly() {
        return qF._BlackReadOnly
      }
      static White() {
        return new qF(1, 1, 1)
      }
      static Purple() {
        return new qF(.5, 0, .5)
      }
      static Magenta() {
        return new qF(1, 0, 1)
      }
      static Yellow() {
        return new qF(1, 1, 0)
      }
      static Gray() {
        return new qF(.5, .5, .5)
      }
      static Teal() {
        return new qF(0, 1, 1)
      }
      static Random() {
        return new qF(Math.random(), Math.random(), Math.random())
      }
    }
    qF._V8PerformanceHack = new qF(.5, .5, .5), qF._BlackReadOnly = qF.Black();
    class gF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = FF, this.g = jF, this.b = pF, this.a = HF
      }
      RvF() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return FF[jF] = this.r, FF[jF + 1] = this.g, FF[jF + 2] = this.b, FF[jF + 3] = this.a, this
      }
      vq(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = FF[jF], this.g = FF[jF + 1], this.b = FF[jF + 2], this.a = FF[jF + 3], this
      }
      equals(FF) {
        return FF && this.r === FF.r && this.g === FF.g && this.b === FF.b && this.a === FF.a
      }
      add(FF) {
        return new gF(this.r + FF.r, this.g + FF.g, this.b + FF.b, this.a + FF.a)
      }
      addToRef(FF, jF) {
        return jF.r = this.r + FF.r, jF.g = this.g + FF.g, jF.b = this.b + FF.b, jF.a = this.a + FF.a, jF
      }
      addInPlace(FF) {
        return this.r += FF.r, this.g += FF.g, this.b += FF.b, this.a += FF.a, this
      }
      addInPlaceFromFloats(FF, jF, pF, HF) {
        return this.r += FF, this.g += jF, this.b += pF, this.a += HF, this
      }
      subtract(FF) {
        return new gF(this.r - FF.r, this.g - FF.g, this.b - FF.b, this.a - FF.a)
      }
      subtractToRef(FF, jF) {
        return jF.r = this.r - FF.r, jF.g = this.g - FF.g, jF.b = this.b - FF.b, jF.a = this.a - FF.a, jF
      }
      ZKF(FF) {
        return this.r -= FF.r, this.g -= FF.g, this.b -= FF.b, this.a -= FF.a, this
      }
      subtractFromFloats(FF, jF, pF, HF) {
        return new gF(this.r - FF, this.g - jF, this.b - pF, this.a - HF)
      }
      subtractFromFloatsToRef(FF, jF, pF, HF, oF) {
        return oF.r = this.r - FF, oF.g = this.g - jF, oF.b = this.b - pF, oF.a = this.a - HF, oF
      }
      scale(FF) {
        return new gF(this.r * FF, this.g * FF, this.b * FF, this.a * FF)
      }
      scaleInPlace(FF) {
        return this.r *= FF, this.g *= FF, this.b *= FF, this.a *= FF, this
      }
      scaleToRef(FF, jF) {
        return jF.r = this.r * FF, jF.g = this.g * FF, jF.b = this.b * FF, jF.a = this.a * FF, jF
      }
      scaleAndAddToRef(FF, jF) {
        return jF.r += this.r * FF, jF.g += this.g * FF, jF.b += this.b * FF, jF.a += this.a * FF, jF
      }
      clampToRef() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        return pF.r = (0, vF.Clamp)(this.r, FF, jF), pF.g = (0, vF.Clamp)(this.g, FF, jF), pF.b = (0, vF.Clamp)(this.b, FF, jF), pF.a = (0, vF.Clamp)(this.a, FF, jF), pF
      }
      multiply(FF) {
        return new gF(this.r * FF.r, this.g * FF.g, this.b * FF.b, this.a * FF.a)
      }
      multiplyToRef(FF, jF) {
        return jF.r = this.r * FF.r, jF.g = this.g * FF.g, jF.b = this.b * FF.b, jF.a = this.a * FF.a, jF
      }
      multiplyInPlace(FF) {
        return this.r *= FF.r, this.g *= FF.g, this.b *= FF.b, this.a *= FF.a, this
      }
      multiplyByFloats(FF, jF, pF, HF) {
        return new gF(this.r * FF, this.g * jF, this.b * pF, this.a * HF)
      }
      divide(FF) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(FF, jF) {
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
      minimizeInPlaceFromFloats(FF, jF, pF, HF) {
        return this.r = Math.min(FF, this.r), this.g = Math.min(jF, this.g), this.b = Math.min(pF, this.b), this.a = Math.min(HF, this.a), this
      }
      maximizeInPlaceFromFloats(FF, jF, pF, HF) {
        return this.r = Math.max(FF, this.r), this.g = Math.max(jF, this.g), this.b = Math.max(pF, this.b), this.a = Math.max(HF, this.a), this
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
      wi() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(FF) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oF.b;
        return (0, vF.WithinEpsilon)(this.r, FF.r, jF) && (0, vF.WithinEpsilon)(this.g, FF.g, jF) && (0, vF.WithinEpsilon)(this.b, FF.b, jF) && (0, vF.WithinEpsilon)(this.a, FF.a, jF)
      }
      wKF(FF, jF, pF, HF) {
        return this.r === FF && this.g === jF && this.b === pF && this.a === HF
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
        return (new gF).wT(this)
      }
      wT(FF) {
        return this.r = FF.r, this.g = FF.g, this.b = FF.b, this.a = FF.a, this
      }
      FpF(FF, jF, pF, HF) {
        return this.r = FF, this.g = jF, this.b = pF, this.a = HF, this
      }
      set(FF, jF, pF, HF) {
        return this.FpF(FF, jF, pF, HF)
      }
      OjF(FF) {
        return this.r = this.g = this.b = this.a = FF, this
      }
      toHexString() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = Math.round(255 * this.r),
          pF = Math.round(255 * this.g),
          HF = Math.round(255 * this.b);
        if (FF) return "#" + (0, vF.ToHex)(jF) + (0, vF.ToHex)(pF) + (0, vF.ToHex)(HF);
        const oF = Math.round(255 * this.a);
        return "#" + (0, vF.ToHex)(jF) + (0, vF.ToHex)(pF) + (0, vF.ToHex)(HF) + (0, vF.ToHex)(oF)
      }
      fromHexString(FF) {
        return "#" !== FF.substring(0, 1) || 9 !== FF.length && 7 !== FF.length || (this.r = parseInt(FF.substring(1, 3), 16) / 255, this.g = parseInt(FF.substring(3, 5), 16) / 255, this.b = parseInt(FF.substring(5, 7), 16) / 255, 9 === FF.length && (this.a = parseInt(FF.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = new gF;
        return this.toLinearSpaceToRef(jF, FF), jF
      }
      toLinearSpaceToRef(FF) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = KF(this.r), FF.g = KF(this.g), FF.b = KF(this.b)) : (FF.r = tF(this.r), FF.g = tF(this.g), FF.b = tF(this.b)), FF.a = this.a, this
      }
      toGammaSpace() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jF = new gF;
        return this.toGammaSpaceToRef(jF, FF), jF
      }
      toGammaSpaceToRef(FF) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (FF.r = CF(this.r), FF.g = CF(this.g), FF.b = CF(this.b)) : (FF.r = zF(this.r), FF.g = zF(this.g), FF.b = zF(this.b)), FF.a = this.a, this
      }
      static FromHexString(FF) {
        return "#" !== FF.substring(0, 1) || 9 !== FF.length && 7 !== FF.length ? new gF(0, 0, 0, 0) : new gF(0, 0, 0, 1).fromHexString(FF)
      }
      static Lerp(FF, jF, pF) {
        return gF.LerpToRef(FF, jF, pF, new gF)
      }
      static LerpToRef(FF, jF, pF, HF) {
        return HF.r = FF.r + (jF.r - FF.r) * pF, HF.g = FF.g + (jF.g - FF.g) * pF, HF.b = FF.b + (jF.b - FF.b) * pF, HF.a = FF.a + (jF.a - FF.a) * pF, HF
      }
      static Hermite(FF, jF, pF, HF, oF) {
        const vF = oF * oF,
          WF = oF * vF,
          tF = 2 * WF - 3 * vF + 1,
          KF = -2 * WF + 3 * vF,
          zF = WF - 2 * vF + oF,
          CF = WF - vF,
          qF = FF.r * tF + pF.r * KF + jF.r * zF + HF.r * CF,
          iF = FF.g * tF + pF.g * KF + jF.g * zF + HF.g * CF,
          lF = FF.b * tF + pF.b * KF + jF.b * zF + HF.b * CF,
          sF = FF.a * tF + pF.a * KF + jF.a * zF + HF.a * CF;
        return new gF(qF, iF, lF, sF)
      }
      static Hermite1stDerivative(FF, jF, pF, HF, oF) {
        const vF = new gF;
        return this.Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF), vF
      }
      static Hermite1stDerivativeToRef(FF, jF, pF, HF, oF, vF) {
        const WF = oF * oF;
        vF.r = 6 * (WF - oF) * FF.r + (3 * WF - 4 * oF + 1) * jF.r + 6 * (-WF + oF) * pF.r + (3 * WF - 2 * oF) * HF.r, vF.g = 6 * (WF - oF) * FF.g + (3 * WF - 4 * oF + 1) * jF.g + 6 * (-WF + oF) * pF.g + (3 * WF - 2 * oF) * HF.g, vF.b = 6 * (WF - oF) * FF.b + (3 * WF - 4 * oF + 1) * jF.b + 6 * (-WF + oF) * pF.b + (3 * WF - 2 * oF) * HF.b, vF.a = 6 * (WF - oF) * FF.a + (3 * WF - 4 * oF + 1) * jF.a + 6 * (-WF + oF) * pF.a + (3 * WF - 2 * oF) * HF.a
      }
      static FromColor3(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new gF(FF.r, FF.g, FF.b, jF)
      }
      static FromArray(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new gF(FF[jF], FF[jF + 1], FF[jF + 2], FF[jF + 3])
      }
      static FromArrayToRef(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          pF = arguments.length > 2 ? arguments[2] : void 0;
        pF.r = FF[jF], pF.g = FF[jF + 1], pF.b = FF[jF + 2], pF.a = FF[jF + 3]
      }
      static FromInts(FF, jF, pF, HF) {
        return new gF(FF / 255, jF / 255, pF / 255, HF / 255)
      }
      static CheckColors4(FF, jF) {
        if (FF.length === 3 * jF) {
          const jF = [];
          for (let pF = 0; pF < FF.length; pF += 3) {
            const HF = pF / 3 * 4;
            jF[HF] = FF[pF], jF[HF + 1] = FF[pF + 1], jF[HF + 2] = FF[pF + 2], jF[HF + 3] = 1
          }
          return jF
        }
        return FF
      }
    }
    gF._V8PerformanceHack = new gF(.5, .5, .5, .5);
    class iF {}
    iF.Color3 = (0, HF.d)(3, qF.Black), iF.Color4 = (0, HF.d)(3, (() => new gF(0, 0, 0, 0)));
    let lF = !1;

    function sF() {
      lF || (lF = !0, Object.defineProperties(qF.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(gF.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, WF.d)("BABYLON.Color3", qF), (0, WF.d)("BABYLON.Color4", gF))
    }
  },
  39416: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      e: () => HF,
      g: () => oF
    });
    const HF = 1 / 2.2,
      oF = 2.2;
    Math.sqrt(5);
    let vF = .001
  },
  39433: (FF, jF, pF) => {
    function HF(FF) {
      return parseInt(FF.toString().replace(/\W/g, ""))
    }

    function oF(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(FF - jF) <= pF
    }

    function vF(FF, jF, pF) {
      let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return FF < jF - HF || FF > pF + HF
    }

    function WF(FF, jF) {
      return FF === jF ? FF : Math.random() * (jF - FF) + FF
    }

    function tF(FF, jF, pF) {
      return FF + (jF - FF) * pF
    }

    function KF(FF, jF, pF) {
      let HF = ZF(jF - FF, 360);
      return HF > 180 && (HF -= 360), FF + HF * gF(pF)
    }

    function zF(FF, jF, pF) {
      let HF;
      return HF = FF != jF ? gF((pF - FF) / (jF - FF)) : 0, HF
    }

    function CF(FF, jF, pF, HF, oF) {
      const vF = oF * oF,
        WF = oF * vF;
      return FF * (2 * WF - 3 * vF + 1) + pF * (-2 * WF + 3 * vF) + jF * (WF - 2 * vF + oF) + HF * (WF - vF)
    }

    function qF(FF, jF, pF, HF, oF) {
      const vF = oF * oF;
      return 6 * (vF - oF) * FF + (3 * vF - 4 * oF + 1) * jF + 6 * (-vF + oF) * pF + (3 * vF - 2 * oF) * HF
    }

    function gF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(pF, Math.max(jF, FF))
    }

    function iF(FF) {
      return FF -= 2 * Math.PI * Math.floor((FF + Math.PI) / (2 * Math.PI))
    }

    function lF(FF) {
      const jF = FF.toString(16);
      return FF <= 15 ? ("0" + jF).toUpperCase() : jF.toUpperCase()
    }

    function sF(FF) {
      if (Math.log2) return Math.floor(Math.log2(FF));
      if (FF < 0) return NaN;
      if (0 === FF) return -1 / 0;
      let jF = 0;
      if (FF < 1) {
        for (; FF < 1;) jF++, FF *= 2;
        jF = -jF
      } else if (FF > 1)
        for (; FF > 1;) jF++, FF = Math.floor(FF / 2);
      return jF
    }

    function ZF(FF, jF) {
      return FF - Math.floor(FF / jF) * jF
    }

    function yF(FF, jF, pF) {
      return (FF - jF) / (pF - jF)
    }

    function JF(FF, jF, pF) {
      return FF * (pF - jF) + jF
    }

    function RF(FF, jF) {
      let pF = ZF(jF - FF, 360);
      return pF > 180 && (pF -= 360), pF
    }

    function DF(FF, jF) {
      const pF = ZF(FF, 2 * jF);
      return jF - Math.abs(pF - jF)
    }

    function hF(FF, jF, pF) {
      let HF = gF(pF);
      return HF = -2 * HF * HF * HF + 3 * HF * HF, jF * HF + FF * (1 - HF)
    }

    function bF(FF, jF, pF) {
      let HF;
      return HF = Math.abs(jF - FF) <= pF ? jF : FF + Math.sign(jF - FF) * pF, HF
    }

    function OF(FF, jF, pF) {
      const HF = RF(FF, jF);
      let oF;
      return oF = -pF < HF && HF < pF ? jF : bF(FF, jF = FF + HF, pF), oF
    }

    function YF(FF, jF, pF) {
      return (FF - jF) / (pF - jF)
    }

    function XF(FF, jF, pF) {
      return (pF - jF) * FF + jF
    }

    function QF(FF, jF) {
      const pF = FF % jF;
      return 0 === pF ? jF : QF(jF, pF)
    }
    pF.r(jF), pF.d(jF, {
      Clamp: () => gF,
      DeltaAngle: () => RF,
      Denormalize: () => JF,
      ExtractAsInt: () => HF,
      Hermite: () => CF,
      Hermite1stDerivative: () => qF,
      HighestCommonFactor: () => QF,
      ILog2: () => sF,
      InverseLerp: () => zF,
      Lerp: () => tF,
      LerpAngle: () => KF,
      MoveTowards: () => bF,
      MoveTowardsAngle: () => OF,
      Normalize: () => yF,
      NormalizeRadians: () => iF,
      OutsideRange: () => vF,
      PercentToRange: () => XF,
      PingPong: () => DF,
      RandomRange: () => WF,
      RangeToPercent: () => YF,
      Repeat: () => ZF,
      SmoothStep: () => hF,
      ToHex: () => lF,
      WithinEpsilon: () => oF
    })
  },
  39420: (FF, jF, pF) => {
    function HF(FF, jF) {
      const pF = [];
      for (let HF = 0; HF < FF; ++HF) pF.push(jF());
      return pF
    }

    function oF(FF, jF) {
      return HF(FF, jF)
    }
    pF.d(jF, {
      d: () => HF,
      f: () => oF,
      j: () => WF
    });
    const vF = ["push", "splice", "pop", "shift", "unshift"];

    function WF(FF, jF) {
      const pF = vF.map((pF => function(FF, jF, pF) {
        const HF = FF[jF];
        if ("function" !== typeof HF) return null;
        const oF = function() {
          const HF = FF.length,
            vF = oF.previous.apply(FF, arguments);
          return pF(jF, HF), vF
        };
        return HF.next = oF, oF.previous = HF, FF[jF] = oF, () => {
          const pF = oF.previous;
          if (!pF) return;
          const HF = oF.next;
          HF ? (pF.next = HF, HF.previous = pF) : (pF.next = void 0, FF[jF] = pF), oF.next = void 0, oF.previous = void 0
        }
      }(FF, pF, jF)));
      return () => {
        for (const FF of pF) FF?.()
      }
    }
  },
  39443: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF,
      d: () => oF
    });
    const HF = {};

    function oF(FF, jF) {
      HF[FF] = jF
    }

    function vF(FF) {
      return HF[FF]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);