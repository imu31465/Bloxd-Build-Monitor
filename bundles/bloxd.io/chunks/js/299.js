export const id = 299;
export const ids = [299];
export const modules = {
  41046: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ke,
      h: () => ie,
      j: () => fe,
      m: () => Ae
    });
    var le = je(40924),
      Me = je(40920),
      ae = je(40951),
      Re = je(40959);

    function ne(ee) {
      return Math.pow(ee, Me.g)
    }

    function Ye(ee) {
      return ee <= .04045 ? .0773993808 * ee : Math.pow(.947867299 * (ee + .055), 2.4)
    }

    function re(ee) {
      return Math.pow(ee, Me.f)
    }

    function oe(ee) {
      return ee <= .0031308 ? 12.92 * ee : 1.055 * Math.pow(ee, .41666) - .055
    }
    class Ke {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = ee, this.g = Qe, this.b = je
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
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ee[Qe] = this.r, ee[Qe + 1] = this.g, ee[Qe + 2] = this.b, this
      }
      wK(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ke.FromArrayToRef(ee, Qe, this), this
      }
      toColor4() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new ie(this.r, this.g, this.b, ee)
      }
      XRe() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(ee) {
        return new Ke(this.r * ee.r, this.g * ee.g, this.b * ee.b)
      }
      multiplyToRef(ee, Qe) {
        return Qe.r = this.r * ee.r, Qe.g = this.g * ee.g, Qe.b = this.b * ee.b, Qe
      }
      multiplyInPlace(ee) {
        return this.r *= ee.r, this.g *= ee.g, this.b *= ee.b, this
      }
      multiplyByFloats(ee, Qe, je) {
        return new Ke(this.r * ee, this.g * Qe, this.b * je)
      }
      divide(ee) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ee, Qe) {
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
      minimizeInPlaceFromFloats(ee, Qe, je) {
        return this.r = Math.min(ee, this.r), this.g = Math.min(Qe, this.g), this.b = Math.min(je, this.b), this
      }
      maximizeInPlaceFromFloats(ee, Qe, je) {
        return this.r = Math.max(ee, this.r), this.g = Math.max(Qe, this.g), this.b = Math.max(je, this.b), this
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
      equalsFloats(ee, Qe, je) {
        return this.qoe(ee, Qe, je)
      }
      qoe(ee, Qe, je) {
        return this.r === ee && this.g === Qe && this.b === je
      }
      equalsWithEpsilon(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.c;
        return (0, ae.WithinEpsilon)(this.r, ee.r, Qe) && (0, ae.WithinEpsilon)(this.g, ee.g, Qe) && (0, ae.WithinEpsilon)(this.b, ee.b, Qe)
      }
      ci() {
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
      scaleToRef(ee, Qe) {
        return Qe.r = this.r * ee, Qe.g = this.g * ee, Qe.b = this.b * ee, Qe
      }
      scaleAndAddToRef(ee, Qe) {
        return Qe.r += this.r * ee, Qe.g += this.g * ee, Qe.b += this.b * ee, Qe
      }
      clampToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 ? arguments[2] : void 0;
        return je.r = (0, ae.Clamp)(this.r, ee, Qe), je.g = (0, ae.Clamp)(this.g, ee, Qe), je.b = (0, ae.Clamp)(this.b, ee, Qe), je
      }
      add(ee) {
        return new Ke(this.r + ee.r, this.g + ee.g, this.b + ee.b)
      }
      addInPlace(ee) {
        return this.r += ee.r, this.g += ee.g, this.b += ee.b, this
      }
      addInPlaceFromFloats(ee, Qe, je) {
        return this.r += ee, this.g += Qe, this.b += je, this
      }
      addToRef(ee, Qe) {
        return Qe.r = this.r + ee.r, Qe.g = this.g + ee.g, Qe.b = this.b + ee.b, Qe
      }
      subtract(ee) {
        return new Ke(this.r - ee.r, this.g - ee.g, this.b - ee.b)
      }
      subtractToRef(ee, Qe) {
        return Qe.r = this.r - ee.r, Qe.g = this.g - ee.g, Qe.b = this.b - ee.b, Qe
      }
      Zre(ee) {
        return this.r -= ee.r, this.g -= ee.g, this.b -= ee.b, this
      }
      subtractFromFloats(ee, Qe, je) {
        return new Ke(this.r - ee, this.g - Qe, this.b - je)
      }
      subtractFromFloatsToRef(ee, Qe, je, le) {
        return le.r = this.r - ee, le.g = this.g - Qe, le.b = this.b - je, le
      }
      clone() {
        return new Ke(this.r, this.g, this.b)
      }
      fC(ee) {
        return this.r = ee.r, this.g = ee.g, this.b = ee.b, this
      }
      fle(ee, Qe, je) {
        return this.r = ee, this.g = Qe, this.b = je, this
      }
      set(ee, Qe, je) {
        return this.fle(ee, Qe, je)
      }
      yje(ee) {
        return this.r = this.g = this.b = ee, this
      }
      toHexString() {
        const ee = Math.round(255 * this.r),
          Qe = Math.round(255 * this.g),
          je = Math.round(255 * this.b);
        return "#" + (0, ae.ToHex)(ee) + (0, ae.ToHex)(Qe) + (0, ae.ToHex)(je)
      }
      fromHexString(ee) {
        return "#" !== ee.substring(0, 1) || 7 !== ee.length || (this.r = parseInt(ee.substring(1, 3), 16) / 255, this.g = parseInt(ee.substring(3, 5), 16) / 255, this.b = parseInt(ee.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new Ke)
      }
      toHSVToRef(ee) {
        const Qe = this.r,
          je = this.g,
          le = this.b,
          Me = Math.max(Qe, je, le),
          ae = Math.min(Qe, je, le);
        let Re = 0,
          ne = 0;
        const Ye = Me,
          re = Me - ae;
        return 0 !== Me && (ne = re / Me), Me != ae && (Me == Qe ? (Re = (je - le) / re, je < le && (Re += 6)) : Me == je ? Re = (le - Qe) / re + 2 : Me == le && (Re = (Qe - je) / re + 4), Re *= 60), ee.r = Re, ee.g = ne, ee.b = Ye, ee
      }
      toLinearSpace() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = new Ke;
        return this.toLinearSpaceToRef(Qe, ee), Qe
      }
      toLinearSpaceToRef(ee) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Ye(this.r), ee.g = Ye(this.g), ee.b = Ye(this.b)) : (ee.r = ne(this.r), ee.g = ne(this.g), ee.b = ne(this.b)), this
      }
      toGammaSpace() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = new Ke;
        return this.toGammaSpaceToRef(Qe, ee), Qe
      }
      toGammaSpaceToRef(ee) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = oe(this.r), ee.g = oe(this.g), ee.b = oe(this.b)) : (ee.r = re(this.r), ee.g = re(this.g), ee.b = re(this.b)), this
      }
      static HSVtoRGBToRef(ee, Qe, je, le) {
        const Me = je * Qe,
          ae = ee / 60,
          Re = Me * (1 - Math.abs(ae % 2 - 1));
        let ne = 0,
          Ye = 0,
          re = 0;
        ae >= 0 && ae <= 1 ? (ne = Me, Ye = Re) : ae >= 1 && ae <= 2 ? (ne = Re, Ye = Me) : ae >= 2 && ae <= 3 ? (Ye = Me, re = Re) : ae >= 3 && ae <= 4 ? (Ye = Re, re = Me) : ae >= 4 && ae <= 5 ? (ne = Re, re = Me) : ae >= 5 && ae <= 6 && (ne = Me, re = Re);
        const oe = je - Me;
        return le.r = ne + oe, le.g = Ye + oe, le.b = re + oe, le
      }
      static FromHSV(ee, Qe, je) {
        const le = new Ke(0, 0, 0);
        return Ke.HSVtoRGBToRef(ee, Qe, je, le), le
      }
      static FromHexString(ee) {
        return new Ke(0, 0, 0).fromHexString(ee)
      }
      static FromArray(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ke(ee[Qe], ee[Qe + 1], ee[Qe + 2])
      }
      static FromArrayToRef(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        je.r = ee[Qe], je.g = ee[Qe + 1], je.b = ee[Qe + 2]
      }
      static FromInts(ee, Qe, je) {
        return new Ke(ee / 255, Qe / 255, je / 255)
      }
      static Lerp(ee, Qe, je) {
        const le = new Ke(0, 0, 0);
        return Ke.LerpToRef(ee, Qe, je, le), le
      }
      static LerpToRef(ee, Qe, je, le) {
        le.r = ee.r + (Qe.r - ee.r) * je, le.g = ee.g + (Qe.g - ee.g) * je, le.b = ee.b + (Qe.b - ee.b) * je
      }
      static Hermite(ee, Qe, je, le, Me) {
        const ae = Me * Me,
          Re = Me * ae,
          ne = 2 * Re - 3 * ae + 1,
          Ye = -2 * Re + 3 * ae,
          re = Re - 2 * ae + Me,
          oe = Re - ae,
          ie = ee.r * ne + je.r * Ye + Qe.r * re + le.r * oe,
          Ae = ee.g * ne + je.g * Ye + Qe.g * re + le.g * oe,
          we = ee.b * ne + je.b * Ye + Qe.b * re + le.b * oe;
        return new Ke(ie, Ae, we)
      }
      static Hermite1stDerivative(ee, Qe, je, le, Me) {
        const ae = Ke.Black();
        return this.Hermite1stDerivativeToRef(ee, Qe, je, le, Me, ae), ae
      }
      static Hermite1stDerivativeToRef(ee, Qe, je, le, Me, ae) {
        const Re = Me * Me;
        ae.r = 6 * (Re - Me) * ee.r + (3 * Re - 4 * Me + 1) * Qe.r + 6 * (-Re + Me) * je.r + (3 * Re - 2 * Me) * le.r, ae.g = 6 * (Re - Me) * ee.g + (3 * Re - 4 * Me + 1) * Qe.g + 6 * (-Re + Me) * je.g + (3 * Re - 2 * Me) * le.g, ae.b = 6 * (Re - Me) * ee.b + (3 * Re - 4 * Me + 1) * Qe.b + 6 * (-Re + Me) * je.b + (3 * Re - 2 * Me) * le.b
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
    class ie {
      constructor() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = ee, this.g = Qe, this.b = je, this.a = le
      }
      XRe() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ee[Qe] = this.r, ee[Qe + 1] = this.g, ee[Qe + 2] = this.b, ee[Qe + 3] = this.a, this
      }
      wK(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = ee[Qe], this.g = ee[Qe + 1], this.b = ee[Qe + 2], this.a = ee[Qe + 3], this
      }
      equals(ee) {
        return ee && this.r === ee.r && this.g === ee.g && this.b === ee.b && this.a === ee.a
      }
      add(ee) {
        return new ie(this.r + ee.r, this.g + ee.g, this.b + ee.b, this.a + ee.a)
      }
      addToRef(ee, Qe) {
        return Qe.r = this.r + ee.r, Qe.g = this.g + ee.g, Qe.b = this.b + ee.b, Qe.a = this.a + ee.a, Qe
      }
      addInPlace(ee) {
        return this.r += ee.r, this.g += ee.g, this.b += ee.b, this.a += ee.a, this
      }
      addInPlaceFromFloats(ee, Qe, je, le) {
        return this.r += ee, this.g += Qe, this.b += je, this.a += le, this
      }
      subtract(ee) {
        return new ie(this.r - ee.r, this.g - ee.g, this.b - ee.b, this.a - ee.a)
      }
      subtractToRef(ee, Qe) {
        return Qe.r = this.r - ee.r, Qe.g = this.g - ee.g, Qe.b = this.b - ee.b, Qe.a = this.a - ee.a, Qe
      }
      Zre(ee) {
        return this.r -= ee.r, this.g -= ee.g, this.b -= ee.b, this.a -= ee.a, this
      }
      subtractFromFloats(ee, Qe, je, le) {
        return new ie(this.r - ee, this.g - Qe, this.b - je, this.a - le)
      }
      subtractFromFloatsToRef(ee, Qe, je, le, Me) {
        return Me.r = this.r - ee, Me.g = this.g - Qe, Me.b = this.b - je, Me.a = this.a - le, Me
      }
      scale(ee) {
        return new ie(this.r * ee, this.g * ee, this.b * ee, this.a * ee)
      }
      scaleInPlace(ee) {
        return this.r *= ee, this.g *= ee, this.b *= ee, this.a *= ee, this
      }
      scaleToRef(ee, Qe) {
        return Qe.r = this.r * ee, Qe.g = this.g * ee, Qe.b = this.b * ee, Qe.a = this.a * ee, Qe
      }
      scaleAndAddToRef(ee, Qe) {
        return Qe.r += this.r * ee, Qe.g += this.g * ee, Qe.b += this.b * ee, Qe.a += this.a * ee, Qe
      }
      clampToRef() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          je = arguments.length > 2 ? arguments[2] : void 0;
        return je.r = (0, ae.Clamp)(this.r, ee, Qe), je.g = (0, ae.Clamp)(this.g, ee, Qe), je.b = (0, ae.Clamp)(this.b, ee, Qe), je.a = (0, ae.Clamp)(this.a, ee, Qe), je
      }
      multiply(ee) {
        return new ie(this.r * ee.r, this.g * ee.g, this.b * ee.b, this.a * ee.a)
      }
      multiplyToRef(ee, Qe) {
        return Qe.r = this.r * ee.r, Qe.g = this.g * ee.g, Qe.b = this.b * ee.b, Qe.a = this.a * ee.a, Qe
      }
      multiplyInPlace(ee) {
        return this.r *= ee.r, this.g *= ee.g, this.b *= ee.b, this.a *= ee.a, this
      }
      multiplyByFloats(ee, Qe, je, le) {
        return new ie(this.r * ee, this.g * Qe, this.b * je, this.a * le)
      }
      divide(ee) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ee, Qe) {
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
      minimizeInPlaceFromFloats(ee, Qe, je, le) {
        return this.r = Math.min(ee, this.r), this.g = Math.min(Qe, this.g), this.b = Math.min(je, this.b), this.a = Math.min(le, this.a), this
      }
      maximizeInPlaceFromFloats(ee, Qe, je, le) {
        return this.r = Math.max(ee, this.r), this.g = Math.max(Qe, this.g), this.b = Math.max(je, this.b), this.a = Math.max(le, this.a), this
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
      ci() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ee) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.c;
        return (0, ae.WithinEpsilon)(this.r, ee.r, Qe) && (0, ae.WithinEpsilon)(this.g, ee.g, Qe) && (0, ae.WithinEpsilon)(this.b, ee.b, Qe) && (0, ae.WithinEpsilon)(this.a, ee.a, Qe)
      }
      qoe(ee, Qe, je, le) {
        return this.r === ee && this.g === Qe && this.b === je && this.a === le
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
        return (new ie).fC(this)
      }
      fC(ee) {
        return this.r = ee.r, this.g = ee.g, this.b = ee.b, this.a = ee.a, this
      }
      fle(ee, Qe, je, le) {
        return this.r = ee, this.g = Qe, this.b = je, this.a = le, this
      }
      set(ee, Qe, je, le) {
        return this.fle(ee, Qe, je, le)
      }
      yje(ee) {
        return this.r = this.g = this.b = this.a = ee, this
      }
      toHexString() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = Math.round(255 * this.r),
          je = Math.round(255 * this.g),
          le = Math.round(255 * this.b);
        if (ee) return "#" + (0, ae.ToHex)(Qe) + (0, ae.ToHex)(je) + (0, ae.ToHex)(le);
        const Me = Math.round(255 * this.a);
        return "#" + (0, ae.ToHex)(Qe) + (0, ae.ToHex)(je) + (0, ae.ToHex)(le) + (0, ae.ToHex)(Me)
      }
      fromHexString(ee) {
        return "#" !== ee.substring(0, 1) || 9 !== ee.length && 7 !== ee.length || (this.r = parseInt(ee.substring(1, 3), 16) / 255, this.g = parseInt(ee.substring(3, 5), 16) / 255, this.b = parseInt(ee.substring(5, 7), 16) / 255, 9 === ee.length && (this.a = parseInt(ee.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = new ie;
        return this.toLinearSpaceToRef(Qe, ee), Qe
      }
      toLinearSpaceToRef(ee) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = Ye(this.r), ee.g = Ye(this.g), ee.b = Ye(this.b)) : (ee.r = ne(this.r), ee.g = ne(this.g), ee.b = ne(this.b)), ee.a = this.a, this
      }
      toGammaSpace() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qe = new ie;
        return this.toGammaSpaceToRef(Qe, ee), Qe
      }
      toGammaSpaceToRef(ee) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ee.r = oe(this.r), ee.g = oe(this.g), ee.b = oe(this.b)) : (ee.r = re(this.r), ee.g = re(this.g), ee.b = re(this.b)), ee.a = this.a, this
      }
      static FromHexString(ee) {
        return "#" !== ee.substring(0, 1) || 9 !== ee.length && 7 !== ee.length ? new ie(0, 0, 0, 0) : new ie(0, 0, 0, 1).fromHexString(ee)
      }
      static Lerp(ee, Qe, je) {
        return ie.LerpToRef(ee, Qe, je, new ie)
      }
      static LerpToRef(ee, Qe, je, le) {
        return le.r = ee.r + (Qe.r - ee.r) * je, le.g = ee.g + (Qe.g - ee.g) * je, le.b = ee.b + (Qe.b - ee.b) * je, le.a = ee.a + (Qe.a - ee.a) * je, le
      }
      static Hermite(ee, Qe, je, le, Me) {
        const ae = Me * Me,
          Re = Me * ae,
          ne = 2 * Re - 3 * ae + 1,
          Ye = -2 * Re + 3 * ae,
          re = Re - 2 * ae + Me,
          oe = Re - ae,
          Ke = ee.r * ne + je.r * Ye + Qe.r * re + le.r * oe,
          Ae = ee.g * ne + je.g * Ye + Qe.g * re + le.g * oe,
          we = ee.b * ne + je.b * Ye + Qe.b * re + le.b * oe,
          fe = ee.a * ne + je.a * Ye + Qe.a * re + le.a * oe;
        return new ie(Ke, Ae, we, fe)
      }
      static Hermite1stDerivative(ee, Qe, je, le, Me) {
        const ae = new ie;
        return this.Hermite1stDerivativeToRef(ee, Qe, je, le, Me, ae), ae
      }
      static Hermite1stDerivativeToRef(ee, Qe, je, le, Me, ae) {
        const Re = Me * Me;
        ae.r = 6 * (Re - Me) * ee.r + (3 * Re - 4 * Me + 1) * Qe.r + 6 * (-Re + Me) * je.r + (3 * Re - 2 * Me) * le.r, ae.g = 6 * (Re - Me) * ee.g + (3 * Re - 4 * Me + 1) * Qe.g + 6 * (-Re + Me) * je.g + (3 * Re - 2 * Me) * le.g, ae.b = 6 * (Re - Me) * ee.b + (3 * Re - 4 * Me + 1) * Qe.b + 6 * (-Re + Me) * je.b + (3 * Re - 2 * Me) * le.b, ae.a = 6 * (Re - Me) * ee.a + (3 * Re - 4 * Me + 1) * Qe.a + 6 * (-Re + Me) * je.a + (3 * Re - 2 * Me) * le.a
      }
      static FromColor3(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new ie(ee.r, ee.g, ee.b, Qe)
      }
      static FromArray(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new ie(ee[Qe], ee[Qe + 1], ee[Qe + 2], ee[Qe + 3])
      }
      static FromArrayToRef(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          je = arguments.length > 2 ? arguments[2] : void 0;
        je.r = ee[Qe], je.g = ee[Qe + 1], je.b = ee[Qe + 2], je.a = ee[Qe + 3]
      }
      static FromInts(ee, Qe, je, le) {
        return new ie(ee / 255, Qe / 255, je / 255, le / 255)
      }
      static CheckColors4(ee, Qe) {
        if (ee.length === 3 * Qe) {
          const Qe = [];
          for (let je = 0; je < ee.length; je += 3) {
            const le = je / 3 * 4;
            Qe[le] = ee[je], Qe[le + 1] = ee[je + 1], Qe[le + 2] = ee[je + 2], Qe[le + 3] = 1
          }
          return Qe
        }
        return ee
      }
    }
    ie._V8PerformanceHack = new ie(.5, .5, .5, .5);
    class Ae {}
    Ae.Color3 = (0, le.b)(3, Ke.Black), Ae.Color4 = (0, le.b)(3, (() => new ie(0, 0, 0, 0)));
    let we = !1;

    function fe() {
      we || (we = !0, Object.defineProperties(Ke.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(ie.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, Re.e)("BABYLON.Color3", Ke), (0, Re.e)("BABYLON.Color4", ie))
    }
  },
  40920: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      f: () => le,
      g: () => Me
    });
    const le = 1 / 2.2,
      Me = 2.2;
    Math.sqrt(5);
    let ae = .001
  },
  40951: (ee, Qe, je) => {
    function le(ee) {
      return parseInt(ee.toString().replace(/\W/g, ""))
    }

    function Me(ee, Qe) {
      let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ee - Qe) <= je
    }

    function ae(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ee < Qe - le || ee > je + le
    }

    function Re(ee, Qe) {
      return ee === Qe ? ee : Math.random() * (Qe - ee) + ee
    }

    function ne(ee, Qe, je) {
      return ee + (Qe - ee) * je
    }

    function Ye(ee, Qe, je) {
      let le = Ne(Qe - ee, 360);
      return le > 180 && (le -= 360), ee + le * ie(je)
    }

    function re(ee, Qe, je) {
      let le;
      return le = ee != Qe ? ie((je - ee) / (Qe - ee)) : 0, le
    }

    function oe(ee, Qe, je, le, Me) {
      const ae = Me * Me,
        Re = Me * ae;
      return ee * (2 * Re - 3 * ae + 1) + je * (-2 * Re + 3 * ae) + Qe * (Re - 2 * ae + Me) + le * (Re - ae)
    }

    function Ke(ee, Qe, je, le, Me) {
      const ae = Me * Me;
      return 6 * (ae - Me) * ee + (3 * ae - 4 * Me + 1) * Qe + 6 * (-ae + Me) * je + (3 * ae - 2 * Me) * le
    }

    function ie(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(je, Math.max(Qe, ee))
    }

    function Ae(ee) {
      return ee -= 2 * Math.PI * Math.floor((ee + Math.PI) / (2 * Math.PI))
    }

    function we(ee) {
      const Qe = ee.toString(16);
      return ee <= 15 ? ("0" + Qe).toUpperCase() : Qe.toUpperCase()
    }

    function fe(ee) {
      if (Math.log2) return Math.floor(Math.log2(ee));
      if (ee < 0) return NaN;
      if (0 === ee) return -1 / 0;
      let Qe = 0;
      if (ee < 1) {
        for (; ee < 1;) Qe++, ee *= 2;
        Qe = -Qe
      } else if (ee > 1)
        for (; ee > 1;) Qe++, ee = Math.floor(ee / 2);
      return Qe
    }

    function Ne(ee, Qe) {
      return ee - Math.floor(ee / Qe) * Qe
    }

    function Pe(ee, Qe, je) {
      return (ee - Qe) / (je - Qe)
    }

    function me(ee, Qe, je) {
      return ee * (je - Qe) + Qe
    }

    function pe(ee, Qe) {
      let je = Ne(Qe - ee, 360);
      return je > 180 && (je -= 360), je
    }

    function ce(ee, Qe) {
      const je = Ne(ee, 2 * Qe);
      return Qe - Math.abs(je - Qe)
    }

    function ve(ee, Qe, je) {
      let le = ie(je);
      return le = -2 * le * le * le + 3 * le * le, Qe * le + ee * (1 - le)
    }

    function Se(ee, Qe, je) {
      let le;
      return le = Math.abs(Qe - ee) <= je ? Qe : ee + Math.sign(Qe - ee) * je, le
    }

    function he(ee, Qe, je) {
      const le = pe(ee, Qe);
      let Me;
      return Me = -je < le && le < je ? Qe : Se(ee, Qe = ee + le, je), Me
    }

    function Ge(ee, Qe, je) {
      return (ee - Qe) / (je - Qe)
    }

    function Fe(ee, Qe, je) {
      return (je - Qe) * ee + Qe
    }

    function ge(ee, Qe) {
      const je = ee % Qe;
      return 0 === je ? Qe : ge(Qe, je)
    }
    je.r(Qe), je.d(Qe, {
      Clamp: () => ie,
      DeltaAngle: () => pe,
      Denormalize: () => me,
      ExtractAsInt: () => le,
      Hermite: () => oe,
      Hermite1stDerivative: () => Ke,
      HighestCommonFactor: () => ge,
      ILog2: () => fe,
      InverseLerp: () => re,
      Lerp: () => ne,
      LerpAngle: () => Ye,
      MoveTowards: () => Se,
      MoveTowardsAngle: () => he,
      Normalize: () => Pe,
      NormalizeRadians: () => Ae,
      OutsideRange: () => ae,
      PercentToRange: () => Fe,
      PingPong: () => ce,
      RandomRange: () => Re,
      RangeToPercent: () => Ge,
      Repeat: () => Ne,
      SmoothStep: () => ve,
      ToHex: () => we,
      WithinEpsilon: () => Me
    })
  },
  40924: (ee, Qe, je) => {
    function le(ee, Qe) {
      const je = [];
      for (let le = 0; le < ee; ++le) je.push(Qe());
      return je
    }

    function Me(ee, Qe) {
      return le(ee, Qe)
    }
    je.d(Qe, {
      b: () => le,
      e: () => Me,
      g: () => Re
    });
    const ae = ["push", "splice", "pop", "shift", "unshift"];

    function Re(ee, Qe) {
      const je = ae.map((je => function(ee, Qe, je) {
        const le = ee[Qe];
        if ("function" !== typeof le) return null;
        const Me = function() {
          const le = ee.length,
            ae = Me.previous.apply(ee, arguments);
          return je(Qe, le), ae
        };
        return le.next = Me, Me.previous = le, ee[Qe] = Me, () => {
          const je = Me.previous;
          if (!je) return;
          const le = Me.next;
          le ? (je.next = le, le.previous = je) : (je.next = void 0, ee[Qe] = je), Me.next = void 0, Me.previous = void 0
        }
      }(ee, je, Qe)));
      return () => {
        for (const ee of je) ee?.()
      }
    }
  },
  40959: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      e: () => Me
    });
    const le = {};

    function Me(ee, Qe) {
      le[ee] = Qe
    }

    function ae(ee) {
      return le[ee]
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);