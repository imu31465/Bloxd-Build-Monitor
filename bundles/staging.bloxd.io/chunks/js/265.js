export const id = 265;
export const ids = [265];
export const modules = {
  38663: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Vt,
      d: () => pt,
      e: () => nt,
      i: () => It
    });
    var dt = bt(38561),
      qt = bt(38553),
      Kt = bt(38584),
      Wt = bt(38591);

    function Dt(tt) {
      return Math.pow(tt, qt.i)
    }

    function Qt(tt) {
      return tt <= .04045 ? .0773993808 * tt : Math.pow(.947867299 * (tt + .055), 2.4)
    }

    function Ct(tt) {
      return Math.pow(tt, qt.e)
    }

    function Jt(tt) {
      return tt <= .0031308 ? 12.92 * tt : 1.055 * Math.pow(tt, .41666) - .055
    }
    class Vt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = tt, this.g = jt, this.b = bt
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
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tt[jt] = this.r, tt[jt + 1] = this.g, tt[jt + 2] = this.b, this
      }
      wC(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Vt.FromArrayToRef(tt, jt, this), this
      }
      toColor4() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new pt(this.r, this.g, this.b, tt)
      }
      RKt() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(tt) {
        return new Vt(this.r * tt.r, this.g * tt.g, this.b * tt.b)
      }
      multiplyToRef(tt, jt) {
        return jt.r = this.r * tt.r, jt.g = this.g * tt.g, jt.b = this.b * tt.b, jt
      }
      multiplyInPlace(tt) {
        return this.r *= tt.r, this.g *= tt.g, this.b *= tt.b, this
      }
      multiplyByFloats(tt, jt, bt) {
        return new Vt(this.r * tt, this.g * jt, this.b * bt)
      }
      divide(tt) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(tt, jt) {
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
      minimizeInPlaceFromFloats(tt, jt, bt) {
        return this.r = Math.min(tt, this.r), this.g = Math.min(jt, this.g), this.b = Math.min(bt, this.b), this
      }
      maximizeInPlaceFromFloats(tt, jt, bt) {
        return this.r = Math.max(tt, this.r), this.g = Math.max(jt, this.g), this.b = Math.max(bt, this.b), this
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
      equalsFloats(tt, jt, bt) {
        return this.Aat(tt, jt, bt)
      }
      Aat(tt, jt, bt) {
        return this.r === tt && this.g === jt && this.b === bt
      }
      equalsWithEpsilon(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qt.b;
        return (0, Kt.WithinEpsilon)(this.r, tt.r, jt) && (0, Kt.WithinEpsilon)(this.g, tt.g, jt) && (0, Kt.WithinEpsilon)(this.b, tt.b, jt)
      }
      kT() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(tt) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(tt) {
        return new Vt(this.r * tt, this.g * tt, this.b * tt)
      }
      scaleInPlace(tt) {
        return this.r *= tt, this.g *= tt, this.b *= tt, this
      }
      scaleToRef(tt, jt) {
        return jt.r = this.r * tt, jt.g = this.g * tt, jt.b = this.b * tt, jt
      }
      scaleAndAddToRef(tt, jt) {
        return jt.r += this.r * tt, jt.g += this.g * tt, jt.b += this.b * tt, jt
      }
      clampToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        return bt.r = (0, Kt.Clamp)(this.r, tt, jt), bt.g = (0, Kt.Clamp)(this.g, tt, jt), bt.b = (0, Kt.Clamp)(this.b, tt, jt), bt
      }
      add(tt) {
        return new Vt(this.r + tt.r, this.g + tt.g, this.b + tt.b)
      }
      addInPlace(tt) {
        return this.r += tt.r, this.g += tt.g, this.b += tt.b, this
      }
      addInPlaceFromFloats(tt, jt, bt) {
        return this.r += tt, this.g += jt, this.b += bt, this
      }
      addToRef(tt, jt) {
        return jt.r = this.r + tt.r, jt.g = this.g + tt.g, jt.b = this.b + tt.b, jt
      }
      subtract(tt) {
        return new Vt(this.r - tt.r, this.g - tt.g, this.b - tt.b)
      }
      subtractToRef(tt, jt) {
        return jt.r = this.r - tt.r, jt.g = this.g - tt.g, jt.b = this.b - tt.b, jt
      }
      GKt(tt) {
        return this.r -= tt.r, this.g -= tt.g, this.b -= tt.b, this
      }
      subtractFromFloats(tt, jt, bt) {
        return new Vt(this.r - tt, this.g - jt, this.b - bt)
      }
      subtractFromFloatsToRef(tt, jt, bt, dt) {
        return dt.r = this.r - tt, dt.g = this.g - jt, dt.b = this.b - bt, dt
      }
      clone() {
        return new Vt(this.r, this.g, this.b)
      }
      Tm(tt) {
        return this.r = tt.r, this.g = tt.g, this.b = tt.b, this
      }
      ljt(tt, jt, bt) {
        return this.r = tt, this.g = jt, this.b = bt, this
      }
      set(tt, jt, bt) {
        return this.ljt(tt, jt, bt)
      }
      Ett(tt) {
        return this.r = this.g = this.b = tt, this
      }
      toHexString() {
        const tt = Math.round(255 * this.r),
          jt = Math.round(255 * this.g),
          bt = Math.round(255 * this.b);
        return "#" + (0, Kt.ToHex)(tt) + (0, Kt.ToHex)(jt) + (0, Kt.ToHex)(bt)
      }
      fromHexString(tt) {
        return "#" !== tt.substring(0, 1) || 7 !== tt.length || (this.r = parseInt(tt.substring(1, 3), 16) / 255, this.g = parseInt(tt.substring(3, 5), 16) / 255, this.b = parseInt(tt.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new Vt)
      }
      toHSVToRef(tt) {
        const jt = this.r,
          bt = this.g,
          dt = this.b,
          qt = Math.max(jt, bt, dt),
          Kt = Math.min(jt, bt, dt);
        let Wt = 0,
          Dt = 0;
        const Qt = qt,
          Ct = qt - Kt;
        return 0 !== qt && (Dt = Ct / qt), qt != Kt && (qt == jt ? (Wt = (bt - dt) / Ct, bt < dt && (Wt += 6)) : qt == bt ? Wt = (dt - jt) / Ct + 2 : qt == dt && (Wt = (jt - bt) / Ct + 4), Wt *= 60), tt.r = Wt, tt.g = Dt, tt.b = Qt, tt
      }
      toLinearSpace() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = new Vt;
        return this.toLinearSpaceToRef(jt, tt), jt
      }
      toLinearSpaceToRef(tt) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (tt.r = Qt(this.r), tt.g = Qt(this.g), tt.b = Qt(this.b)) : (tt.r = Dt(this.r), tt.g = Dt(this.g), tt.b = Dt(this.b)), this
      }
      toGammaSpace() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = new Vt;
        return this.toGammaSpaceToRef(jt, tt), jt
      }
      toGammaSpaceToRef(tt) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (tt.r = Jt(this.r), tt.g = Jt(this.g), tt.b = Jt(this.b)) : (tt.r = Ct(this.r), tt.g = Ct(this.g), tt.b = Ct(this.b)), this
      }
      static HSVtoRGBToRef(tt, jt, bt, dt) {
        const qt = bt * jt,
          Kt = tt / 60,
          Wt = qt * (1 - Math.abs(Kt % 2 - 1));
        let Dt = 0,
          Qt = 0,
          Ct = 0;
        Kt >= 0 && Kt <= 1 ? (Dt = qt, Qt = Wt) : Kt >= 1 && Kt <= 2 ? (Dt = Wt, Qt = qt) : Kt >= 2 && Kt <= 3 ? (Qt = qt, Ct = Wt) : Kt >= 3 && Kt <= 4 ? (Qt = Wt, Ct = qt) : Kt >= 4 && Kt <= 5 ? (Dt = Wt, Ct = qt) : Kt >= 5 && Kt <= 6 && (Dt = qt, Ct = Wt);
        const Jt = bt - qt;
        return dt.r = Dt + Jt, dt.g = Qt + Jt, dt.b = Ct + Jt, dt
      }
      static FromHSV(tt, jt, bt) {
        const dt = new Vt(0, 0, 0);
        return Vt.HSVtoRGBToRef(tt, jt, bt, dt), dt
      }
      static FromHexString(tt) {
        return new Vt(0, 0, 0).fromHexString(tt)
      }
      static FromArray(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Vt(tt[jt], tt[jt + 1], tt[jt + 2])
      }
      static FromArrayToRef(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        bt.r = tt[jt], bt.g = tt[jt + 1], bt.b = tt[jt + 2]
      }
      static FromInts(tt, jt, bt) {
        return new Vt(tt / 255, jt / 255, bt / 255)
      }
      static Lerp(tt, jt, bt) {
        const dt = new Vt(0, 0, 0);
        return Vt.LerpToRef(tt, jt, bt, dt), dt
      }
      static LerpToRef(tt, jt, bt, dt) {
        dt.r = tt.r + (jt.r - tt.r) * bt, dt.g = tt.g + (jt.g - tt.g) * bt, dt.b = tt.b + (jt.b - tt.b) * bt
      }
      static Hermite(tt, jt, bt, dt, qt) {
        const Kt = qt * qt,
          Wt = qt * Kt,
          Dt = 2 * Wt - 3 * Kt + 1,
          Qt = -2 * Wt + 3 * Kt,
          Ct = Wt - 2 * Kt + qt,
          Jt = Wt - Kt,
          pt = tt.r * Dt + bt.r * Qt + jt.r * Ct + dt.r * Jt,
          It = tt.g * Dt + bt.g * Qt + jt.g * Ct + dt.g * Jt,
          Tt = tt.b * Dt + bt.b * Qt + jt.b * Ct + dt.b * Jt;
        return new Vt(pt, It, Tt)
      }
      static Hermite1stDerivative(tt, jt, bt, dt, qt) {
        const Kt = Vt.Black();
        return this.Hermite1stDerivativeToRef(tt, jt, bt, dt, qt, Kt), Kt
      }
      static Hermite1stDerivativeToRef(tt, jt, bt, dt, qt, Kt) {
        const Wt = qt * qt;
        Kt.r = 6 * (Wt - qt) * tt.r + (3 * Wt - 4 * qt + 1) * jt.r + 6 * (-Wt + qt) * bt.r + (3 * Wt - 2 * qt) * dt.r, Kt.g = 6 * (Wt - qt) * tt.g + (3 * Wt - 4 * qt + 1) * jt.g + 6 * (-Wt + qt) * bt.g + (3 * Wt - 2 * qt) * dt.g, Kt.b = 6 * (Wt - qt) * tt.b + (3 * Wt - 4 * qt + 1) * jt.b + 6 * (-Wt + qt) * bt.b + (3 * Wt - 2 * qt) * dt.b
      }
      static Red() {
        return new Vt(1, 0, 0)
      }
      static Green() {
        return new Vt(0, 1, 0)
      }
      static Blue() {
        return new Vt(0, 0, 1)
      }
      static Black() {
        return new Vt(0, 0, 0)
      }
      static get BlackReadOnly() {
        return Vt._BlackReadOnly
      }
      static White() {
        return new Vt(1, 1, 1)
      }
      static Purple() {
        return new Vt(.5, 0, .5)
      }
      static Magenta() {
        return new Vt(1, 0, 1)
      }
      static Yellow() {
        return new Vt(1, 1, 0)
      }
      static Gray() {
        return new Vt(.5, .5, .5)
      }
      static Teal() {
        return new Vt(0, 1, 1)
      }
      static Random() {
        return new Vt(Math.random(), Math.random(), Math.random())
      }
    }
    Vt._V8PerformanceHack = new Vt(.5, .5, .5), Vt._BlackReadOnly = Vt.Black();
    class pt {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = tt, this.g = jt, this.b = bt, this.a = dt
      }
      RKt() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return tt[jt] = this.r, tt[jt + 1] = this.g, tt[jt + 2] = this.b, tt[jt + 3] = this.a, this
      }
      wC(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = tt[jt], this.g = tt[jt + 1], this.b = tt[jt + 2], this.a = tt[jt + 3], this
      }
      equals(tt) {
        return tt && this.r === tt.r && this.g === tt.g && this.b === tt.b && this.a === tt.a
      }
      add(tt) {
        return new pt(this.r + tt.r, this.g + tt.g, this.b + tt.b, this.a + tt.a)
      }
      addToRef(tt, jt) {
        return jt.r = this.r + tt.r, jt.g = this.g + tt.g, jt.b = this.b + tt.b, jt.a = this.a + tt.a, jt
      }
      addInPlace(tt) {
        return this.r += tt.r, this.g += tt.g, this.b += tt.b, this.a += tt.a, this
      }
      addInPlaceFromFloats(tt, jt, bt, dt) {
        return this.r += tt, this.g += jt, this.b += bt, this.a += dt, this
      }
      subtract(tt) {
        return new pt(this.r - tt.r, this.g - tt.g, this.b - tt.b, this.a - tt.a)
      }
      subtractToRef(tt, jt) {
        return jt.r = this.r - tt.r, jt.g = this.g - tt.g, jt.b = this.b - tt.b, jt.a = this.a - tt.a, jt
      }
      GKt(tt) {
        return this.r -= tt.r, this.g -= tt.g, this.b -= tt.b, this.a -= tt.a, this
      }
      subtractFromFloats(tt, jt, bt, dt) {
        return new pt(this.r - tt, this.g - jt, this.b - bt, this.a - dt)
      }
      subtractFromFloatsToRef(tt, jt, bt, dt, qt) {
        return qt.r = this.r - tt, qt.g = this.g - jt, qt.b = this.b - bt, qt.a = this.a - dt, qt
      }
      scale(tt) {
        return new pt(this.r * tt, this.g * tt, this.b * tt, this.a * tt)
      }
      scaleInPlace(tt) {
        return this.r *= tt, this.g *= tt, this.b *= tt, this.a *= tt, this
      }
      scaleToRef(tt, jt) {
        return jt.r = this.r * tt, jt.g = this.g * tt, jt.b = this.b * tt, jt.a = this.a * tt, jt
      }
      scaleAndAddToRef(tt, jt) {
        return jt.r += this.r * tt, jt.g += this.g * tt, jt.b += this.b * tt, jt.a += this.a * tt, jt
      }
      clampToRef() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        return bt.r = (0, Kt.Clamp)(this.r, tt, jt), bt.g = (0, Kt.Clamp)(this.g, tt, jt), bt.b = (0, Kt.Clamp)(this.b, tt, jt), bt.a = (0, Kt.Clamp)(this.a, tt, jt), bt
      }
      multiply(tt) {
        return new pt(this.r * tt.r, this.g * tt.g, this.b * tt.b, this.a * tt.a)
      }
      multiplyToRef(tt, jt) {
        return jt.r = this.r * tt.r, jt.g = this.g * tt.g, jt.b = this.b * tt.b, jt.a = this.a * tt.a, jt
      }
      multiplyInPlace(tt) {
        return this.r *= tt.r, this.g *= tt.g, this.b *= tt.b, this.a *= tt.a, this
      }
      multiplyByFloats(tt, jt, bt, dt) {
        return new pt(this.r * tt, this.g * jt, this.b * bt, this.a * dt)
      }
      divide(tt) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(tt, jt) {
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
      minimizeInPlaceFromFloats(tt, jt, bt, dt) {
        return this.r = Math.min(tt, this.r), this.g = Math.min(jt, this.g), this.b = Math.min(bt, this.b), this.a = Math.min(dt, this.a), this
      }
      maximizeInPlaceFromFloats(tt, jt, bt, dt) {
        return this.r = Math.max(tt, this.r), this.g = Math.max(jt, this.g), this.b = Math.max(bt, this.b), this.a = Math.max(dt, this.a), this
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
      kT() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(tt) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qt.b;
        return (0, Kt.WithinEpsilon)(this.r, tt.r, jt) && (0, Kt.WithinEpsilon)(this.g, tt.g, jt) && (0, Kt.WithinEpsilon)(this.b, tt.b, jt) && (0, Kt.WithinEpsilon)(this.a, tt.a, jt)
      }
      Aat(tt, jt, bt, dt) {
        return this.r === tt && this.g === jt && this.b === bt && this.a === dt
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
        return (new pt).Tm(this)
      }
      Tm(tt) {
        return this.r = tt.r, this.g = tt.g, this.b = tt.b, this.a = tt.a, this
      }
      ljt(tt, jt, bt, dt) {
        return this.r = tt, this.g = jt, this.b = bt, this.a = dt, this
      }
      set(tt, jt, bt, dt) {
        return this.ljt(tt, jt, bt, dt)
      }
      Ett(tt) {
        return this.r = this.g = this.b = this.a = tt, this
      }
      toHexString() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = Math.round(255 * this.r),
          bt = Math.round(255 * this.g),
          dt = Math.round(255 * this.b);
        if (tt) return "#" + (0, Kt.ToHex)(jt) + (0, Kt.ToHex)(bt) + (0, Kt.ToHex)(dt);
        const qt = Math.round(255 * this.a);
        return "#" + (0, Kt.ToHex)(jt) + (0, Kt.ToHex)(bt) + (0, Kt.ToHex)(dt) + (0, Kt.ToHex)(qt)
      }
      fromHexString(tt) {
        return "#" !== tt.substring(0, 1) || 9 !== tt.length && 7 !== tt.length || (this.r = parseInt(tt.substring(1, 3), 16) / 255, this.g = parseInt(tt.substring(3, 5), 16) / 255, this.b = parseInt(tt.substring(5, 7), 16) / 255, 9 === tt.length && (this.a = parseInt(tt.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = new pt;
        return this.toLinearSpaceToRef(jt, tt), jt
      }
      toLinearSpaceToRef(tt) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (tt.r = Qt(this.r), tt.g = Qt(this.g), tt.b = Qt(this.b)) : (tt.r = Dt(this.r), tt.g = Dt(this.g), tt.b = Dt(this.b)), tt.a = this.a, this
      }
      toGammaSpace() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jt = new pt;
        return this.toGammaSpaceToRef(jt, tt), jt
      }
      toGammaSpaceToRef(tt) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (tt.r = Jt(this.r), tt.g = Jt(this.g), tt.b = Jt(this.b)) : (tt.r = Ct(this.r), tt.g = Ct(this.g), tt.b = Ct(this.b)), tt.a = this.a, this
      }
      static FromHexString(tt) {
        return "#" !== tt.substring(0, 1) || 9 !== tt.length && 7 !== tt.length ? new pt(0, 0, 0, 0) : new pt(0, 0, 0, 1).fromHexString(tt)
      }
      static Lerp(tt, jt, bt) {
        return pt.LerpToRef(tt, jt, bt, new pt)
      }
      static LerpToRef(tt, jt, bt, dt) {
        return dt.r = tt.r + (jt.r - tt.r) * bt, dt.g = tt.g + (jt.g - tt.g) * bt, dt.b = tt.b + (jt.b - tt.b) * bt, dt.a = tt.a + (jt.a - tt.a) * bt, dt
      }
      static Hermite(tt, jt, bt, dt, qt) {
        const Kt = qt * qt,
          Wt = qt * Kt,
          Dt = 2 * Wt - 3 * Kt + 1,
          Qt = -2 * Wt + 3 * Kt,
          Ct = Wt - 2 * Kt + qt,
          Jt = Wt - Kt,
          Vt = tt.r * Dt + bt.r * Qt + jt.r * Ct + dt.r * Jt,
          It = tt.g * Dt + bt.g * Qt + jt.g * Ct + dt.g * Jt,
          Tt = tt.b * Dt + bt.b * Qt + jt.b * Ct + dt.b * Jt,
          nt = tt.a * Dt + bt.a * Qt + jt.a * Ct + dt.a * Jt;
        return new pt(Vt, It, Tt, nt)
      }
      static Hermite1stDerivative(tt, jt, bt, dt, qt) {
        const Kt = new pt;
        return this.Hermite1stDerivativeToRef(tt, jt, bt, dt, qt, Kt), Kt
      }
      static Hermite1stDerivativeToRef(tt, jt, bt, dt, qt, Kt) {
        const Wt = qt * qt;
        Kt.r = 6 * (Wt - qt) * tt.r + (3 * Wt - 4 * qt + 1) * jt.r + 6 * (-Wt + qt) * bt.r + (3 * Wt - 2 * qt) * dt.r, Kt.g = 6 * (Wt - qt) * tt.g + (3 * Wt - 4 * qt + 1) * jt.g + 6 * (-Wt + qt) * bt.g + (3 * Wt - 2 * qt) * dt.g, Kt.b = 6 * (Wt - qt) * tt.b + (3 * Wt - 4 * qt + 1) * jt.b + 6 * (-Wt + qt) * bt.b + (3 * Wt - 2 * qt) * dt.b, Kt.a = 6 * (Wt - qt) * tt.a + (3 * Wt - 4 * qt + 1) * jt.a + 6 * (-Wt + qt) * bt.a + (3 * Wt - 2 * qt) * dt.a
      }
      static FromColor3(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new pt(tt.r, tt.g, tt.b, jt)
      }
      static FromArray(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new pt(tt[jt], tt[jt + 1], tt[jt + 2], tt[jt + 3])
      }
      static FromArrayToRef(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          bt = arguments.length > 2 ? arguments[2] : void 0;
        bt.r = tt[jt], bt.g = tt[jt + 1], bt.b = tt[jt + 2], bt.a = tt[jt + 3]
      }
      static FromInts(tt, jt, bt, dt) {
        return new pt(tt / 255, jt / 255, bt / 255, dt / 255)
      }
      static CheckColors4(tt, jt) {
        if (tt.length === 3 * jt) {
          const jt = [];
          for (let bt = 0; bt < tt.length; bt += 3) {
            const dt = bt / 3 * 4;
            jt[dt] = tt[bt], jt[dt + 1] = tt[bt + 1], jt[dt + 2] = tt[bt + 2], jt[dt + 3] = 1
          }
          return jt
        }
        return tt
      }
    }
    pt._V8PerformanceHack = new pt(.5, .5, .5, .5);
    class It {}
    It.Color3 = (0, dt.e)(3, Vt.Black), It.Color4 = (0, dt.e)(3, (() => new pt(0, 0, 0, 0)));
    let Tt = !1;

    function nt() {
      Tt || (Tt = !0, Object.defineProperties(Vt.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(pt.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, Wt.g)("BABYLON.Color3", Vt), (0, Wt.g)("BABYLON.Color4", pt))
    }
  },
  38553: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Kt,
      e: () => dt,
      i: () => qt
    });
    const dt = 1 / 2.2,
      qt = 2.2;
    Math.sqrt(5);
    let Kt = .001
  },
  38584: (tt, jt, bt) => {
    function dt(tt) {
      return parseInt(tt.toString().replace(/\W/g, ""))
    }

    function qt(tt, jt) {
      let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(tt - jt) <= bt
    }

    function Kt(tt, jt, bt) {
      let dt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return tt < jt - dt || tt > bt + dt
    }

    function Wt(tt, jt) {
      return tt === jt ? tt : Math.random() * (jt - tt) + tt
    }

    function Dt(tt, jt, bt) {
      return tt + (jt - tt) * bt
    }

    function Qt(tt, jt, bt) {
      let dt = ot(jt - tt, 360);
      return dt > 180 && (dt -= 360), tt + dt * pt(bt)
    }

    function Ct(tt, jt, bt) {
      let dt;
      return dt = tt != jt ? pt((bt - tt) / (jt - tt)) : 0, dt
    }

    function Jt(tt, jt, bt, dt, qt) {
      const Kt = qt * qt,
        Wt = qt * Kt;
      return tt * (2 * Wt - 3 * Kt + 1) + bt * (-2 * Wt + 3 * Kt) + jt * (Wt - 2 * Kt + qt) + dt * (Wt - Kt)
    }

    function Vt(tt, jt, bt, dt, qt) {
      const Kt = qt * qt;
      return 6 * (Kt - qt) * tt + (3 * Kt - 4 * qt + 1) * jt + 6 * (-Kt + qt) * bt + (3 * Kt - 2 * qt) * dt
    }

    function pt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(bt, Math.max(jt, tt))
    }

    function It(tt) {
      return tt -= 2 * Math.PI * Math.floor((tt + Math.PI) / (2 * Math.PI))
    }

    function Tt(tt) {
      const jt = tt.toString(16);
      return tt <= 15 ? ("0" + jt).toUpperCase() : jt.toUpperCase()
    }

    function nt(tt) {
      if (Math.log2) return Math.floor(Math.log2(tt));
      if (tt < 0) return NaN;
      if (0 === tt) return -1 / 0;
      let jt = 0;
      if (tt < 1) {
        for (; tt < 1;) jt++, tt *= 2;
        jt = -jt
      } else if (tt > 1)
        for (; tt > 1;) jt++, tt = Math.floor(tt / 2);
      return jt
    }

    function ot(tt, jt) {
      return tt - Math.floor(tt / jt) * jt
    }

    function rt(tt, jt, bt) {
      return (tt - jt) / (bt - jt)
    }

    function it(tt, jt, bt) {
      return tt * (bt - jt) + jt
    }

    function Rt(tt, jt) {
      let bt = ot(jt - tt, 360);
      return bt > 180 && (bt -= 360), bt
    }

    function zt(tt, jt) {
      const bt = ot(tt, 2 * jt);
      return jt - Math.abs(bt - jt)
    }

    function lt(tt, jt, bt) {
      let dt = pt(bt);
      return dt = -2 * dt * dt * dt + 3 * dt * dt, jt * dt + tt * (1 - dt)
    }

    function Bt(tt, jt, bt) {
      let dt;
      return dt = Math.abs(jt - tt) <= bt ? jt : tt + Math.sign(jt - tt) * bt, dt
    }

    function Yt(tt, jt, bt) {
      const dt = Rt(tt, jt);
      let qt;
      return qt = -bt < dt && dt < bt ? jt : Bt(tt, jt = tt + dt, bt), qt
    }

    function Nt(tt, jt, bt) {
      return (tt - jt) / (bt - jt)
    }

    function vt(tt, jt, bt) {
      return (bt - jt) * tt + jt
    }

    function Ot(tt, jt) {
      const bt = tt % jt;
      return 0 === bt ? jt : Ot(jt, bt)
    }
    bt.r(jt), bt.d(jt, {
      Clamp: () => pt,
      DeltaAngle: () => Rt,
      Denormalize: () => it,
      ExtractAsInt: () => dt,
      Hermite: () => Jt,
      Hermite1stDerivative: () => Vt,
      HighestCommonFactor: () => Ot,
      ILog2: () => nt,
      InverseLerp: () => Ct,
      Lerp: () => Dt,
      LerpAngle: () => Qt,
      MoveTowards: () => Bt,
      MoveTowardsAngle: () => Yt,
      Normalize: () => rt,
      NormalizeRadians: () => It,
      OutsideRange: () => Kt,
      PercentToRange: () => vt,
      PingPong: () => zt,
      RandomRange: () => Wt,
      RangeToPercent: () => Nt,
      Repeat: () => ot,
      SmoothStep: () => lt,
      ToHex: () => Tt,
      WithinEpsilon: () => qt
    })
  },
  38561: (tt, jt, bt) => {
    function dt(tt, jt) {
      const bt = [];
      for (let dt = 0; dt < tt; ++dt) bt.push(jt());
      return bt
    }

    function qt(tt, jt) {
      return dt(tt, jt)
    }
    bt.d(jt, {
      e: () => dt,
      g: () => qt,
      k: () => Wt
    });
    const Kt = ["push", "splice", "pop", "shift", "unshift"];

    function Wt(tt, jt) {
      const bt = Kt.map((bt => function(tt, jt, bt) {
        const dt = tt[jt];
        if ("function" !== typeof dt) return null;
        const qt = function() {
          const dt = tt.length,
            Kt = qt.previous.apply(tt, arguments);
          return bt(jt, dt), Kt
        };
        return dt.next = qt, qt.previous = dt, tt[jt] = qt, () => {
          const bt = qt.previous;
          if (!bt) return;
          const dt = qt.next;
          dt ? (bt.next = dt, dt.previous = bt) : (bt.next = void 0, tt[jt] = bt), qt.next = void 0, qt.previous = void 0
        }
      }(tt, bt, jt)));
      return () => {
        for (const tt of bt) tt?.()
      }
    }
  },
  38591: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      g: () => qt
    });
    const dt = {};

    function qt(tt, jt) {
      dt[tt] = jt
    }

    function Kt(tt) {
      return dt[tt]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);