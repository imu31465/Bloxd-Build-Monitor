export const id = 291;
export const ids = [291];
export const modules = {
  40282: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => xs,
      f: () => Ds,
      g: () => Hs,
      h: () => qs
    });
    var ks = ts(40182),
      os = ts(40179),
      Es = ts(40206),
      Ps = ts(40220);

    function Os(ss) {
      return Math.pow(ss, os.h)
    }

    function zs(ss) {
      return ss <= .04045 ? .0773993808 * ss : Math.pow(.947867299 * (ss + .055), 2.4)
    }

    function hs(ss) {
      return Math.pow(ss, os.g)
    }

    function ps(ss) {
      return ss <= .0031308 ? 12.92 * ss : 1.055 * Math.pow(ss, .41666) - .055
    }
    class xs {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = ss, this.g = Cs, this.b = ts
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
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Cs] = this.r, ss[Cs + 1] = this.g, ss[Cs + 2] = this.b, this
      }
      Vx(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return xs.FromArrayToRef(ss, Cs, this), this
      }
      toColor4() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new Ds(this.r, this.g, this.b, ss)
      }
      xOs() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(ss) {
        return new xs(this.r * ss.r, this.g * ss.g, this.b * ss.b)
      }
      multiplyToRef(ss, Cs) {
        return Cs.r = this.r * ss.r, Cs.g = this.g * ss.g, Cs.b = this.b * ss.b, Cs
      }
      multiplyInPlace(ss) {
        return this.r *= ss.r, this.g *= ss.g, this.b *= ss.b, this
      }
      multiplyByFloats(ss, Cs, ts) {
        return new xs(this.r * ss, this.g * Cs, this.b * ts)
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ss, Cs) {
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
      minimizeInPlaceFromFloats(ss, Cs, ts) {
        return this.r = Math.min(ss, this.r), this.g = Math.min(Cs, this.g), this.b = Math.min(ts, this.b), this
      }
      maximizeInPlaceFromFloats(ss, Cs, ts) {
        return this.r = Math.max(ss, this.r), this.g = Math.max(Cs, this.g), this.b = Math.max(ts, this.b), this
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
      equalsFloats(ss, Cs, ts) {
        return this.oxs(ss, Cs, ts)
      }
      oxs(ss, Cs, ts) {
        return this.r === ss && this.g === Cs && this.b === ts
      }
      equalsWithEpsilon(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os.d;
        return (0, Es.WithinEpsilon)(this.r, ss.r, Cs) && (0, Es.WithinEpsilon)(this.g, ss.g, Cs) && (0, Es.WithinEpsilon)(this.b, ss.b, Cs)
      }
      lT() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ss) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(ss) {
        return new xs(this.r * ss, this.g * ss, this.b * ss)
      }
      scaleInPlace(ss) {
        return this.r *= ss, this.g *= ss, this.b *= ss, this
      }
      scaleToRef(ss, Cs) {
        return Cs.r = this.r * ss, Cs.g = this.g * ss, Cs.b = this.b * ss, Cs
      }
      scaleAndAddToRef(ss, Cs) {
        return Cs.r += this.r * ss, Cs.g += this.g * ss, Cs.b += this.b * ss, Cs
      }
      clampToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        return ts.r = (0, Es.Clamp)(this.r, ss, Cs), ts.g = (0, Es.Clamp)(this.g, ss, Cs), ts.b = (0, Es.Clamp)(this.b, ss, Cs), ts
      }
      add(ss) {
        return new xs(this.r + ss.r, this.g + ss.g, this.b + ss.b)
      }
      addInPlace(ss) {
        return this.r += ss.r, this.g += ss.g, this.b += ss.b, this
      }
      addInPlaceFromFloats(ss, Cs, ts) {
        return this.r += ss, this.g += Cs, this.b += ts, this
      }
      addToRef(ss, Cs) {
        return Cs.r = this.r + ss.r, Cs.g = this.g + ss.g, Cs.b = this.b + ss.b, Cs
      }
      subtract(ss) {
        return new xs(this.r - ss.r, this.g - ss.g, this.b - ss.b)
      }
      subtractToRef(ss, Cs) {
        return Cs.r = this.r - ss.r, Cs.g = this.g - ss.g, Cs.b = this.b - ss.b, Cs
      }
      Sps(ss) {
        return this.r -= ss.r, this.g -= ss.g, this.b -= ss.b, this
      }
      subtractFromFloats(ss, Cs, ts) {
        return new xs(this.r - ss, this.g - Cs, this.b - ts)
      }
      subtractFromFloatsToRef(ss, Cs, ts, ks) {
        return ks.r = this.r - ss, ks.g = this.g - Cs, ks.b = this.b - ts, ks
      }
      clone() {
        return new xs(this.r, this.g, this.b)
      }
      UW(ss) {
        return this.r = ss.r, this.g = ss.g, this.b = ss.b, this
      }
      Bks(ss, Cs, ts) {
        return this.r = ss, this.g = Cs, this.b = ts, this
      }
      set(ss, Cs, ts) {
        return this.Bks(ss, Cs, ts)
      }
      tks(ss) {
        return this.r = this.g = this.b = ss, this
      }
      toHexString() {
        const ss = Math.round(255 * this.r),
          Cs = Math.round(255 * this.g),
          ts = Math.round(255 * this.b);
        return "#" + (0, Es.ToHex)(ss) + (0, Es.ToHex)(Cs) + (0, Es.ToHex)(ts)
      }
      fromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new xs)
      }
      toHSVToRef(ss) {
        const Cs = this.r,
          ts = this.g,
          ks = this.b,
          os = Math.max(Cs, ts, ks),
          Es = Math.min(Cs, ts, ks);
        let Ps = 0,
          Os = 0;
        const zs = os,
          hs = os - Es;
        return 0 !== os && (Os = hs / os), os != Es && (os == Cs ? (Ps = (ts - ks) / hs, ts < ks && (Ps += 6)) : os == ts ? Ps = (ks - Cs) / hs + 2 : os == ks && (Ps = (Cs - ts) / hs + 4), Ps *= 60), ss.r = Ps, ss.g = Os, ss.b = zs, ss
      }
      toLinearSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = new xs;
        return this.toLinearSpaceToRef(Cs, ss), Cs
      }
      toLinearSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = zs(this.r), ss.g = zs(this.g), ss.b = zs(this.b)) : (ss.r = Os(this.r), ss.g = Os(this.g), ss.b = Os(this.b)), this
      }
      toGammaSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = new xs;
        return this.toGammaSpaceToRef(Cs, ss), Cs
      }
      toGammaSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = ps(this.r), ss.g = ps(this.g), ss.b = ps(this.b)) : (ss.r = hs(this.r), ss.g = hs(this.g), ss.b = hs(this.b)), this
      }
      static HSVtoRGBToRef(ss, Cs, ts, ks) {
        const os = ts * Cs,
          Es = ss / 60,
          Ps = os * (1 - Math.abs(Es % 2 - 1));
        let Os = 0,
          zs = 0,
          hs = 0;
        Es >= 0 && Es <= 1 ? (Os = os, zs = Ps) : Es >= 1 && Es <= 2 ? (Os = Ps, zs = os) : Es >= 2 && Es <= 3 ? (zs = os, hs = Ps) : Es >= 3 && Es <= 4 ? (zs = Ps, hs = os) : Es >= 4 && Es <= 5 ? (Os = Ps, hs = os) : Es >= 5 && Es <= 6 && (Os = os, hs = Ps);
        const ps = ts - os;
        return ks.r = Os + ps, ks.g = zs + ps, ks.b = hs + ps, ks
      }
      static FromHSV(ss, Cs, ts) {
        const ks = new xs(0, 0, 0);
        return xs.HSVtoRGBToRef(ss, Cs, ts, ks), ks
      }
      static FromHexString(ss) {
        return new xs(0, 0, 0).fromHexString(ss)
      }
      static FromArray(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new xs(ss[Cs], ss[Cs + 1], ss[Cs + 2])
      }
      static FromArrayToRef(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        ts.r = ss[Cs], ts.g = ss[Cs + 1], ts.b = ss[Cs + 2]
      }
      static FromInts(ss, Cs, ts) {
        return new xs(ss / 255, Cs / 255, ts / 255)
      }
      static Lerp(ss, Cs, ts) {
        const ks = new xs(0, 0, 0);
        return xs.LerpToRef(ss, Cs, ts, ks), ks
      }
      static LerpToRef(ss, Cs, ts, ks) {
        ks.r = ss.r + (Cs.r - ss.r) * ts, ks.g = ss.g + (Cs.g - ss.g) * ts, ks.b = ss.b + (Cs.b - ss.b) * ts
      }
      static Hermite(ss, Cs, ts, ks, os) {
        const Es = os * os,
          Ps = os * Es,
          Os = 2 * Ps - 3 * Es + 1,
          zs = -2 * Ps + 3 * Es,
          hs = Ps - 2 * Es + os,
          ps = Ps - Es,
          Ds = ss.r * Os + ts.r * zs + Cs.r * hs + ks.r * ps,
          qs = ss.g * Os + ts.g * zs + Cs.g * hs + ks.g * ps,
          fs = ss.b * Os + ts.b * zs + Cs.b * hs + ks.b * ps;
        return new xs(Ds, qs, fs)
      }
      static Hermite1stDerivative(ss, Cs, ts, ks, os) {
        const Es = xs.Black();
        return this.Hermite1stDerivativeToRef(ss, Cs, ts, ks, os, Es), Es
      }
      static Hermite1stDerivativeToRef(ss, Cs, ts, ks, os, Es) {
        const Ps = os * os;
        Es.r = 6 * (Ps - os) * ss.r + (3 * Ps - 4 * os + 1) * Cs.r + 6 * (-Ps + os) * ts.r + (3 * Ps - 2 * os) * ks.r, Es.g = 6 * (Ps - os) * ss.g + (3 * Ps - 4 * os + 1) * Cs.g + 6 * (-Ps + os) * ts.g + (3 * Ps - 2 * os) * ks.g, Es.b = 6 * (Ps - os) * ss.b + (3 * Ps - 4 * os + 1) * Cs.b + 6 * (-Ps + os) * ts.b + (3 * Ps - 2 * os) * ks.b
      }
      static Red() {
        return new xs(1, 0, 0)
      }
      static Green() {
        return new xs(0, 1, 0)
      }
      static Blue() {
        return new xs(0, 0, 1)
      }
      static Black() {
        return new xs(0, 0, 0)
      }
      static get BlackReadOnly() {
        return xs._BlackReadOnly
      }
      static White() {
        return new xs(1, 1, 1)
      }
      static Purple() {
        return new xs(.5, 0, .5)
      }
      static Magenta() {
        return new xs(1, 0, 1)
      }
      static Yellow() {
        return new xs(1, 1, 0)
      }
      static Gray() {
        return new xs(.5, .5, .5)
      }
      static Teal() {
        return new xs(0, 1, 1)
      }
      static Random() {
        return new xs(Math.random(), Math.random(), Math.random())
      }
    }
    xs._V8PerformanceHack = new xs(.5, .5, .5), xs._BlackReadOnly = xs.Black();
    class Ds {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = ss, this.g = Cs, this.b = ts, this.a = ks
      }
      xOs() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[Cs] = this.r, ss[Cs + 1] = this.g, ss[Cs + 2] = this.b, ss[Cs + 3] = this.a, this
      }
      Vx(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = ss[Cs], this.g = ss[Cs + 1], this.b = ss[Cs + 2], this.a = ss[Cs + 3], this
      }
      equals(ss) {
        return ss && this.r === ss.r && this.g === ss.g && this.b === ss.b && this.a === ss.a
      }
      add(ss) {
        return new Ds(this.r + ss.r, this.g + ss.g, this.b + ss.b, this.a + ss.a)
      }
      addToRef(ss, Cs) {
        return Cs.r = this.r + ss.r, Cs.g = this.g + ss.g, Cs.b = this.b + ss.b, Cs.a = this.a + ss.a, Cs
      }
      addInPlace(ss) {
        return this.r += ss.r, this.g += ss.g, this.b += ss.b, this.a += ss.a, this
      }
      addInPlaceFromFloats(ss, Cs, ts, ks) {
        return this.r += ss, this.g += Cs, this.b += ts, this.a += ks, this
      }
      subtract(ss) {
        return new Ds(this.r - ss.r, this.g - ss.g, this.b - ss.b, this.a - ss.a)
      }
      subtractToRef(ss, Cs) {
        return Cs.r = this.r - ss.r, Cs.g = this.g - ss.g, Cs.b = this.b - ss.b, Cs.a = this.a - ss.a, Cs
      }
      Sps(ss) {
        return this.r -= ss.r, this.g -= ss.g, this.b -= ss.b, this.a -= ss.a, this
      }
      subtractFromFloats(ss, Cs, ts, ks) {
        return new Ds(this.r - ss, this.g - Cs, this.b - ts, this.a - ks)
      }
      subtractFromFloatsToRef(ss, Cs, ts, ks, os) {
        return os.r = this.r - ss, os.g = this.g - Cs, os.b = this.b - ts, os.a = this.a - ks, os
      }
      scale(ss) {
        return new Ds(this.r * ss, this.g * ss, this.b * ss, this.a * ss)
      }
      scaleInPlace(ss) {
        return this.r *= ss, this.g *= ss, this.b *= ss, this.a *= ss, this
      }
      scaleToRef(ss, Cs) {
        return Cs.r = this.r * ss, Cs.g = this.g * ss, Cs.b = this.b * ss, Cs.a = this.a * ss, Cs
      }
      scaleAndAddToRef(ss, Cs) {
        return Cs.r += this.r * ss, Cs.g += this.g * ss, Cs.b += this.b * ss, Cs.a += this.a * ss, Cs
      }
      clampToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        return ts.r = (0, Es.Clamp)(this.r, ss, Cs), ts.g = (0, Es.Clamp)(this.g, ss, Cs), ts.b = (0, Es.Clamp)(this.b, ss, Cs), ts.a = (0, Es.Clamp)(this.a, ss, Cs), ts
      }
      multiply(ss) {
        return new Ds(this.r * ss.r, this.g * ss.g, this.b * ss.b, this.a * ss.a)
      }
      multiplyToRef(ss, Cs) {
        return Cs.r = this.r * ss.r, Cs.g = this.g * ss.g, Cs.b = this.b * ss.b, Cs.a = this.a * ss.a, Cs
      }
      multiplyInPlace(ss) {
        return this.r *= ss.r, this.g *= ss.g, this.b *= ss.b, this.a *= ss.a, this
      }
      multiplyByFloats(ss, Cs, ts, ks) {
        return new Ds(this.r * ss, this.g * Cs, this.b * ts, this.a * ks)
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ss, Cs) {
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
      minimizeInPlaceFromFloats(ss, Cs, ts, ks) {
        return this.r = Math.min(ss, this.r), this.g = Math.min(Cs, this.g), this.b = Math.min(ts, this.b), this.a = Math.min(ks, this.a), this
      }
      maximizeInPlaceFromFloats(ss, Cs, ts, ks) {
        return this.r = Math.max(ss, this.r), this.g = Math.max(Cs, this.g), this.b = Math.max(ts, this.b), this.a = Math.max(ks, this.a), this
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
      lT() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ss) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os.d;
        return (0, Es.WithinEpsilon)(this.r, ss.r, Cs) && (0, Es.WithinEpsilon)(this.g, ss.g, Cs) && (0, Es.WithinEpsilon)(this.b, ss.b, Cs) && (0, Es.WithinEpsilon)(this.a, ss.a, Cs)
      }
      oxs(ss, Cs, ts, ks) {
        return this.r === ss && this.g === Cs && this.b === ts && this.a === ks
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
        return (new Ds).UW(this)
      }
      UW(ss) {
        return this.r = ss.r, this.g = ss.g, this.b = ss.b, this.a = ss.a, this
      }
      Bks(ss, Cs, ts, ks) {
        return this.r = ss, this.g = Cs, this.b = ts, this.a = ks, this
      }
      set(ss, Cs, ts, ks) {
        return this.Bks(ss, Cs, ts, ks)
      }
      tks(ss) {
        return this.r = this.g = this.b = this.a = ss, this
      }
      toHexString() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = Math.round(255 * this.r),
          ts = Math.round(255 * this.g),
          ks = Math.round(255 * this.b);
        if (ss) return "#" + (0, Es.ToHex)(Cs) + (0, Es.ToHex)(ts) + (0, Es.ToHex)(ks);
        const os = Math.round(255 * this.a);
        return "#" + (0, Es.ToHex)(Cs) + (0, Es.ToHex)(ts) + (0, Es.ToHex)(ks) + (0, Es.ToHex)(os)
      }
      fromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 9 !== ss.length && 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255, 9 === ss.length && (this.a = parseInt(ss.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = new Ds;
        return this.toLinearSpaceToRef(Cs, ss), Cs
      }
      toLinearSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = zs(this.r), ss.g = zs(this.g), ss.b = zs(this.b)) : (ss.r = Os(this.r), ss.g = Os(this.g), ss.b = Os(this.b)), ss.a = this.a, this
      }
      toGammaSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Cs = new Ds;
        return this.toGammaSpaceToRef(Cs, ss), Cs
      }
      toGammaSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = ps(this.r), ss.g = ps(this.g), ss.b = ps(this.b)) : (ss.r = hs(this.r), ss.g = hs(this.g), ss.b = hs(this.b)), ss.a = this.a, this
      }
      static FromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 9 !== ss.length && 7 !== ss.length ? new Ds(0, 0, 0, 0) : new Ds(0, 0, 0, 1).fromHexString(ss)
      }
      static Lerp(ss, Cs, ts) {
        return Ds.LerpToRef(ss, Cs, ts, new Ds)
      }
      static LerpToRef(ss, Cs, ts, ks) {
        return ks.r = ss.r + (Cs.r - ss.r) * ts, ks.g = ss.g + (Cs.g - ss.g) * ts, ks.b = ss.b + (Cs.b - ss.b) * ts, ks.a = ss.a + (Cs.a - ss.a) * ts, ks
      }
      static Hermite(ss, Cs, ts, ks, os) {
        const Es = os * os,
          Ps = os * Es,
          Os = 2 * Ps - 3 * Es + 1,
          zs = -2 * Ps + 3 * Es,
          hs = Ps - 2 * Es + os,
          ps = Ps - Es,
          xs = ss.r * Os + ts.r * zs + Cs.r * hs + ks.r * ps,
          qs = ss.g * Os + ts.g * zs + Cs.g * hs + ks.g * ps,
          fs = ss.b * Os + ts.b * zs + Cs.b * hs + ks.b * ps,
          Hs = ss.a * Os + ts.a * zs + Cs.a * hs + ks.a * ps;
        return new Ds(xs, qs, fs, Hs)
      }
      static Hermite1stDerivative(ss, Cs, ts, ks, os) {
        const Es = new Ds;
        return this.Hermite1stDerivativeToRef(ss, Cs, ts, ks, os, Es), Es
      }
      static Hermite1stDerivativeToRef(ss, Cs, ts, ks, os, Es) {
        const Ps = os * os;
        Es.r = 6 * (Ps - os) * ss.r + (3 * Ps - 4 * os + 1) * Cs.r + 6 * (-Ps + os) * ts.r + (3 * Ps - 2 * os) * ks.r, Es.g = 6 * (Ps - os) * ss.g + (3 * Ps - 4 * os + 1) * Cs.g + 6 * (-Ps + os) * ts.g + (3 * Ps - 2 * os) * ks.g, Es.b = 6 * (Ps - os) * ss.b + (3 * Ps - 4 * os + 1) * Cs.b + 6 * (-Ps + os) * ts.b + (3 * Ps - 2 * os) * ks.b, Es.a = 6 * (Ps - os) * ss.a + (3 * Ps - 4 * os + 1) * Cs.a + 6 * (-Ps + os) * ts.a + (3 * Ps - 2 * os) * ks.a
      }
      static FromColor3(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ds(ss.r, ss.g, ss.b, Cs)
      }
      static FromArray(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ds(ss[Cs], ss[Cs + 1], ss[Cs + 2], ss[Cs + 3])
      }
      static FromArrayToRef(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          ts = arguments.length > 2 ? arguments[2] : void 0;
        ts.r = ss[Cs], ts.g = ss[Cs + 1], ts.b = ss[Cs + 2], ts.a = ss[Cs + 3]
      }
      static FromInts(ss, Cs, ts, ks) {
        return new Ds(ss / 255, Cs / 255, ts / 255, ks / 255)
      }
      static CheckColors4(ss, Cs) {
        if (ss.length === 3 * Cs) {
          const Cs = [];
          for (let ts = 0; ts < ss.length; ts += 3) {
            const ks = ts / 3 * 4;
            Cs[ks] = ss[ts], Cs[ks + 1] = ss[ts + 1], Cs[ks + 2] = ss[ts + 2], Cs[ks + 3] = 1
          }
          return Cs
        }
        return ss
      }
    }
    Ds._V8PerformanceHack = new Ds(.5, .5, .5, .5);
    class qs {}
    qs.Color3 = (0, ks.b)(3, xs.Black), qs.Color4 = (0, ks.b)(3, (() => new Ds(0, 0, 0, 0)));
    let fs = !1;

    function Hs() {
      fs || (fs = !0, Object.defineProperties(xs.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Ds.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, Ps.g)("BABYLON.Color3", xs), (0, Ps.g)("BABYLON.Color4", Ds))
    }
  },
  40179: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => ks,
      h: () => os
    });
    const ks = 1 / 2.2,
      os = 2.2;
    Math.sqrt(5);
    let Es = .001
  },
  40206: (ss, Cs, ts) => {
    function ks(ss) {
      return parseInt(ss.toString().replace(/\W/g, ""))
    }

    function os(ss, Cs) {
      let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ss - Cs) <= ts
    }

    function Es(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ss < Cs - ks || ss > ts + ks
    }

    function Ps(ss, Cs) {
      return ss === Cs ? ss : Math.random() * (Cs - ss) + ss
    }

    function Os(ss, Cs, ts) {
      return ss + (Cs - ss) * ts
    }

    function zs(ss, Cs, ts) {
      let ks = Ts(Cs - ss, 360);
      return ks > 180 && (ks -= 360), ss + ks * Ds(ts)
    }

    function hs(ss, Cs, ts) {
      let ks;
      return ks = ss != Cs ? Ds((ts - ss) / (Cs - ss)) : 0, ks
    }

    function ps(ss, Cs, ts, ks, os) {
      const Es = os * os,
        Ps = os * Es;
      return ss * (2 * Ps - 3 * Es + 1) + ts * (-2 * Ps + 3 * Es) + Cs * (Ps - 2 * Es + os) + ks * (Ps - Es)
    }

    function xs(ss, Cs, ts, ks, os) {
      const Es = os * os;
      return 6 * (Es - os) * ss + (3 * Es - 4 * os + 1) * Cs + 6 * (-Es + os) * ts + (3 * Es - 2 * os) * ks
    }

    function Ds(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(ts, Math.max(Cs, ss))
    }

    function qs(ss) {
      return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
    }

    function fs(ss) {
      const Cs = ss.toString(16);
      return ss <= 15 ? ("0" + Cs).toUpperCase() : Cs.toUpperCase()
    }

    function Hs(ss) {
      if (Math.log2) return Math.floor(Math.log2(ss));
      if (ss < 0) return NaN;
      if (0 === ss) return -1 / 0;
      let Cs = 0;
      if (ss < 1) {
        for (; ss < 1;) Cs++, ss *= 2;
        Cs = -Cs
      } else if (ss > 1)
        for (; ss > 1;) Cs++, ss = Math.floor(ss / 2);
      return Cs
    }

    function Ts(ss, Cs) {
      return ss - Math.floor(ss / Cs) * Cs
    }

    function Ms(ss, Cs, ts) {
      return (ss - Cs) / (ts - Cs)
    }

    function ws(ss, Cs, ts) {
      return ss * (ts - Cs) + Cs
    }

    function Xs(ss, Cs) {
      let ts = Ts(Cs - ss, 360);
      return ts > 180 && (ts -= 360), ts
    }

    function As(ss, Cs) {
      const ts = Ts(ss, 2 * Cs);
      return Cs - Math.abs(ts - Cs)
    }

    function Ss(ss, Cs, ts) {
      let ks = Ds(ts);
      return ks = -2 * ks * ks * ks + 3 * ks * ks, Cs * ks + ss * (1 - ks)
    }

    function us(ss, Cs, ts) {
      let ks;
      return ks = Math.abs(Cs - ss) <= ts ? Cs : ss + Math.sign(Cs - ss) * ts, ks
    }

    function ns(ss, Cs, ts) {
      const ks = Xs(ss, Cs);
      let os;
      return os = -ts < ks && ks < ts ? Cs : us(ss, Cs = ss + ks, ts), os
    }

    function vs(ss, Cs, ts) {
      return (ss - Cs) / (ts - Cs)
    }

    function ls(ss, Cs, ts) {
      return (ts - Cs) * ss + Cs
    }

    function Vs(ss, Cs) {
      const ts = ss % Cs;
      return 0 === ts ? Cs : Vs(Cs, ts)
    }
    ts.r(Cs), ts.d(Cs, {
      Clamp: () => Ds,
      DeltaAngle: () => Xs,
      Denormalize: () => ws,
      ExtractAsInt: () => ks,
      Hermite: () => ps,
      Hermite1stDerivative: () => xs,
      HighestCommonFactor: () => Vs,
      ILog2: () => Hs,
      InverseLerp: () => hs,
      Lerp: () => Os,
      LerpAngle: () => zs,
      MoveTowards: () => us,
      MoveTowardsAngle: () => ns,
      Normalize: () => Ms,
      NormalizeRadians: () => qs,
      OutsideRange: () => Es,
      PercentToRange: () => ls,
      PingPong: () => As,
      RandomRange: () => Ps,
      RangeToPercent: () => vs,
      Repeat: () => Ts,
      SmoothStep: () => Ss,
      ToHex: () => fs,
      WithinEpsilon: () => os
    })
  },
  40182: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      const ts = [];
      for (let ks = 0; ks < ss; ++ks) ts.push(Cs());
      return ts
    }

    function os(ss, Cs) {
      return ks(ss, Cs)
    }
    ts.d(Cs, {
      b: () => ks,
      c: () => os,
      d: () => Ps
    });
    const Es = ["push", "splice", "pop", "shift", "unshift"];

    function Ps(ss, Cs) {
      const ts = Es.map((ts => function(ss, Cs, ts) {
        const ks = ss[Cs];
        if ("function" !== typeof ks) return null;
        const os = function() {
          const ks = ss.length,
            Es = os.previous.apply(ss, arguments);
          return ts(Cs, ks), Es
        };
        return ks.next = os, os.previous = ks, ss[Cs] = os, () => {
          const ts = os.previous;
          if (!ts) return;
          const ks = os.next;
          ks ? (ts.next = ks, ks.previous = ts) : (ts.next = void 0, ss[Cs] = ts), os.next = void 0, os.previous = void 0
        }
      }(ss, ts, Cs)));
      return () => {
        for (const ss of ts) ss?.()
      }
    }
  },
  40220: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      g: () => os
    });
    const ks = {};

    function os(ss, Cs) {
      ks[ss] = Cs
    }

    function Es(ss) {
      return ks[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);