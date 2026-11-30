export const id = 272;
export const ids = [272];
export const modules = {
  39168: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Hs,
      e: () => as,
      h: () => As,
      l: () => Bs
    });
    var Ts = fs(39060),
      ws = fs(39054),
      Ds = fs(39085),
      Ks = fs(39095);

    function ls(ss) {
      return Math.pow(ss, ws.h)
    }

    function Fs(ss) {
      return ss <= .04045 ? .0773993808 * ss : Math.pow(.947867299 * (ss + .055), 2.4)
    }

    function vs(ss) {
      return Math.pow(ss, ws.g)
    }

    function Us(ss) {
      return ss <= .0031308 ? 12.92 * ss : 1.055 * Math.pow(ss, .41666) - .055
    }
    class Hs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = ss, this.g = Qs, this.b = fs
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
      }
      getClassName() {
        return "Color3"
      }
      getHashCode() {
        let ss = 255 * this.r | 0;
        return ss = 397 * ss ^ 255 * this.g, ss = 397 * ss ^ 255 * this.b, ss
      }
      toArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Qs] = this.r, ss[Qs + 1] = this.g, ss[Qs + 2] = this.b, this
      }
      sH(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Hs.FromArrayToRef(ss, Qs, this), this
      }
      toColor4() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new as(this.r, this.g, this.b, ss)
      }
      aDs() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(ss) {
        return new Hs(this.r * ss.r, this.g * ss.g, this.b * ss.b)
      }
      multiplyToRef(ss, Qs) {
        return Qs.r = this.r * ss.r, Qs.g = this.g * ss.g, Qs.b = this.b * ss.b, Qs
      }
      multiplyInPlace(ss) {
        return this.r *= ss.r, this.g *= ss.g, this.b *= ss.b, this
      }
      multiplyByFloats(ss, Qs, fs) {
        return new Hs(this.r * ss, this.g * Qs, this.b * fs)
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ss, Qs) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(ss) {
        return this.minimizeInPlaceFromFloats(ss.r, ss.g, ss.b)
      }
      maximizeInPlace(ss) {
        return this.maximizeInPlaceFromFloats(ss.r, ss.g, ss.b)
      }
      minimizeInPlaceFromFloats(ss, Qs, fs) {
        return this.r = Math.min(ss, this.r), this.g = Math.min(Qs, this.g), this.b = Math.min(fs, this.b), this
      }
      maximizeInPlaceFromFloats(ss, Qs, fs) {
        return this.r = Math.max(ss, this.r), this.g = Math.max(Qs, this.g), this.b = Math.max(fs, this.b), this
      }
      floorToRef(ss) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(ss) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      equals(ss) {
        return ss && this.r === ss.r && this.g === ss.g && this.b === ss.b
      }
      equalsFloats(ss, Qs, fs) {
        return this.Dvs(ss, Qs, fs)
      }
      Dvs(ss, Qs, fs) {
        return this.r === ss && this.g === Qs && this.b === fs
      }
      equalsWithEpsilon(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws.e;
        return (0, Ds.WithinEpsilon)(this.r, ss.r, Qs) && (0, Ds.WithinEpsilon)(this.g, ss.g, Qs) && (0, Ds.WithinEpsilon)(this.b, ss.b, Qs)
      }
      GA() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ss) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(ss) {
        return new Hs(this.r * ss, this.g * ss, this.b * ss)
      }
      scaleInPlace(ss) {
        return this.r *= ss, this.g *= ss, this.b *= ss, this
      }
      scaleToRef(ss, Qs) {
        return Qs.r = this.r * ss, Qs.g = this.g * ss, Qs.b = this.b * ss, Qs
      }
      scaleAndAddToRef(ss, Qs) {
        return Qs.r += this.r * ss, Qs.g += this.g * ss, Qs.b += this.b * ss, Qs
      }
      clampToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        return fs.r = (0, Ds.Clamp)(this.r, ss, Qs), fs.g = (0, Ds.Clamp)(this.g, ss, Qs), fs.b = (0, Ds.Clamp)(this.b, ss, Qs), fs
      }
      add(ss) {
        return new Hs(this.r + ss.r, this.g + ss.g, this.b + ss.b)
      }
      addInPlace(ss) {
        return this.r += ss.r, this.g += ss.g, this.b += ss.b, this
      }
      addInPlaceFromFloats(ss, Qs, fs) {
        return this.r += ss, this.g += Qs, this.b += fs, this
      }
      addToRef(ss, Qs) {
        return Qs.r = this.r + ss.r, Qs.g = this.g + ss.g, Qs.b = this.b + ss.b, Qs
      }
      subtract(ss) {
        return new Hs(this.r - ss.r, this.g - ss.g, this.b - ss.b)
      }
      subtractToRef(ss, Qs) {
        return Qs.r = this.r - ss.r, Qs.g = this.g - ss.g, Qs.b = this.b - ss.b, Qs
      }
      MFs(ss) {
        return this.r -= ss.r, this.g -= ss.g, this.b -= ss.b, this
      }
      subtractFromFloats(ss, Qs, fs) {
        return new Hs(this.r - ss, this.g - Qs, this.b - fs)
      }
      subtractFromFloatsToRef(ss, Qs, fs, Ts) {
        return Ts.r = this.r - ss, Ts.g = this.g - Qs, Ts.b = this.b - fs, Ts
      }
      clone() {
        return new Hs(this.r, this.g, this.b)
      }
      RJ(ss) {
        return this.r = ss.r, this.g = ss.g, this.b = ss.b, this
      }
      WQs(ss, Qs, fs) {
        return this.r = ss, this.g = Qs, this.b = fs, this
      }
      set(ss, Qs, fs) {
        return this.WQs(ss, Qs, fs)
      }
      yQs(ss) {
        return this.r = this.g = this.b = ss, this
      }
      toHexString() {
        const ss = Math.round(255 * this.r),
          Qs = Math.round(255 * this.g),
          fs = Math.round(255 * this.b);
        return "#" + (0, Ds.ToHex)(ss) + (0, Ds.ToHex)(Qs) + (0, Ds.ToHex)(fs)
      }
      fromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new Hs)
      }
      toHSVToRef(ss) {
        const Qs = this.r,
          fs = this.g,
          Ts = this.b,
          ws = Math.max(Qs, fs, Ts),
          Ds = Math.min(Qs, fs, Ts);
        let Ks = 0,
          ls = 0;
        const Fs = ws,
          vs = ws - Ds;
        return 0 !== ws && (ls = vs / ws), ws != Ds && (ws == Qs ? (Ks = (fs - Ts) / vs, fs < Ts && (Ks += 6)) : ws == fs ? Ks = (Ts - Qs) / vs + 2 : ws == Ts && (Ks = (Qs - fs) / vs + 4), Ks *= 60), ss.r = Ks, ss.g = ls, ss.b = Fs, ss
      }
      toLinearSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = new Hs;
        return this.toLinearSpaceToRef(Qs, ss), Qs
      }
      toLinearSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = Fs(this.r), ss.g = Fs(this.g), ss.b = Fs(this.b)) : (ss.r = ls(this.r), ss.g = ls(this.g), ss.b = ls(this.b)), this
      }
      toGammaSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = new Hs;
        return this.toGammaSpaceToRef(Qs, ss), Qs
      }
      toGammaSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = Us(this.r), ss.g = Us(this.g), ss.b = Us(this.b)) : (ss.r = vs(this.r), ss.g = vs(this.g), ss.b = vs(this.b)), this
      }
      static HSVtoRGBToRef(ss, Qs, fs, Ts) {
        const ws = fs * Qs,
          Ds = ss / 60,
          Ks = ws * (1 - Math.abs(Ds % 2 - 1));
        let ls = 0,
          Fs = 0,
          vs = 0;
        Ds >= 0 && Ds <= 1 ? (ls = ws, Fs = Ks) : Ds >= 1 && Ds <= 2 ? (ls = Ks, Fs = ws) : Ds >= 2 && Ds <= 3 ? (Fs = ws, vs = Ks) : Ds >= 3 && Ds <= 4 ? (Fs = Ks, vs = ws) : Ds >= 4 && Ds <= 5 ? (ls = Ks, vs = ws) : Ds >= 5 && Ds <= 6 && (ls = ws, vs = Ks);
        const Us = fs - ws;
        return Ts.r = ls + Us, Ts.g = Fs + Us, Ts.b = vs + Us, Ts
      }
      static FromHSV(ss, Qs, fs) {
        const Ts = new Hs(0, 0, 0);
        return Hs.HSVtoRGBToRef(ss, Qs, fs, Ts), Ts
      }
      static FromHexString(ss) {
        return new Hs(0, 0, 0).fromHexString(ss)
      }
      static FromArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Hs(ss[Qs], ss[Qs + 1], ss[Qs + 2])
      }
      static FromArrayToRef(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        fs.r = ss[Qs], fs.g = ss[Qs + 1], fs.b = ss[Qs + 2]
      }
      static FromInts(ss, Qs, fs) {
        return new Hs(ss / 255, Qs / 255, fs / 255)
      }
      static Lerp(ss, Qs, fs) {
        const Ts = new Hs(0, 0, 0);
        return Hs.LerpToRef(ss, Qs, fs, Ts), Ts
      }
      static LerpToRef(ss, Qs, fs, Ts) {
        Ts.r = ss.r + (Qs.r - ss.r) * fs, Ts.g = ss.g + (Qs.g - ss.g) * fs, Ts.b = ss.b + (Qs.b - ss.b) * fs
      }
      static Hermite(ss, Qs, fs, Ts, ws) {
        const Ds = ws * ws,
          Ks = ws * Ds,
          ls = 2 * Ks - 3 * Ds + 1,
          Fs = -2 * Ks + 3 * Ds,
          vs = Ks - 2 * Ds + ws,
          Us = Ks - Ds,
          as = ss.r * ls + fs.r * Fs + Qs.r * vs + Ts.r * Us,
          Bs = ss.g * ls + fs.g * Fs + Qs.g * vs + Ts.g * Us,
          Os = ss.b * ls + fs.b * Fs + Qs.b * vs + Ts.b * Us;
        return new Hs(as, Bs, Os)
      }
      static Hermite1stDerivative(ss, Qs, fs, Ts, ws) {
        const Ds = Hs.Black();
        return this.Hermite1stDerivativeToRef(ss, Qs, fs, Ts, ws, Ds), Ds
      }
      static Hermite1stDerivativeToRef(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = ws * ws;
        Ds.r = 6 * (Ks - ws) * ss.r + (3 * Ks - 4 * ws + 1) * Qs.r + 6 * (-Ks + ws) * fs.r + (3 * Ks - 2 * ws) * Ts.r, Ds.g = 6 * (Ks - ws) * ss.g + (3 * Ks - 4 * ws + 1) * Qs.g + 6 * (-Ks + ws) * fs.g + (3 * Ks - 2 * ws) * Ts.g, Ds.b = 6 * (Ks - ws) * ss.b + (3 * Ks - 4 * ws + 1) * Qs.b + 6 * (-Ks + ws) * fs.b + (3 * Ks - 2 * ws) * Ts.b
      }
      static Red() {
        return new Hs(1, 0, 0)
      }
      static Green() {
        return new Hs(0, 1, 0)
      }
      static Blue() {
        return new Hs(0, 0, 1)
      }
      static Black() {
        return new Hs(0, 0, 0)
      }
      static get BlackReadOnly() {
        return Hs._BlackReadOnly
      }
      static White() {
        return new Hs(1, 1, 1)
      }
      static Purple() {
        return new Hs(.5, 0, .5)
      }
      static Magenta() {
        return new Hs(1, 0, 1)
      }
      static Yellow() {
        return new Hs(1, 1, 0)
      }
      static Gray() {
        return new Hs(.5, .5, .5)
      }
      static Teal() {
        return new Hs(0, 1, 1)
      }
      static Random() {
        return new Hs(Math.random(), Math.random(), Math.random())
      }
    }
    Hs._V8PerformanceHack = new Hs(.5, .5, .5), Hs._BlackReadOnly = Hs.Black();
    class as {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = ss, this.g = Qs, this.b = fs, this.a = Ts
      }
      aDs() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Qs] = this.r, ss[Qs + 1] = this.g, ss[Qs + 2] = this.b, ss[Qs + 3] = this.a, this
      }
      sH(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = ss[Qs], this.g = ss[Qs + 1], this.b = ss[Qs + 2], this.a = ss[Qs + 3], this
      }
      equals(ss) {
        return ss && this.r === ss.r && this.g === ss.g && this.b === ss.b && this.a === ss.a
      }
      add(ss) {
        return new as(this.r + ss.r, this.g + ss.g, this.b + ss.b, this.a + ss.a)
      }
      addToRef(ss, Qs) {
        return Qs.r = this.r + ss.r, Qs.g = this.g + ss.g, Qs.b = this.b + ss.b, Qs.a = this.a + ss.a, Qs
      }
      addInPlace(ss) {
        return this.r += ss.r, this.g += ss.g, this.b += ss.b, this.a += ss.a, this
      }
      addInPlaceFromFloats(ss, Qs, fs, Ts) {
        return this.r += ss, this.g += Qs, this.b += fs, this.a += Ts, this
      }
      subtract(ss) {
        return new as(this.r - ss.r, this.g - ss.g, this.b - ss.b, this.a - ss.a)
      }
      subtractToRef(ss, Qs) {
        return Qs.r = this.r - ss.r, Qs.g = this.g - ss.g, Qs.b = this.b - ss.b, Qs.a = this.a - ss.a, Qs
      }
      MFs(ss) {
        return this.r -= ss.r, this.g -= ss.g, this.b -= ss.b, this.a -= ss.a, this
      }
      subtractFromFloats(ss, Qs, fs, Ts) {
        return new as(this.r - ss, this.g - Qs, this.b - fs, this.a - Ts)
      }
      subtractFromFloatsToRef(ss, Qs, fs, Ts, ws) {
        return ws.r = this.r - ss, ws.g = this.g - Qs, ws.b = this.b - fs, ws.a = this.a - Ts, ws
      }
      scale(ss) {
        return new as(this.r * ss, this.g * ss, this.b * ss, this.a * ss)
      }
      scaleInPlace(ss) {
        return this.r *= ss, this.g *= ss, this.b *= ss, this.a *= ss, this
      }
      scaleToRef(ss, Qs) {
        return Qs.r = this.r * ss, Qs.g = this.g * ss, Qs.b = this.b * ss, Qs.a = this.a * ss, Qs
      }
      scaleAndAddToRef(ss, Qs) {
        return Qs.r += this.r * ss, Qs.g += this.g * ss, Qs.b += this.b * ss, Qs.a += this.a * ss, Qs
      }
      clampToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        return fs.r = (0, Ds.Clamp)(this.r, ss, Qs), fs.g = (0, Ds.Clamp)(this.g, ss, Qs), fs.b = (0, Ds.Clamp)(this.b, ss, Qs), fs.a = (0, Ds.Clamp)(this.a, ss, Qs), fs
      }
      multiply(ss) {
        return new as(this.r * ss.r, this.g * ss.g, this.b * ss.b, this.a * ss.a)
      }
      multiplyToRef(ss, Qs) {
        return Qs.r = this.r * ss.r, Qs.g = this.g * ss.g, Qs.b = this.b * ss.b, Qs.a = this.a * ss.a, Qs
      }
      multiplyInPlace(ss) {
        return this.r *= ss.r, this.g *= ss.g, this.b *= ss.b, this.a *= ss.a, this
      }
      multiplyByFloats(ss, Qs, fs, Ts) {
        return new as(this.r * ss, this.g * Qs, this.b * fs, this.a * Ts)
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ss, Qs) {
        throw new ReferenceError("Can not divide a color")
      }
      divideInPlace(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      minimizeInPlace(ss) {
        return this.r = Math.min(this.r, ss.r), this.g = Math.min(this.g, ss.g), this.b = Math.min(this.b, ss.b), this.a = Math.min(this.a, ss.a), this
      }
      maximizeInPlace(ss) {
        return this.r = Math.max(this.r, ss.r), this.g = Math.max(this.g, ss.g), this.b = Math.max(this.b, ss.b), this.a = Math.max(this.a, ss.a), this
      }
      minimizeInPlaceFromFloats(ss, Qs, fs, Ts) {
        return this.r = Math.min(ss, this.r), this.g = Math.min(Qs, this.g), this.b = Math.min(fs, this.b), this.a = Math.min(Ts, this.a), this
      }
      maximizeInPlaceFromFloats(ss, Qs, fs, Ts) {
        return this.r = Math.max(ss, this.r), this.g = Math.max(Qs, this.g), this.b = Math.max(fs, this.b), this.a = Math.max(Ts, this.a), this
      }
      floorToRef(ss) {
        throw new ReferenceError("Can not floor a color")
      }
      floor() {
        throw new ReferenceError("Can not floor a color")
      }
      fractToRef(ss) {
        throw new ReferenceError("Can not fract a color")
      }
      fract() {
        throw new ReferenceError("Can not fract a color")
      }
      GA() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ss) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws.e;
        return (0, Ds.WithinEpsilon)(this.r, ss.r, Qs) && (0, Ds.WithinEpsilon)(this.g, ss.g, Qs) && (0, Ds.WithinEpsilon)(this.b, ss.b, Qs) && (0, Ds.WithinEpsilon)(this.a, ss.a, Qs)
      }
      Dvs(ss, Qs, fs, Ts) {
        return this.r === ss && this.g === Qs && this.b === fs && this.a === Ts
      }
      toString() {
        return "{R: " + this.r + " G:" + this.g + " B:" + this.b + " A:" + this.a + "}"
      }
      getClassName() {
        return "Color4"
      }
      getHashCode() {
        let ss = 255 * this.r | 0;
        return ss = 397 * ss ^ 255 * this.g, ss = 397 * ss ^ 255 * this.b, ss = 397 * ss ^ 255 * this.a, ss
      }
      clone() {
        return (new as).RJ(this)
      }
      RJ(ss) {
        return this.r = ss.r, this.g = ss.g, this.b = ss.b, this.a = ss.a, this
      }
      WQs(ss, Qs, fs, Ts) {
        return this.r = ss, this.g = Qs, this.b = fs, this.a = Ts, this
      }
      set(ss, Qs, fs, Ts) {
        return this.WQs(ss, Qs, fs, Ts)
      }
      yQs(ss) {
        return this.r = this.g = this.b = this.a = ss, this
      }
      toHexString() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = Math.round(255 * this.r),
          fs = Math.round(255 * this.g),
          Ts = Math.round(255 * this.b);
        if (ss) return "#" + (0, Ds.ToHex)(Qs) + (0, Ds.ToHex)(fs) + (0, Ds.ToHex)(Ts);
        const ws = Math.round(255 * this.a);
        return "#" + (0, Ds.ToHex)(Qs) + (0, Ds.ToHex)(fs) + (0, Ds.ToHex)(Ts) + (0, Ds.ToHex)(ws)
      }
      fromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 9 !== ss.length && 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255, 9 === ss.length && (this.a = parseInt(ss.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = new as;
        return this.toLinearSpaceToRef(Qs, ss), Qs
      }
      toLinearSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = Fs(this.r), ss.g = Fs(this.g), ss.b = Fs(this.b)) : (ss.r = ls(this.r), ss.g = ls(this.g), ss.b = ls(this.b)), ss.a = this.a, this
      }
      toGammaSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Qs = new as;
        return this.toGammaSpaceToRef(Qs, ss), Qs
      }
      toGammaSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = Us(this.r), ss.g = Us(this.g), ss.b = Us(this.b)) : (ss.r = vs(this.r), ss.g = vs(this.g), ss.b = vs(this.b)), ss.a = this.a, this
      }
      static FromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 9 !== ss.length && 7 !== ss.length ? new as(0, 0, 0, 0) : new as(0, 0, 0, 1).fromHexString(ss)
      }
      static Lerp(ss, Qs, fs) {
        return as.LerpToRef(ss, Qs, fs, new as)
      }
      static LerpToRef(ss, Qs, fs, Ts) {
        return Ts.r = ss.r + (Qs.r - ss.r) * fs, Ts.g = ss.g + (Qs.g - ss.g) * fs, Ts.b = ss.b + (Qs.b - ss.b) * fs, Ts.a = ss.a + (Qs.a - ss.a) * fs, Ts
      }
      static Hermite(ss, Qs, fs, Ts, ws) {
        const Ds = ws * ws,
          Ks = ws * Ds,
          ls = 2 * Ks - 3 * Ds + 1,
          Fs = -2 * Ks + 3 * Ds,
          vs = Ks - 2 * Ds + ws,
          Us = Ks - Ds,
          Hs = ss.r * ls + fs.r * Fs + Qs.r * vs + Ts.r * Us,
          Bs = ss.g * ls + fs.g * Fs + Qs.g * vs + Ts.g * Us,
          Os = ss.b * ls + fs.b * Fs + Qs.b * vs + Ts.b * Us,
          As = ss.a * ls + fs.a * Fs + Qs.a * vs + Ts.a * Us;
        return new as(Hs, Bs, Os, As)
      }
      static Hermite1stDerivative(ss, Qs, fs, Ts, ws) {
        const Ds = new as;
        return this.Hermite1stDerivativeToRef(ss, Qs, fs, Ts, ws, Ds), Ds
      }
      static Hermite1stDerivativeToRef(ss, Qs, fs, Ts, ws, Ds) {
        const Ks = ws * ws;
        Ds.r = 6 * (Ks - ws) * ss.r + (3 * Ks - 4 * ws + 1) * Qs.r + 6 * (-Ks + ws) * fs.r + (3 * Ks - 2 * ws) * Ts.r, Ds.g = 6 * (Ks - ws) * ss.g + (3 * Ks - 4 * ws + 1) * Qs.g + 6 * (-Ks + ws) * fs.g + (3 * Ks - 2 * ws) * Ts.g, Ds.b = 6 * (Ks - ws) * ss.b + (3 * Ks - 4 * ws + 1) * Qs.b + 6 * (-Ks + ws) * fs.b + (3 * Ks - 2 * ws) * Ts.b, Ds.a = 6 * (Ks - ws) * ss.a + (3 * Ks - 4 * ws + 1) * Qs.a + 6 * (-Ks + ws) * fs.a + (3 * Ks - 2 * ws) * Ts.a
      }
      static FromColor3(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new as(ss.r, ss.g, ss.b, Qs)
      }
      static FromArray(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new as(ss[Qs], ss[Qs + 1], ss[Qs + 2], ss[Qs + 3])
      }
      static FromArrayToRef(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          fs = arguments.length > 2 ? arguments[2] : void 0;
        fs.r = ss[Qs], fs.g = ss[Qs + 1], fs.b = ss[Qs + 2], fs.a = ss[Qs + 3]
      }
      static FromInts(ss, Qs, fs, Ts) {
        return new as(ss / 255, Qs / 255, fs / 255, Ts / 255)
      }
      static CheckColors4(ss, Qs) {
        if (ss.length === 3 * Qs) {
          const Qs = [];
          for (let fs = 0; fs < ss.length; fs += 3) {
            const Ts = fs / 3 * 4;
            Qs[Ts] = ss[fs], Qs[Ts + 1] = ss[fs + 1], Qs[Ts + 2] = ss[fs + 2], Qs[Ts + 3] = 1
          }
          return Qs
        }
        return ss
      }
    }
    as._V8PerformanceHack = new as(.5, .5, .5, .5);
    class Bs {}
    Bs.Color3 = (0, Ts.c)(3, Hs.Black), Bs.Color4 = (0, Ts.c)(3, (() => new as(0, 0, 0, 0)));
    let Os = !1;

    function As() {
      Os || (Os = !0, Object.defineProperties(Hs.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(as.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, Ks.h)("BABYLON.Color3", Hs), (0, Ks.h)("BABYLON.Color4", as))
    }
  },
  39054: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      g: () => Ts,
      h: () => ws
    });
    const Ts = 1 / 2.2,
      ws = 2.2;
    Math.sqrt(5);
    let Ds = .001
  },
  39085: (ss, Qs, fs) => {
    function Ts(ss) {
      return parseInt(ss.toString().replace(/\W/g, ""))
    }

    function ws(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ss - Qs) <= fs
    }

    function Ds(ss, Qs, fs) {
      let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ss < Qs - Ts || ss > fs + Ts
    }

    function Ks(ss, Qs) {
      return ss === Qs ? ss : Math.random() * (Qs - ss) + ss
    }

    function ls(ss, Qs, fs) {
      return ss + (Qs - ss) * fs
    }

    function Fs(ss, Qs, fs) {
      let Ts = Ms(Qs - ss, 360);
      return Ts > 180 && (Ts -= 360), ss + Ts * as(fs)
    }

    function vs(ss, Qs, fs) {
      let Ts;
      return Ts = ss != Qs ? as((fs - ss) / (Qs - ss)) : 0, Ts
    }

    function Us(ss, Qs, fs, Ts, ws) {
      const Ds = ws * ws,
        Ks = ws * Ds;
      return ss * (2 * Ks - 3 * Ds + 1) + fs * (-2 * Ks + 3 * Ds) + Qs * (Ks - 2 * Ds + ws) + Ts * (Ks - Ds)
    }

    function Hs(ss, Qs, fs, Ts, ws) {
      const Ds = ws * ws;
      return 6 * (Ds - ws) * ss + (3 * Ds - 4 * ws + 1) * Qs + 6 * (-Ds + ws) * fs + (3 * Ds - 2 * ws) * Ts
    }

    function as(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(fs, Math.max(Qs, ss))
    }

    function Bs(ss) {
      return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
    }

    function Os(ss) {
      const Qs = ss.toString(16);
      return ss <= 15 ? ("0" + Qs).toUpperCase() : Qs.toUpperCase()
    }

    function As(ss) {
      if (Math.log2) return Math.floor(Math.log2(ss));
      if (ss < 0) return NaN;
      if (0 === ss) return -1 / 0;
      let Qs = 0;
      if (ss < 1) {
        for (; ss < 1;) Qs++, ss *= 2;
        Qs = -Qs
      } else if (ss > 1)
        for (; ss > 1;) Qs++, ss = Math.floor(ss / 2);
      return Qs
    }

    function Ms(ss, Qs) {
      return ss - Math.floor(ss / Qs) * Qs
    }

    function ys(ss, Qs, fs) {
      return (ss - Qs) / (fs - Qs)
    }

    function es(ss, Qs, fs) {
      return ss * (fs - Qs) + Qs
    }

    function ns(ss, Qs) {
      let fs = Ms(Qs - ss, 360);
      return fs > 180 && (fs -= 360), fs
    }

    function Ns(ss, Qs) {
      const fs = Ms(ss, 2 * Qs);
      return Qs - Math.abs(fs - Qs)
    }

    function cs(ss, Qs, fs) {
      let Ts = as(fs);
      return Ts = -2 * Ts * Ts * Ts + 3 * Ts * Ts, Qs * Ts + ss * (1 - Ts)
    }

    function Gs(ss, Qs, fs) {
      let Ts;
      return Ts = Math.abs(Qs - ss) <= fs ? Qs : ss + Math.sign(Qs - ss) * fs, Ts
    }

    function Cs(ss, Qs, fs) {
      const Ts = ns(ss, Qs);
      let ws;
      return ws = -fs < Ts && Ts < fs ? Qs : Gs(ss, Qs = ss + Ts, fs), ws
    }

    function ks(ss, Qs, fs) {
      return (ss - Qs) / (fs - Qs)
    }

    function hs(ss, Qs, fs) {
      return (fs - Qs) * ss + Qs
    }

    function Zs(ss, Qs) {
      const fs = ss % Qs;
      return 0 === fs ? Qs : Zs(Qs, fs)
    }
    fs.r(Qs), fs.d(Qs, {
      Clamp: () => as,
      DeltaAngle: () => ns,
      Denormalize: () => es,
      ExtractAsInt: () => Ts,
      Hermite: () => Us,
      Hermite1stDerivative: () => Hs,
      HighestCommonFactor: () => Zs,
      ILog2: () => As,
      InverseLerp: () => vs,
      Lerp: () => ls,
      LerpAngle: () => Fs,
      MoveTowards: () => Gs,
      MoveTowardsAngle: () => Cs,
      Normalize: () => ys,
      NormalizeRadians: () => Bs,
      OutsideRange: () => Ds,
      PercentToRange: () => hs,
      PingPong: () => Ns,
      RandomRange: () => Ks,
      RangeToPercent: () => ks,
      Repeat: () => Ms,
      SmoothStep: () => cs,
      ToHex: () => Os,
      WithinEpsilon: () => ws
    })
  },
  39060: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      const fs = [];
      for (let Ts = 0; Ts < ss; ++Ts) fs.push(Qs());
      return fs
    }

    function ws(ss, Qs) {
      return Ts(ss, Qs)
    }
    fs.d(Qs, {
      c: () => Ts,
      f: () => ws,
      j: () => Ks
    });
    const Ds = ["push", "splice", "pop", "shift", "unshift"];

    function Ks(ss, Qs) {
      const fs = Ds.map((fs => function(ss, Qs, fs) {
        const Ts = ss[Qs];
        if ("function" !== typeof Ts) return null;
        const ws = function() {
          const Ts = ss.length,
            Ds = ws.previous.apply(ss, arguments);
          return fs(Qs, Ts), Ds
        };
        return Ts.next = ws, ws.previous = Ts, ss[Qs] = ws, () => {
          const fs = ws.previous;
          if (!fs) return;
          const Ts = ws.next;
          Ts ? (fs.next = Ts, Ts.previous = fs) : (fs.next = void 0, ss[Qs] = fs), ws.next = void 0, ws.previous = void 0
        }
      }(ss, fs, Qs)));
      return () => {
        for (const ss of fs) ss?.()
      }
    }
  },
  39095: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      h: () => ws
    });
    const Ts = {};

    function ws(ss, Qs) {
      Ts[ss] = Qs
    }

    function Ds(ss) {
      return Ts[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);