export const id = 278;
export const ids = [278];
export const modules = {
  39674: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ke,
      c: () => ke,
      e: () => me,
      h: () => ie
    });
    var Be = Pe(39564),
      fe = Pe(39558),
      Ee = Pe(39582),
      Ne = Pe(39593);

    function Qe(ee) {
      return Math.pow(ee, fe.i)
    }

    function Fe(ee) {
      return ee <= .04045 ? .0773993808 * ee : Math.pow(.947867299 * (ee + .055), 2.4)
    }

    function ge(ee) {
      return Math.pow(ee, fe.g)
    }

    function Ue(ee) {
      return ee <= .0031308 ? 12.92 * ee : 1.055 * Math.pow(ee, .41666) - .055
    }
    class Ke {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = ee, this.g = Me, this.b = Pe
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let ee = 255 * this.r | 0;
        return ee = 397 * ee ^ 255 * this.g, ee = 397 * ee ^ 255 * this.b, ee
      }
      toArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ee[Me] = this.r, ee[Me + 1] = this.g, ee[Me + 2] = this.b, this
      }
      sU(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ke.FromArrayToRef(ee, Me, this), this
      }
      toColor4() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new ke(this.r, this.g, this.b, ee)
      }
      GEe() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(ee) {
        return new Ke(this.r * ee.r, this.g * ee.g, this.b * ee.b)
      }
      multiplyToRef(ee, Me) {
        return Me.r = this.r * ee.r, Me.g = this.g * ee.g, Me.b = this.b * ee.b, Me
      }
      multiplyInPlace(ee) {
        return this.r *= ee.r, this.g *= ee.g, this.b *= ee.b, this
      }
      multiplyByFloats(ee, Me, Pe) {
        return new Ke(this.r * ee, this.g * Me, this.b * Pe)
      }
      divide(ee) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ee, Me) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(ee) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(ee) {
        return this.minimizeInPlaceFromFloats(ee.r, ee.g, ee.b)
      }
      maximizeInPlace(ee) {
        return this.maximizeInPlaceFromFloats(ee.r, ee.g, ee.b)
      }
      minimizeInPlaceFromFloats(ee, Me, Pe) {
        return this.r = Math.min(ee, this.r), this.g = Math.min(Me, this.g), this.b = Math.min(Pe, this.b), this
      }
      maximizeInPlaceFromFloats(ee, Me, Pe) {
        return this.r = Math.max(ee, this.r), this.g = Math.max(Me, this.g), this.b = Math.max(Pe, this.b), this
      }
      floorToRef(ee) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(ee) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(ee) {
        return ee && this.r === ee.r && this.g === ee.g && this.b === ee.b
      }
      equalsFloats(ee, Me, Pe) {
        return this.Fge(ee, Me, Pe)
      }
      Fge(ee, Me, Pe) {
        return this.r === ee && this.g === Me && this.b === Pe
      }
      equalsWithEpsilon(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe.e;
        return (0, Ee.WithinEpsilon)(this.r, ee.r, Me) && (0, Ee.WithinEpsilon)(this.g, ee.g, Me) && (0, Ee.WithinEpsilon)(this.b, ee.b, Me)
      }
      ei() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ee) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(ee) {
        return new Ke(this.r * ee, this.g * ee, this.b * ee)
      }
      scaleInPlace(ee) {
        return this.r *= ee, this.g *= ee, this.b *= ee, this
      }
      scaleToRef(ee, Me) {
        return Me.r = this.r * ee, Me.g = this.g * ee, Me.b = this.b * ee, Me
      }
      scaleAndAddToRef(ee, Me) {
        return Me.r += this.r * ee, Me.g += this.g * ee, Me.b += this.b * ee, Me
      }
      clampToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        return Pe.r = (0, Ee.Clamp)(this.r, ee, Me), Pe.g = (0, Ee.Clamp)(this.g, ee, Me), Pe.b = (0, Ee.Clamp)(this.b, ee, Me), Pe
      }
      add(ee) {
        return new Ke(this.r + ee.r, this.g + ee.g, this.b + ee.b)
      }
      addInPlace(ee) {
        return this.r += ee.r, this.g += ee.g, this.b += ee.b, this
      }
      addInPlaceFromFloats(ee, Me, Pe) {
        return this.r += ee, this.g += Me, this.b += Pe, this
      }
      addToRef(ee, Me) {
        return Me.r = this.r + ee.r, Me.g = this.g + ee.g, Me.b = this.b + ee.b, Me
      }
      subtract(ee) {
        return new Ke(this.r - ee.r, this.g - ee.g, this.b - ee.b)
      }
      subtractToRef(ee, Me) {
        return Me.r = this.r - ee.r, Me.g = this.g - ee.g, Me.b = this.b - ee.b, Me
      }
      wFe(ee) {
        return this.r -= ee.r, this.g -= ee.g, this.b -= ee.b, this
      }
      subtractFromFloats(ee, Me, Pe) {
        return new Ke(this.r - ee, this.g - Me, this.b - Pe)
      }
      subtractFromFloatsToRef(ee, Me, Pe, Be) {
        return Be.r = this.r - ee, Be.g = this.g - Me, Be.b = this.b - Pe, Be
      }
      clone() {
        return new Ke(this.r, this.g, this.b)
      }
      tV(ee) {
        return this.r = ee.r, this.g = ee.g, this.b = ee.b, this
      }
      FPe(ee, Me, Pe) {
        return this.r = ee, this.g = Me, this.b = Pe, this
      }
      set(ee, Me, Pe) {
        return this.FPe(ee, Me, Pe)
      }
      XMe(ee) {
        return this.r = this.g = this.b = ee, this
      }
      toHexString() {
        const ee = Math.round(255 * this.r),
          Me = Math.round(255 * this.g),
          Pe = Math.round(255 * this.b);
        return "#" + (0, Ee.ToHex)(ee) + (0, Ee.ToHex)(Me) + (0, Ee.ToHex)(Pe)
      }
      fromHexString(ee) {
        return "#" !== ee.substring(0, 1) || 7 !== ee.length || (this.r = parseInt(ee.substring(1, 3), 16) / 255, this.g = parseInt(ee.substring(3, 5), 16) / 255, this.b = parseInt(ee.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new Ke)
      }
      toHSVToRef(ee) {
        const Me = this.r,
          Pe = this.g,
          Be = this.b,
          fe = Math.max(Me, Pe, Be),
          Ee = Math.min(Me, Pe, Be);
        let Ne = 0,
          Qe = 0;
        const Fe = fe,
          ge = fe - Ee;
        return 0 !== fe && (Qe = ge / fe), fe != Ee && (fe == Me ? (Ne = (Pe - Be) / ge, Pe < Be && (Ne += 6)) : fe == Pe ? Ne = (Be - Me) / ge + 2 : fe == Be && (Ne = (Me - Pe) / ge + 4), Ne *= 60), ee.r = Ne, ee.g = Qe, ee.b = Fe, ee
      }
      toLinearSpace() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = new Ke;
        return this.toLinearSpaceToRef(Me, ee), Me
      }
      toLinearSpaceToRef(ee) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Fe(this.r), ee.g = Fe(this.g), ee.b = Fe(this.b)) : (ee.r = Qe(this.r), ee.g = Qe(this.g), ee.b = Qe(this.b)), this
      }
      toGammaSpace() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = new Ke;
        return this.toGammaSpaceToRef(Me, ee), Me
      }
      toGammaSpaceToRef(ee) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Ue(this.r), ee.g = Ue(this.g), ee.b = Ue(this.b)) : (ee.r = ge(this.r), ee.g = ge(this.g), ee.b = ge(this.b)), this
      }
      static HSVtoRGBToRef(ee, Me, Pe, Be) {
        const fe = Pe * Me,
          Ee = ee / 60,
          Ne = fe * (1 - Math.abs(Ee % 2 - 1));
        let Qe = 0,
          Fe = 0,
          ge = 0;
        Ee >= 0 && Ee <= 1 ? (Qe = fe, Fe = Ne) : Ee >= 1 && Ee <= 2 ? (Qe = Ne, Fe = fe) : Ee >= 2 && Ee <= 3 ? (Fe = fe, ge = Ne) : Ee >= 3 && Ee <= 4 ? (Fe = Ne, ge = fe) : Ee >= 4 && Ee <= 5 ? (Qe = Ne, ge = fe) : Ee >= 5 && Ee <= 6 && (Qe = fe, ge = Ne);
        const Ue = Pe - fe;
        return Be.r = Qe + Ue, Be.g = Fe + Ue, Be.b = ge + Ue, Be
      }
      static FromHSV(ee, Me, Pe) {
        const Be = new Ke(0, 0, 0);
        return Ke.HSVtoRGBToRef(ee, Me, Pe, Be), Be
      }
      static FromHexString(ee) {
        return new Ke(0, 0, 0).fromHexString(ee)
      }
      static FromArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ke(ee[Me], ee[Me + 1], ee[Me + 2])
      }
      static FromArrayToRef(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        Pe.r = ee[Me], Pe.g = ee[Me + 1], Pe.b = ee[Me + 2]
      }
      static FromInts(ee, Me, Pe) {
        return new Ke(ee / 255, Me / 255, Pe / 255)
      }
      static Lerp(ee, Me, Pe) {
        const Be = new Ke(0, 0, 0);
        return Ke.LerpToRef(ee, Me, Pe, Be), Be
      }
      static LerpToRef(ee, Me, Pe, Be) {
        Be.r = ee.r + (Me.r - ee.r) * Pe, Be.g = ee.g + (Me.g - ee.g) * Pe, Be.b = ee.b + (Me.b - ee.b) * Pe
      }
      static Hermite(ee, Me, Pe, Be, fe) {
        const Ee = fe * fe,
          Ne = fe * Ee,
          Qe = 2 * Ne - 3 * Ee + 1,
          Fe = -2 * Ne + 3 * Ee,
          ge = Ne - 2 * Ee + fe,
          Ue = Ne - Ee,
          ke = ee.r * Qe + Pe.r * Fe + Me.r * ge + Be.r * Ue,
          ie = ee.g * Qe + Pe.g * Fe + Me.g * ge + Be.g * Ue,
          de = ee.b * Qe + Pe.b * Fe + Me.b * ge + Be.b * Ue;
        return new Ke(ke, ie, de)
      }
      static Hermite1stDerivative(ee, Me, Pe, Be, fe) {
        const Ee = Ke.Black();
        return this.Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee), Ee
      }
      static Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee) {
        const Ne = fe * fe;
        Ee.r = 6 * (Ne - fe) * ee.r + (3 * Ne - 4 * fe + 1) * Me.r + 6 * (-Ne + fe) * Pe.r + (3 * Ne - 2 * fe) * Be.r, Ee.g = 6 * (Ne - fe) * ee.g + (3 * Ne - 4 * fe + 1) * Me.g + 6 * (-Ne + fe) * Pe.g + (3 * Ne - 2 * fe) * Be.g, Ee.b = 6 * (Ne - fe) * ee.b + (3 * Ne - 4 * fe + 1) * Me.b + 6 * (-Ne + fe) * Pe.b + (3 * Ne - 2 * fe) * Be.b
      }
      static Red() {
        return new Ke(1, 0, 0)
      }
      static Green() {
        return new Ke(0, 1, 0)
      }
      static Blue() {
        return new Ke(0, 0, 1)
      }
      static Black() {
        return new Ke(0, 0, 0)
      }
      static get BlackReadOnly() {
        return Ke._BlackReadOnly
      }
      static White() {
        return new Ke(1, 1, 1)
      }
      static Purple() {
        return new Ke(.5, 0, .5)
      }
      static Magenta() {
        return new Ke(1, 0, 1)
      }
      static Yellow() {
        return new Ke(1, 1, 0)
      }
      static Gray() {
        return new Ke(.5, .5, .5)
      }
      static Teal() {
        return new Ke(0, 1, 1)
      }
      static Random() {
        return new Ke(Math.random(), Math.random(), Math.random())
      }
    }
    Ke._V8PerformanceHack = new Ke(.5, .5, .5), Ke._BlackReadOnly = Ke.Black();
    class ke {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = ee, this.g = Me, this.b = Pe, this.a = Be
      }
      GEe() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ee[Me] = this.r, ee[Me + 1] = this.g, ee[Me + 2] = this.b, ee[Me + 3] = this.a, this
      }
      sU(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = ee[Me], this.g = ee[Me + 1], this.b = ee[Me + 2], this.a = ee[Me + 3], this
      }
      equals(ee) {
        return ee && this.r === ee.r && this.g === ee.g && this.b === ee.b && this.a === ee.a
      }
      add(ee) {
        return new ke(this.r + ee.r, this.g + ee.g, this.b + ee.b, this.a + ee.a)
      }
      addToRef(ee, Me) {
        return Me.r = this.r + ee.r, Me.g = this.g + ee.g, Me.b = this.b + ee.b, Me.a = this.a + ee.a, Me
      }
      addInPlace(ee) {
        return this.r += ee.r, this.g += ee.g, this.b += ee.b, this.a += ee.a, this
      }
      addInPlaceFromFloats(ee, Me, Pe, Be) {
        return this.r += ee, this.g += Me, this.b += Pe, this.a += Be, this
      }
      subtract(ee) {
        return new ke(this.r - ee.r, this.g - ee.g, this.b - ee.b, this.a - ee.a)
      }
      subtractToRef(ee, Me) {
        return Me.r = this.r - ee.r, Me.g = this.g - ee.g, Me.b = this.b - ee.b, Me.a = this.a - ee.a, Me
      }
      wFe(ee) {
        return this.r -= ee.r, this.g -= ee.g, this.b -= ee.b, this.a -= ee.a, this
      }
      subtractFromFloats(ee, Me, Pe, Be) {
        return new ke(this.r - ee, this.g - Me, this.b - Pe, this.a - Be)
      }
      subtractFromFloatsToRef(ee, Me, Pe, Be, fe) {
        return fe.r = this.r - ee, fe.g = this.g - Me, fe.b = this.b - Pe, fe.a = this.a - Be, fe
      }
      scale(ee) {
        return new ke(this.r * ee, this.g * ee, this.b * ee, this.a * ee)
      }
      scaleInPlace(ee) {
        return this.r *= ee, this.g *= ee, this.b *= ee, this.a *= ee, this
      }
      scaleToRef(ee, Me) {
        return Me.r = this.r * ee, Me.g = this.g * ee, Me.b = this.b * ee, Me.a = this.a * ee, Me
      }
      scaleAndAddToRef(ee, Me) {
        return Me.r += this.r * ee, Me.g += this.g * ee, Me.b += this.b * ee, Me.a += this.a * ee, Me
      }
      clampToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        return Pe.r = (0, Ee.Clamp)(this.r, ee, Me), Pe.g = (0, Ee.Clamp)(this.g, ee, Me), Pe.b = (0, Ee.Clamp)(this.b, ee, Me), Pe.a = (0, Ee.Clamp)(this.a, ee, Me), Pe
      }
      multiply(ee) {
        return new ke(this.r * ee.r, this.g * ee.g, this.b * ee.b, this.a * ee.a)
      }
      multiplyToRef(ee, Me) {
        return Me.r = this.r * ee.r, Me.g = this.g * ee.g, Me.b = this.b * ee.b, Me.a = this.a * ee.a, Me
      }
      multiplyInPlace(ee) {
        return this.r *= ee.r, this.g *= ee.g, this.b *= ee.b, this.a *= ee.a, this
      }
      multiplyByFloats(ee, Me, Pe, Be) {
        return new ke(this.r * ee, this.g * Me, this.b * Pe, this.a * Be)
      }
      divide(ee) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ee, Me) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(ee) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(ee) {
        return this.r = Math.min(this.r, ee.r), this.g = Math.min(this.g, ee.g), this.b = Math.min(this.b, ee.b), this.a = Math.min(this.a, ee.a), this
      }
      maximizeInPlace(ee) {
        return this.r = Math.max(this.r, ee.r), this.g = Math.max(this.g, ee.g), this.b = Math.max(this.b, ee.b), this.a = Math.max(this.a, ee.a), this
      }
      minimizeInPlaceFromFloats(ee, Me, Pe, Be) {
        return this.r = Math.min(ee, this.r), this.g = Math.min(Me, this.g), this.b = Math.min(Pe, this.b), this.a = Math.min(Be, this.a), this
      }
      maximizeInPlaceFromFloats(ee, Me, Pe, Be) {
        return this.r = Math.max(ee, this.r), this.g = Math.max(Me, this.g), this.b = Math.max(Pe, this.b), this.a = Math.max(Be, this.a), this
      }
      floorToRef(ee) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(ee) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      ei() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ee) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : fe.e;
        return (0, Ee.WithinEpsilon)(this.r, ee.r, Me) && (0, Ee.WithinEpsilon)(this.g, ee.g, Me) && (0, Ee.WithinEpsilon)(this.b, ee.b, Me) && (0, Ee.WithinEpsilon)(this.a, ee.a, Me)
      }
      Fge(ee, Me, Pe, Be) {
        return this.r === ee && this.g === Me && this.b === Pe && this.a === Be
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let ee = 255 * this.r | 0;
        return ee = 397 * ee ^ 255 * this.g, ee = 397 * ee ^ 255 * this.b, ee = 397 * ee ^ 255 * this.a, ee
      }
      clone() {
        return (new ke).tV(this)
      }
      tV(ee) {
        return this.r = ee.r, this.g = ee.g, this.b = ee.b, this.a = ee.a, this
      }
      FPe(ee, Me, Pe, Be) {
        return this.r = ee, this.g = Me, this.b = Pe, this.a = Be, this
      }
      set(ee, Me, Pe, Be) {
        return this.FPe(ee, Me, Pe, Be)
      }
      XMe(ee) {
        return this.r = this.g = this.b = this.a = ee, this
      }
      toHexString() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = Math.round(255 * this.r),
          Pe = Math.round(255 * this.g),
          Be = Math.round(255 * this.b);
        if (ee) return "#" + (0, Ee.ToHex)(Me) + (0, Ee.ToHex)(Pe) + (0, Ee.ToHex)(Be);
        const fe = Math.round(255 * this.a);
        return "#" + (0, Ee.ToHex)(Me) + (0, Ee.ToHex)(Pe) + (0, Ee.ToHex)(Be) + (0, Ee.ToHex)(fe)
      }
      fromHexString(ee) {
        return "#" !== ee.substring(0, 1) || 9 !== ee.length && 7 !== ee.length || (this.r = parseInt(ee.substring(1, 3), 16) / 255, this.g = parseInt(ee.substring(3, 5), 16) / 255, this.b = parseInt(ee.substring(5, 7), 16) / 255, 9 === ee.length && (this.a = parseInt(ee.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = new ke;
        return this.toLinearSpaceToRef(Me, ee), Me
      }
      toLinearSpaceToRef(ee) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Fe(this.r), ee.g = Fe(this.g), ee.b = Fe(this.b)) : (ee.r = Qe(this.r), ee.g = Qe(this.g), ee.b = Qe(this.b)), ee.a = this.a, this
      }
      toGammaSpace() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Me = new ke;
        return this.toGammaSpaceToRef(Me, ee), Me
      }
      toGammaSpaceToRef(ee) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Ue(this.r), ee.g = Ue(this.g), ee.b = Ue(this.b)) : (ee.r = ge(this.r), ee.g = ge(this.g), ee.b = ge(this.b)), ee.a = this.a, this
      }
      static FromHexString(ee) {
        return "#" !== ee.substring(0, 1) || 9 !== ee.length && 7 !== ee.length ? new ke(0, 0, 0, 0) : new ke(0, 0, 0, 1).fromHexString(ee)
      }
      static Lerp(ee, Me, Pe) {
        return ke.LerpToRef(ee, Me, Pe, new ke)
      }
      static LerpToRef(ee, Me, Pe, Be) {
        return Be.r = ee.r + (Me.r - ee.r) * Pe, Be.g = ee.g + (Me.g - ee.g) * Pe, Be.b = ee.b + (Me.b - ee.b) * Pe, Be.a = ee.a + (Me.a - ee.a) * Pe, Be
      }
      static Hermite(ee, Me, Pe, Be, fe) {
        const Ee = fe * fe,
          Ne = fe * Ee,
          Qe = 2 * Ne - 3 * Ee + 1,
          Fe = -2 * Ne + 3 * Ee,
          ge = Ne - 2 * Ee + fe,
          Ue = Ne - Ee,
          Ke = ee.r * Qe + Pe.r * Fe + Me.r * ge + Be.r * Ue,
          ie = ee.g * Qe + Pe.g * Fe + Me.g * ge + Be.g * Ue,
          de = ee.b * Qe + Pe.b * Fe + Me.b * ge + Be.b * Ue,
          me = ee.a * Qe + Pe.a * Fe + Me.a * ge + Be.a * Ue;
        return new ke(Ke, ie, de, me)
      }
      static Hermite1stDerivative(ee, Me, Pe, Be, fe) {
        const Ee = new ke;
        return this.Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee), Ee
      }
      static Hermite1stDerivativeToRef(ee, Me, Pe, Be, fe, Ee) {
        const Ne = fe * fe;
        Ee.r = 6 * (Ne - fe) * ee.r + (3 * Ne - 4 * fe + 1) * Me.r + 6 * (-Ne + fe) * Pe.r + (3 * Ne - 2 * fe) * Be.r, Ee.g = 6 * (Ne - fe) * ee.g + (3 * Ne - 4 * fe + 1) * Me.g + 6 * (-Ne + fe) * Pe.g + (3 * Ne - 2 * fe) * Be.g, Ee.b = 6 * (Ne - fe) * ee.b + (3 * Ne - 4 * fe + 1) * Me.b + 6 * (-Ne + fe) * Pe.b + (3 * Ne - 2 * fe) * Be.b, Ee.a = 6 * (Ne - fe) * ee.a + (3 * Ne - 4 * fe + 1) * Me.a + 6 * (-Ne + fe) * Pe.a + (3 * Ne - 2 * fe) * Be.a
      }
      static FromColor3(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ke(ee.r, ee.g, ee.b, Me)
      }
      static FromArray(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ke(ee[Me], ee[Me + 1], ee[Me + 2], ee[Me + 3])
      }
      static FromArrayToRef(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          Pe = arguments.length > 2 ? arguments[2] : void 0;
        Pe.r = ee[Me], Pe.g = ee[Me + 1], Pe.b = ee[Me + 2], Pe.a = ee[Me + 3]
      }
      static FromInts(ee, Me, Pe, Be) {
        return new ke(ee / 255, Me / 255, Pe / 255, Be / 255)
      }
      static CheckColors4(ee, Me) {
        if (ee.length === 3 * Me) {
          const Me = [];
          for (let Pe = 0; Pe < ee.length; Pe += 3) {
            const Be = Pe / 3 * 4;
            Me[Be] = ee[Pe], Me[Be + 1] = ee[Pe + 1], Me[Be + 2] = ee[Pe + 2], Me[Be + 3] = 1
          }
          return Me
        }
        return ee
      }
    }
    ke._V8PerformanceHack = new ke(.5, .5, .5, .5);
    class ie {}
    ie.Color3 = (0, Be.c)(3, Ke.Black), ie.Color4 = (0, Be.c)(3, (() => new ke(0, 0, 0, 0)));
    let de = !1;

    function me() {
      de || (de = !0, Object.defineProperties(Ke.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ke.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, Ne.h)("BABYLON.Color3", Ke), (0, Ne.h)("BABYLON.Color4", ke))
    }
  },
  39558: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      g: () => Be,
      i: () => fe
    });
    const Be = 1 / 2.2,
      fe = 2.2;
    Math.sqrt(5);
    let Ee = .001
  },
  39582: (ee, Me, Pe) => {
    function Be(ee) {
      return parseInt(ee.toString().replace(/\W/g, ""))
    }

    function fe(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ee - Me) <= Pe
    }

    function Ee(ee, Me, Pe) {
      let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ee < Me - Be || ee > Pe + Be
    }

    function Ne(ee, Me) {
      return ee === Me ? ee : Math.random() * (Me - ee) + ee
    }

    function Qe(ee, Me, Pe) {
      return ee + (Me - ee) * Pe
    }

    function Fe(ee, Me, Pe) {
      let Be = Oe(Me - ee, 360);
      return Be > 180 && (Be -= 360), ee + Be * ke(Pe)
    }

    function ge(ee, Me, Pe) {
      let Be;
      return Be = ee != Me ? ke((Pe - ee) / (Me - ee)) : 0, Be
    }

    function Ue(ee, Me, Pe, Be, fe) {
      const Ee = fe * fe,
        Ne = fe * Ee;
      return ee * (2 * Ne - 3 * Ee + 1) + Pe * (-2 * Ne + 3 * Ee) + Me * (Ne - 2 * Ee + fe) + Be * (Ne - Ee)
    }

    function Ke(ee, Me, Pe, Be, fe) {
      const Ee = fe * fe;
      return 6 * (Ee - fe) * ee + (3 * Ee - 4 * fe + 1) * Me + 6 * (-Ee + fe) * Pe + (3 * Ee - 2 * fe) * Be
    }

    function ke(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(Pe, Math.max(Me, ee))
    }

    function ie(ee) {
      return ee -= 2 * Math.PI * Math.floor((ee + Math.PI) / (2 * Math.PI))
    }

    function de(ee) {
      const Me = ee.toString(16);
      return ee <= 15 ? ("0" + Me).toUpperCase() : Me.toUpperCase()
    }

    function me(ee) {
      if (Math.log2) return Math.floor(Math.log2(ee));
      if (ee < 0) return NaN;
      if (0 === ee) return -1 / 0;
      let Me = 0;
      if (ee < 1) {
        for (; ee < 1;) Me++, ee *= 2;
        Me = -Me
      } else if (ee > 1)
        for (; ee > 1;) Me++, ee = Math.floor(ee / 2);
      return Me
    }

    function Oe(ee, Me) {
      return ee - Math.floor(ee / Me) * Me
    }

    function Re(ee, Me, Pe) {
      return (ee - Me) / (Pe - Me)
    }

    function ue(ee, Me, Pe) {
      return ee * (Pe - Me) + Me
    }

    function Ze(ee, Me) {
      let Pe = Oe(Me - ee, 360);
      return Pe > 180 && (Pe -= 360), Pe
    }

    function Se(ee, Me) {
      const Pe = Oe(ee, 2 * Me);
      return Me - Math.abs(Pe - Me)
    }

    function re(ee, Me, Pe) {
      let Be = ke(Pe);
      return Be = -2 * Be * Be * Be + 3 * Be * Be, Me * Be + ee * (1 - Be)
    }

    function Ie(ee, Me, Pe) {
      let Be;
      return Be = Math.abs(Me - ee) <= Pe ? Me : ee + Math.sign(Me - ee) * Pe, Be
    }

    function De(ee, Me, Pe) {
      const Be = Ze(ee, Me);
      let fe;
      return fe = -Pe < Be && Be < Pe ? Me : Ie(ee, Me = ee + Be, Pe), fe
    }

    function be(ee, Me, Pe) {
      return (ee - Me) / (Pe - Me)
    }

    function ve(ee, Me, Pe) {
      return (Pe - Me) * ee + Me
    }

    function ne(ee, Me) {
      const Pe = ee % Me;
      return 0 === Pe ? Me : ne(Me, Pe)
    }
    Pe.r(Me), Pe.d(Me, {
      Clamp: () => ke,
      DeltaAngle: () => Ze,
      Denormalize: () => ue,
      ExtractAsInt: () => Be,
      Hermite: () => Ue,
      Hermite1stDerivative: () => Ke,
      HighestCommonFactor: () => ne,
      ILog2: () => me,
      InverseLerp: () => ge,
      Lerp: () => Qe,
      LerpAngle: () => Fe,
      MoveTowards: () => Ie,
      MoveTowardsAngle: () => De,
      Normalize: () => Re,
      NormalizeRadians: () => ie,
      OutsideRange: () => Ee,
      PercentToRange: () => ve,
      PingPong: () => Se,
      RandomRange: () => Ne,
      RangeToPercent: () => be,
      Repeat: () => Oe,
      SmoothStep: () => re,
      ToHex: () => de,
      WithinEpsilon: () => fe
    })
  },
  39564: (ee, Me, Pe) => {
    function Be(ee, Me) {
      const Pe = [];
      for (let Be = 0; Be < ee; ++Be) Pe.push(Me());
      return Pe
    }

    function fe(ee, Me) {
      return Be(ee, Me)
    }
    Pe.d(Me, {
      c: () => Be,
      d: () => fe,
      f: () => Ne
    });
    const Ee = ["push", "splice", "pop", "shift", "unshift"];

    function Ne(ee, Me) {
      const Pe = Ee.map((Pe => function(ee, Me, Pe) {
        const Be = ee[Me];
        if ("function" !== typeof Be) return null;
        const fe = function() {
          const Be = ee.length,
            Ee = fe.previous.apply(ee, arguments);
          return Pe(Me, Be), Ee
        };
        return Be.next = fe, fe.previous = Be, ee[Me] = fe, () => {
          const Pe = fe.previous;
          if (!Pe) return;
          const Be = fe.next;
          Be ? (Pe.next = Be, Be.previous = Pe) : (Pe.next = void 0, ee[Me] = Pe), fe.next = void 0, fe.previous = void 0
        }
      }(ee, Pe, Me)));
      return () => {
        for (const ee of Pe) ee?.()
      }
    }
  },
  39593: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ee,
      h: () => fe
    });
    const Be = {};

    function fe(ee, Me) {
      Be[ee] = Me
    }

    function Ee(ee) {
      return Be[ee]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);