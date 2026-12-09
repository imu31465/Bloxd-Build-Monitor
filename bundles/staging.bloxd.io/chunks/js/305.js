export const id = 305;
export const ids = [305];
export const modules = {
  41329: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => mt,
      e: () => Tt,
      g: () => ft,
      h: () => Ot
    });
    var Lt = ht(41239),
      Rt = ht(41232),
      At = ht(41267),
      bt = ht(41278);

    function Ut(tt) {
      return Math.pow(tt, Rt.i)
    }

    function Gt(tt) {
      return tt <= .04045 ? .0773993808 * tt : Math.pow(.947867299 * (tt + .055), 2.4)
    }

    function et(tt) {
      return Math.pow(tt, Rt.e)
    }

    function kt(tt) {
      return tt <= .0031308 ? 12.92 * tt : 1.055 * Math.pow(tt, .41666) - .055
    }
    class mt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = tt, this.g = pt, this.b = ht
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let tt = 255 * this.r | 0;
        return tt = 397 * tt ^ 255 * this.g, tt = 397 * tt ^ 255 * this.b, tt
      }
      toArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tt[pt] = this.r, tt[pt + 1] = this.g, tt[pt + 2] = this.b, this
      }
      Gm(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return mt.FromArrayToRef(tt, pt, this), this
      }
      toColor4() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new Tt(this.r, this.g, this.b, tt)
      }
      bUt() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(tt) {
        return new mt(this.r * tt.r, this.g * tt.g, this.b * tt.b)
      }
      multiplyToRef(tt, pt) {
        return pt.r = this.r * tt.r, pt.g = this.g * tt.g, pt.b = this.b * tt.b, pt
      }
      multiplyInPlace(tt) {
        return this.r *= tt.r, this.g *= tt.g, this.b *= tt.b, this
      }
      multiplyByFloats(tt, pt, ht) {
        return new mt(this.r * tt, this.g * pt, this.b * ht)
      }
      divide(tt) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(tt, pt) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(tt) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(tt) {
        return this.minimizeInPlaceFromFloats(tt.r, tt.g, tt.b)
      }
      maximizeInPlace(tt) {
        return this.maximizeInPlaceFromFloats(tt.r, tt.g, tt.b)
      }
      minimizeInPlaceFromFloats(tt, pt, ht) {
        return this.r = Math.min(tt, this.r), this.g = Math.min(pt, this.g), this.b = Math.min(ht, this.b), this
      }
      maximizeInPlaceFromFloats(tt, pt, ht) {
        return this.r = Math.max(tt, this.r), this.g = Math.max(pt, this.g), this.b = Math.max(ht, this.b), this
      }
      floorToRef(tt) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(tt) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(tt) {
        return tt && this.r === tt.r && this.g === tt.g && this.b === tt.b
      }
      equalsFloats(tt, pt, ht) {
        return this.Jkt(tt, pt, ht)
      }
      Jkt(tt, pt, ht) {
        return this.r === tt && this.g === pt && this.b === ht
      }
      equalsWithEpsilon(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt.d;
        return (0, At.WithinEpsilon)(this.r, tt.r, pt) && (0, At.WithinEpsilon)(this.g, tt.g, pt) && (0, At.WithinEpsilon)(this.b, tt.b, pt)
      }
      Of() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(tt) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(tt) {
        return new mt(this.r * tt, this.g * tt, this.b * tt)
      }
      scaleInPlace(tt) {
        return this.r *= tt, this.g *= tt, this.b *= tt, this
      }
      scaleToRef(tt, pt) {
        return pt.r = this.r * tt, pt.g = this.g * tt, pt.b = this.b * tt, pt
      }
      scaleAndAddToRef(tt, pt) {
        return pt.r += this.r * tt, pt.g += this.g * tt, pt.b += this.b * tt, pt
      }
      clampToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        return ht.r = (0, At.Clamp)(this.r, tt, pt), ht.g = (0, At.Clamp)(this.g, tt, pt), ht.b = (0, At.Clamp)(this.b, tt, pt), ht
      }
      add(tt) {
        return new mt(this.r + tt.r, this.g + tt.g, this.b + tt.b)
      }
      addInPlace(tt) {
        return this.r += tt.r, this.g += tt.g, this.b += tt.b, this
      }
      addInPlaceFromFloats(tt, pt, ht) {
        return this.r += tt, this.g += pt, this.b += ht, this
      }
      addToRef(tt, pt) {
        return pt.r = this.r + tt.r, pt.g = this.g + tt.g, pt.b = this.b + tt.b, pt
      }
      subtract(tt) {
        return new mt(this.r - tt.r, this.g - tt.g, this.b - tt.b)
      }
      subtractToRef(tt, pt) {
        return pt.r = this.r - tt.r, pt.g = this.g - tt.g, pt.b = this.b - tt.b, pt
      }
      Ikt(tt) {
        return this.r -= tt.r, this.g -= tt.g, this.b -= tt.b, this
      }
      subtractFromFloats(tt, pt, ht) {
        return new mt(this.r - tt, this.g - pt, this.b - ht)
      }
      subtractFromFloatsToRef(tt, pt, ht, Lt) {
        return Lt.r = this.r - tt, Lt.g = this.g - pt, Lt.b = this.b - ht, Lt
      }
      clone() {
        return new mt(this.r, this.g, this.b)
      }
      Jw(tt) {
        return this.r = tt.r, this.g = tt.g, this.b = tt.b, this
      }
      MLt(tt, pt, ht) {
        return this.r = tt, this.g = pt, this.b = ht, this
      }
      set(tt, pt, ht) {
        return this.MLt(tt, pt, ht)
      }
      Eht(tt) {
        return this.r = this.g = this.b = tt, this
      }
      toHexString() {
        const tt = Math.round(255 * this.r),
          pt = Math.round(255 * this.g),
          ht = Math.round(255 * this.b);
        return "#" + (0, At.ToHex)(tt) + (0, At.ToHex)(pt) + (0, At.ToHex)(ht)
      }
      fromHexString(tt) {
        return "#" !== tt.substring(0, 1) || 7 !== tt.length || (this.r = parseInt(tt.substring(1, 3), 16) / 255, this.g = parseInt(tt.substring(3, 5), 16) / 255, this.b = parseInt(tt.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new mt)
      }
      toHSVToRef(tt) {
        const pt = this.r,
          ht = this.g,
          Lt = this.b,
          Rt = Math.max(pt, ht, Lt),
          At = Math.min(pt, ht, Lt);
        let bt = 0,
          Ut = 0;
        const Gt = Rt,
          et = Rt - At;
        return 0 !== Rt && (Ut = et / Rt), Rt != At && (Rt == pt ? (bt = (ht - Lt) / et, ht < Lt && (bt += 6)) : Rt == ht ? bt = (Lt - pt) / et + 2 : Rt == Lt && (bt = (pt - ht) / et + 4), bt *= 60), tt.r = bt, tt.g = Ut, tt.b = Gt, tt
      }
      toLinearSpace() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = new mt;
        return this.toLinearSpaceToRef(pt, tt), pt
      }
      toLinearSpaceToRef(tt) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (tt.r = Gt(this.r), tt.g = Gt(this.g), tt.b = Gt(this.b)) : (tt.r = Ut(this.r), tt.g = Ut(this.g), tt.b = Ut(this.b)), this
      }
      toGammaSpace() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = new mt;
        return this.toGammaSpaceToRef(pt, tt), pt
      }
      toGammaSpaceToRef(tt) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (tt.r = kt(this.r), tt.g = kt(this.g), tt.b = kt(this.b)) : (tt.r = et(this.r), tt.g = et(this.g), tt.b = et(this.b)), this
      }
      static HSVtoRGBToRef(tt, pt, ht, Lt) {
        const Rt = ht * pt,
          At = tt / 60,
          bt = Rt * (1 - Math.abs(At % 2 - 1));
        let Ut = 0,
          Gt = 0,
          et = 0;
        At >= 0 && At <= 1 ? (Ut = Rt, Gt = bt) : At >= 1 && At <= 2 ? (Ut = bt, Gt = Rt) : At >= 2 && At <= 3 ? (Gt = Rt, et = bt) : At >= 3 && At <= 4 ? (Gt = bt, et = Rt) : At >= 4 && At <= 5 ? (Ut = bt, et = Rt) : At >= 5 && At <= 6 && (Ut = Rt, et = bt);
        const kt = ht - Rt;
        return Lt.r = Ut + kt, Lt.g = Gt + kt, Lt.b = et + kt, Lt
      }
      static FromHSV(tt, pt, ht) {
        const Lt = new mt(0, 0, 0);
        return mt.HSVtoRGBToRef(tt, pt, ht, Lt), Lt
      }
      static FromHexString(tt) {
        return new mt(0, 0, 0).fromHexString(tt)
      }
      static FromArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new mt(tt[pt], tt[pt + 1], tt[pt + 2])
      }
      static FromArrayToRef(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        ht.r = tt[pt], ht.g = tt[pt + 1], ht.b = tt[pt + 2]
      }
      static FromInts(tt, pt, ht) {
        return new mt(tt / 255, pt / 255, ht / 255)
      }
      static Lerp(tt, pt, ht) {
        const Lt = new mt(0, 0, 0);
        return mt.LerpToRef(tt, pt, ht, Lt), Lt
      }
      static LerpToRef(tt, pt, ht, Lt) {
        Lt.r = tt.r + (pt.r - tt.r) * ht, Lt.g = tt.g + (pt.g - tt.g) * ht, Lt.b = tt.b + (pt.b - tt.b) * ht
      }
      static Hermite(tt, pt, ht, Lt, Rt) {
        const At = Rt * Rt,
          bt = Rt * At,
          Ut = 2 * bt - 3 * At + 1,
          Gt = -2 * bt + 3 * At,
          et = bt - 2 * At + Rt,
          kt = bt - At,
          Tt = tt.r * Ut + ht.r * Gt + pt.r * et + Lt.r * kt,
          Ot = tt.g * Ut + ht.g * Gt + pt.g * et + Lt.g * kt,
          rt = tt.b * Ut + ht.b * Gt + pt.b * et + Lt.b * kt;
        return new mt(Tt, Ot, rt)
      }
      static Hermite1stDerivative(tt, pt, ht, Lt, Rt) {
        const At = mt.Black();
        return this.Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At), At
      }
      static Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At) {
        const bt = Rt * Rt;
        At.r = 6 * (bt - Rt) * tt.r + (3 * bt - 4 * Rt + 1) * pt.r + 6 * (-bt + Rt) * ht.r + (3 * bt - 2 * Rt) * Lt.r, At.g = 6 * (bt - Rt) * tt.g + (3 * bt - 4 * Rt + 1) * pt.g + 6 * (-bt + Rt) * ht.g + (3 * bt - 2 * Rt) * Lt.g, At.b = 6 * (bt - Rt) * tt.b + (3 * bt - 4 * Rt + 1) * pt.b + 6 * (-bt + Rt) * ht.b + (3 * bt - 2 * Rt) * Lt.b
      }
      static Red() {
        return new mt(1, 0, 0)
      }
      static Green() {
        return new mt(0, 1, 0)
      }
      static Blue() {
        return new mt(0, 0, 1)
      }
      static Black() {
        return new mt(0, 0, 0)
      }
      static get BlackReadOnly() {
        return mt._BlackReadOnly
      }
      static White() {
        return new mt(1, 1, 1)
      }
      static Purple() {
        return new mt(.5, 0, .5)
      }
      static Magenta() {
        return new mt(1, 0, 1)
      }
      static Yellow() {
        return new mt(1, 1, 0)
      }
      static Gray() {
        return new mt(.5, .5, .5)
      }
      static Teal() {
        return new mt(0, 1, 1)
      }
      static Random() {
        return new mt(Math.random(), Math.random(), Math.random())
      }
    }
    mt._V8PerformanceHack = new mt(.5, .5, .5), mt._BlackReadOnly = mt.Black();
    class Tt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = tt, this.g = pt, this.b = ht, this.a = Lt
      }
      bUt() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tt[pt] = this.r, tt[pt + 1] = this.g, tt[pt + 2] = this.b, tt[pt + 3] = this.a, this
      }
      Gm(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = tt[pt], this.g = tt[pt + 1], this.b = tt[pt + 2], this.a = tt[pt + 3], this
      }
      equals(tt) {
        return tt && this.r === tt.r && this.g === tt.g && this.b === tt.b && this.a === tt.a
      }
      add(tt) {
        return new Tt(this.r + tt.r, this.g + tt.g, this.b + tt.b, this.a + tt.a)
      }
      addToRef(tt, pt) {
        return pt.r = this.r + tt.r, pt.g = this.g + tt.g, pt.b = this.b + tt.b, pt.a = this.a + tt.a, pt
      }
      addInPlace(tt) {
        return this.r += tt.r, this.g += tt.g, this.b += tt.b, this.a += tt.a, this
      }
      addInPlaceFromFloats(tt, pt, ht, Lt) {
        return this.r += tt, this.g += pt, this.b += ht, this.a += Lt, this
      }
      subtract(tt) {
        return new Tt(this.r - tt.r, this.g - tt.g, this.b - tt.b, this.a - tt.a)
      }
      subtractToRef(tt, pt) {
        return pt.r = this.r - tt.r, pt.g = this.g - tt.g, pt.b = this.b - tt.b, pt.a = this.a - tt.a, pt
      }
      Ikt(tt) {
        return this.r -= tt.r, this.g -= tt.g, this.b -= tt.b, this.a -= tt.a, this
      }
      subtractFromFloats(tt, pt, ht, Lt) {
        return new Tt(this.r - tt, this.g - pt, this.b - ht, this.a - Lt)
      }
      subtractFromFloatsToRef(tt, pt, ht, Lt, Rt) {
        return Rt.r = this.r - tt, Rt.g = this.g - pt, Rt.b = this.b - ht, Rt.a = this.a - Lt, Rt
      }
      scale(tt) {
        return new Tt(this.r * tt, this.g * tt, this.b * tt, this.a * tt)
      }
      scaleInPlace(tt) {
        return this.r *= tt, this.g *= tt, this.b *= tt, this.a *= tt, this
      }
      scaleToRef(tt, pt) {
        return pt.r = this.r * tt, pt.g = this.g * tt, pt.b = this.b * tt, pt.a = this.a * tt, pt
      }
      scaleAndAddToRef(tt, pt) {
        return pt.r += this.r * tt, pt.g += this.g * tt, pt.b += this.b * tt, pt.a += this.a * tt, pt
      }
      clampToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        return ht.r = (0, At.Clamp)(this.r, tt, pt), ht.g = (0, At.Clamp)(this.g, tt, pt), ht.b = (0, At.Clamp)(this.b, tt, pt), ht.a = (0, At.Clamp)(this.a, tt, pt), ht
      }
      multiply(tt) {
        return new Tt(this.r * tt.r, this.g * tt.g, this.b * tt.b, this.a * tt.a)
      }
      multiplyToRef(tt, pt) {
        return pt.r = this.r * tt.r, pt.g = this.g * tt.g, pt.b = this.b * tt.b, pt.a = this.a * tt.a, pt
      }
      multiplyInPlace(tt) {
        return this.r *= tt.r, this.g *= tt.g, this.b *= tt.b, this.a *= tt.a, this
      }
      multiplyByFloats(tt, pt, ht, Lt) {
        return new Tt(this.r * tt, this.g * pt, this.b * ht, this.a * Lt)
      }
      divide(tt) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(tt, pt) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(tt) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(tt) {
        return this.r = Math.min(this.r, tt.r), this.g = Math.min(this.g, tt.g), this.b = Math.min(this.b, tt.b), this.a = Math.min(this.a, tt.a), this
      }
      maximizeInPlace(tt) {
        return this.r = Math.max(this.r, tt.r), this.g = Math.max(this.g, tt.g), this.b = Math.max(this.b, tt.b), this.a = Math.max(this.a, tt.a), this
      }
      minimizeInPlaceFromFloats(tt, pt, ht, Lt) {
        return this.r = Math.min(tt, this.r), this.g = Math.min(pt, this.g), this.b = Math.min(ht, this.b), this.a = Math.min(Lt, this.a), this
      }
      maximizeInPlaceFromFloats(tt, pt, ht, Lt) {
        return this.r = Math.max(tt, this.r), this.g = Math.max(pt, this.g), this.b = Math.max(ht, this.b), this.a = Math.max(Lt, this.a), this
      }
      floorToRef(tt) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(tt) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      Of() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(tt) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt.d;
        return (0, At.WithinEpsilon)(this.r, tt.r, pt) && (0, At.WithinEpsilon)(this.g, tt.g, pt) && (0, At.WithinEpsilon)(this.b, tt.b, pt) && (0, At.WithinEpsilon)(this.a, tt.a, pt)
      }
      Jkt(tt, pt, ht, Lt) {
        return this.r === tt && this.g === pt && this.b === ht && this.a === Lt
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let tt = 255 * this.r | 0;
        return tt = 397 * tt ^ 255 * this.g, tt = 397 * tt ^ 255 * this.b, tt = 397 * tt ^ 255 * this.a, tt
      }
      clone() {
        return (new Tt).Jw(this)
      }
      Jw(tt) {
        return this.r = tt.r, this.g = tt.g, this.b = tt.b, this.a = tt.a, this
      }
      MLt(tt, pt, ht, Lt) {
        return this.r = tt, this.g = pt, this.b = ht, this.a = Lt, this
      }
      set(tt, pt, ht, Lt) {
        return this.MLt(tt, pt, ht, Lt)
      }
      Eht(tt) {
        return this.r = this.g = this.b = this.a = tt, this
      }
      toHexString() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = Math.round(255 * this.r),
          ht = Math.round(255 * this.g),
          Lt = Math.round(255 * this.b);
        if (tt) return "#" + (0, At.ToHex)(pt) + (0, At.ToHex)(ht) + (0, At.ToHex)(Lt);
        const Rt = Math.round(255 * this.a);
        return "#" + (0, At.ToHex)(pt) + (0, At.ToHex)(ht) + (0, At.ToHex)(Lt) + (0, At.ToHex)(Rt)
      }
      fromHexString(tt) {
        return "#" !== tt.substring(0, 1) || 9 !== tt.length && 7 !== tt.length || (this.r = parseInt(tt.substring(1, 3), 16) / 255, this.g = parseInt(tt.substring(3, 5), 16) / 255, this.b = parseInt(tt.substring(5, 7), 16) / 255, 9 === tt.length && (this.a = parseInt(tt.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = new Tt;
        return this.toLinearSpaceToRef(pt, tt), pt
      }
      toLinearSpaceToRef(tt) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (tt.r = Gt(this.r), tt.g = Gt(this.g), tt.b = Gt(this.b)) : (tt.r = Ut(this.r), tt.g = Ut(this.g), tt.b = Ut(this.b)), tt.a = this.a, this
      }
      toGammaSpace() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const pt = new Tt;
        return this.toGammaSpaceToRef(pt, tt), pt
      }
      toGammaSpaceToRef(tt) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (tt.r = kt(this.r), tt.g = kt(this.g), tt.b = kt(this.b)) : (tt.r = et(this.r), tt.g = et(this.g), tt.b = et(this.b)), tt.a = this.a, this
      }
      static FromHexString(tt) {
        return "#" !== tt.substring(0, 1) || 9 !== tt.length && 7 !== tt.length ? new Tt(0, 0, 0, 0) : new Tt(0, 0, 0, 1).fromHexString(tt)
      }
      static Lerp(tt, pt, ht) {
        return Tt.LerpToRef(tt, pt, ht, new Tt)
      }
      static LerpToRef(tt, pt, ht, Lt) {
        return Lt.r = tt.r + (pt.r - tt.r) * ht, Lt.g = tt.g + (pt.g - tt.g) * ht, Lt.b = tt.b + (pt.b - tt.b) * ht, Lt.a = tt.a + (pt.a - tt.a) * ht, Lt
      }
      static Hermite(tt, pt, ht, Lt, Rt) {
        const At = Rt * Rt,
          bt = Rt * At,
          Ut = 2 * bt - 3 * At + 1,
          Gt = -2 * bt + 3 * At,
          et = bt - 2 * At + Rt,
          kt = bt - At,
          mt = tt.r * Ut + ht.r * Gt + pt.r * et + Lt.r * kt,
          Ot = tt.g * Ut + ht.g * Gt + pt.g * et + Lt.g * kt,
          rt = tt.b * Ut + ht.b * Gt + pt.b * et + Lt.b * kt,
          ft = tt.a * Ut + ht.a * Gt + pt.a * et + Lt.a * kt;
        return new Tt(mt, Ot, rt, ft)
      }
      static Hermite1stDerivative(tt, pt, ht, Lt, Rt) {
        const At = new Tt;
        return this.Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At), At
      }
      static Hermite1stDerivativeToRef(tt, pt, ht, Lt, Rt, At) {
        const bt = Rt * Rt;
        At.r = 6 * (bt - Rt) * tt.r + (3 * bt - 4 * Rt + 1) * pt.r + 6 * (-bt + Rt) * ht.r + (3 * bt - 2 * Rt) * Lt.r, At.g = 6 * (bt - Rt) * tt.g + (3 * bt - 4 * Rt + 1) * pt.g + 6 * (-bt + Rt) * ht.g + (3 * bt - 2 * Rt) * Lt.g, At.b = 6 * (bt - Rt) * tt.b + (3 * bt - 4 * Rt + 1) * pt.b + 6 * (-bt + Rt) * ht.b + (3 * bt - 2 * Rt) * Lt.b, At.a = 6 * (bt - Rt) * tt.a + (3 * bt - 4 * Rt + 1) * pt.a + 6 * (-bt + Rt) * ht.a + (3 * bt - 2 * Rt) * Lt.a
      }
      static FromColor3(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Tt(tt.r, tt.g, tt.b, pt)
      }
      static FromArray(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Tt(tt[pt], tt[pt + 1], tt[pt + 2], tt[pt + 3])
      }
      static FromArrayToRef(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ht = arguments.length > 2 ? arguments[2] : void 0;
        ht.r = tt[pt], ht.g = tt[pt + 1], ht.b = tt[pt + 2], ht.a = tt[pt + 3]
      }
      static FromInts(tt, pt, ht, Lt) {
        return new Tt(tt / 255, pt / 255, ht / 255, Lt / 255)
      }
      static CheckColors4(tt, pt) {
        if (tt.length === 3 * pt) {
          const pt = [];
          for (let ht = 0; ht < tt.length; ht += 3) {
            const Lt = ht / 3 * 4;
            pt[Lt] = tt[ht], pt[Lt + 1] = tt[ht + 1], pt[Lt + 2] = tt[ht + 2], pt[Lt + 3] = 1
          }
          return pt
        }
        return tt
      }
    }
    Tt._V8PerformanceHack = new Tt(.5, .5, .5, .5);
    class Ot {}
    Ot.Color3 = (0, Lt.c)(3, mt.Black), Ot.Color4 = (0, Lt.c)(3, (() => new Tt(0, 0, 0, 0)));
    let rt = !1;

    function ft() {
      rt || (rt = !0, Object.defineProperties(mt.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Tt.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, bt.e)("BABYLON.Color3", mt), (0, bt.e)("BABYLON.Color4", Tt))
    }
  },
  41232: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Lt,
      i: () => Rt
    });
    const Lt = 1 / 2.2,
      Rt = 2.2;
    Math.sqrt(5);
    let At = .001
  },
  41267: (tt, pt, ht) => {
    function Lt(tt) {
      return parseInt(tt.toString().replace(/\W/g, ""))
    }

    function Rt(tt, pt) {
      let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(tt - pt) <= ht
    }

    function At(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return tt < pt - Lt || tt > ht + Lt
    }

    function bt(tt, pt) {
      return tt === pt ? tt : Math.random() * (pt - tt) + tt
    }

    function Ut(tt, pt, ht) {
      return tt + (pt - tt) * ht
    }

    function Gt(tt, pt, ht) {
      let Lt = Kt(pt - tt, 360);
      return Lt > 180 && (Lt -= 360), tt + Lt * Tt(ht)
    }

    function et(tt, pt, ht) {
      let Lt;
      return Lt = tt != pt ? Tt((ht - tt) / (pt - tt)) : 0, Lt
    }

    function kt(tt, pt, ht, Lt, Rt) {
      const At = Rt * Rt,
        bt = Rt * At;
      return tt * (2 * bt - 3 * At + 1) + ht * (-2 * bt + 3 * At) + pt * (bt - 2 * At + Rt) + Lt * (bt - At)
    }

    function mt(tt, pt, ht, Lt, Rt) {
      const At = Rt * Rt;
      return 6 * (At - Rt) * tt + (3 * At - 4 * Rt + 1) * pt + 6 * (-At + Rt) * ht + (3 * At - 2 * Rt) * Lt
    }

    function Tt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(ht, Math.max(pt, tt))
    }

    function Ot(tt) {
      return tt -= 2 * Math.PI * Math.floor((tt + Math.PI) / (2 * Math.PI))
    }

    function rt(tt) {
      const pt = tt.toString(16);
      return tt <= 15 ? ("0" + pt).toUpperCase() : pt.toUpperCase()
    }

    function ft(tt) {
      if (Math.log2) return Math.floor(Math.log2(tt));
      if (tt < 0) return NaN;
      if (0 === tt) return -1 / 0;
      let pt = 0;
      if (tt < 1) {
        for (; tt < 1;) pt++, tt *= 2;
        pt = -pt
      } else if (tt > 1)
        for (; tt > 1;) pt++, tt = Math.floor(tt / 2);
      return pt
    }

    function Kt(tt, pt) {
      return tt - Math.floor(tt / pt) * pt
    }

    function it(tt, pt, ht) {
      return (tt - pt) / (ht - pt)
    }

    function qt(tt, pt, ht) {
      return tt * (ht - pt) + pt
    }

    function ot(tt, pt) {
      let ht = Kt(pt - tt, 360);
      return ht > 180 && (ht -= 360), ht
    }

    function It(tt, pt) {
      const ht = Kt(tt, 2 * pt);
      return pt - Math.abs(ht - pt)
    }

    function Qt(tt, pt, ht) {
      let Lt = Tt(ht);
      return Lt = -2 * Lt * Lt * Lt + 3 * Lt * Lt, pt * Lt + tt * (1 - Lt)
    }

    function Yt(tt, pt, ht) {
      let Lt;
      return Lt = Math.abs(pt - tt) <= ht ? pt : tt + Math.sign(pt - tt) * ht, Lt
    }

    function Bt(tt, pt, ht) {
      const Lt = ot(tt, pt);
      let Rt;
      return Rt = -ht < Lt && Lt < ht ? pt : Yt(tt, pt = tt + Lt, ht), Rt
    }

    function Dt(tt, pt, ht) {
      return (tt - pt) / (ht - pt)
    }

    function Mt(tt, pt, ht) {
      return (ht - pt) * tt + pt
    }

    function Ct(tt, pt) {
      const ht = tt % pt;
      return 0 === ht ? pt : Ct(pt, ht)
    }
    ht.r(pt), ht.d(pt, {
      Clamp: () => Tt,
      DeltaAngle: () => ot,
      Denormalize: () => qt,
      ExtractAsInt: () => Lt,
      Hermite: () => kt,
      Hermite1stDerivative: () => mt,
      HighestCommonFactor: () => Ct,
      ILog2: () => ft,
      InverseLerp: () => et,
      Lerp: () => Ut,
      LerpAngle: () => Gt,
      MoveTowards: () => Yt,
      MoveTowardsAngle: () => Bt,
      Normalize: () => it,
      NormalizeRadians: () => Ot,
      OutsideRange: () => At,
      PercentToRange: () => Mt,
      PingPong: () => It,
      RandomRange: () => bt,
      RangeToPercent: () => Dt,
      Repeat: () => Kt,
      SmoothStep: () => Qt,
      ToHex: () => rt,
      WithinEpsilon: () => Rt
    })
  },
  41239: (tt, pt, ht) => {
    function Lt(tt, pt) {
      const ht = [];
      for (let Lt = 0; Lt < tt; ++Lt) ht.push(pt());
      return ht
    }

    function Rt(tt, pt) {
      return Lt(tt, pt)
    }
    ht.d(pt, {
      c: () => Lt,
      f: () => Rt,
      g: () => bt
    });
    const At = ["push", "splice", "pop", "shift", "unshift"];

    function bt(tt, pt) {
      const ht = At.map((ht => function(tt, pt, ht) {
        const Lt = tt[pt];
        if ("function" !== typeof Lt) return null;
        const Rt = function() {
          const Lt = tt.length,
            At = Rt.previous.apply(tt, arguments);
          return ht(pt, Lt), At
        };
        return Lt.next = Rt, Rt.previous = Lt, tt[pt] = Rt, () => {
          const ht = Rt.previous;
          if (!ht) return;
          const Lt = Rt.next;
          Lt ? (ht.next = Lt, Lt.previous = ht) : (ht.next = void 0, tt[pt] = ht), Rt.next = void 0, Rt.previous = void 0
        }
      }(tt, ht, pt)));
      return () => {
        for (const tt of ht) tt?.()
      }
    }
  },
  41278: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Rt
    });
    const Lt = {};

    function Rt(tt, pt) {
      Lt[tt] = pt
    }

    function At(tt) {
      return Lt[tt]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);