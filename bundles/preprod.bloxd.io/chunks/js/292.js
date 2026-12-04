export const id = 292;
export const ids = [292];
export const modules = {
  40390: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ns,
      d: () => Ks,
      g: () => Vs,
      k: () => ws
    });
    var fs = xs(40280),
      Bs = xs(40277),
      Gs = xs(40301),
      Ys = xs(40317);

    function Xs(ss) {
      return Math.pow(ss, Bs.e)
    }

    function rs(ss) {
      return ss <= .04045 ? .0773993808 * ss : Math.pow(.947867299 * (ss + .055), 2.4)
    }

    function Es(ss) {
      return Math.pow(ss, Bs.d)
    }

    function qs(ss) {
      return ss <= .0031308 ? 12.92 * ss : 1.055 * Math.pow(ss, .41666) - .055
    }
    class Ns {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.r = ss, this.g = ds, this.b = xs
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
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[ds] = this.r, ss[ds + 1] = this.g, ss[ds + 2] = this.b, this
      }
      NE(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return Ns.FromArrayToRef(ss, ds, this), this
      }
      toColor4() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        return new Ks(this.r, this.g, this.b, ss)
      }
      cGs() {
        return [this.r, this.g, this.b]
      }
      toLuminance() {
        return .3 * this.r + .59 * this.g + .11 * this.b
      }
      multiply(ss) {
        return new Ns(this.r * ss.r, this.g * ss.g, this.b * ss.b)
      }
      multiplyToRef(ss, ds) {
        return ds.r = this.r * ss.r, ds.g = this.g * ss.g, ds.b = this.b * ss.b, ds
      }
      multiplyInPlace(ss) {
        return this.r *= ss.r, this.g *= ss.g, this.b *= ss.b, this
      }
      multiplyByFloats(ss, ds, xs) {
        return new Ns(this.r * ss, this.g * ds, this.b * xs)
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ss, ds) {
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
      minimizeInPlaceFromFloats(ss, ds, xs) {
        return this.r = Math.min(ss, this.r), this.g = Math.min(ds, this.g), this.b = Math.min(xs, this.b), this
      }
      maximizeInPlaceFromFloats(ss, ds, xs) {
        return this.r = Math.max(ss, this.r), this.g = Math.max(ds, this.g), this.b = Math.max(xs, this.b), this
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
      equalsFloats(ss, ds, xs) {
        return this.uEs(ss, ds, xs)
      }
      uEs(ss, ds, xs) {
        return this.r === ss && this.g === ds && this.b === xs
      }
      equalsWithEpsilon(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs.b;
        return (0, Gs.WithinEpsilon)(this.r, ss.r, ds) && (0, Gs.WithinEpsilon)(this.g, ss.g, ds) && (0, Gs.WithinEpsilon)(this.b, ss.b, ds)
      }
      EL() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ss) {
        throw new ReferenceError("Can not negate a color")
      }
      scale(ss) {
        return new Ns(this.r * ss, this.g * ss, this.b * ss)
      }
      scaleInPlace(ss) {
        return this.r *= ss, this.g *= ss, this.b *= ss, this
      }
      scaleToRef(ss, ds) {
        return ds.r = this.r * ss, ds.g = this.g * ss, ds.b = this.b * ss, ds
      }
      scaleAndAddToRef(ss, ds) {
        return ds.r += this.r * ss, ds.g += this.g * ss, ds.b += this.b * ss, ds
      }
      clampToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        return xs.r = (0, Gs.Clamp)(this.r, ss, ds), xs.g = (0, Gs.Clamp)(this.g, ss, ds), xs.b = (0, Gs.Clamp)(this.b, ss, ds), xs
      }
      add(ss) {
        return new Ns(this.r + ss.r, this.g + ss.g, this.b + ss.b)
      }
      addInPlace(ss) {
        return this.r += ss.r, this.g += ss.g, this.b += ss.b, this
      }
      addInPlaceFromFloats(ss, ds, xs) {
        return this.r += ss, this.g += ds, this.b += xs, this
      }
      addToRef(ss, ds) {
        return ds.r = this.r + ss.r, ds.g = this.g + ss.g, ds.b = this.b + ss.b, ds
      }
      subtract(ss) {
        return new Ns(this.r - ss.r, this.g - ss.g, this.b - ss.b)
      }
      subtractToRef(ss, ds) {
        return ds.r = this.r - ss.r, ds.g = this.g - ss.g, ds.b = this.b - ss.b, ds
      }
      yrs(ss) {
        return this.r -= ss.r, this.g -= ss.g, this.b -= ss.b, this
      }
      subtractFromFloats(ss, ds, xs) {
        return new Ns(this.r - ss, this.g - ds, this.b - xs)
      }
      subtractFromFloatsToRef(ss, ds, xs, fs) {
        return fs.r = this.r - ss, fs.g = this.g - ds, fs.b = this.b - xs, fs
      }
      clone() {
        return new Ns(this.r, this.g, this.b)
      }
      Xk(ss) {
        return this.r = ss.r, this.g = ss.g, this.b = ss.b, this
      }
      Bfs(ss, ds, xs) {
        return this.r = ss, this.g = ds, this.b = xs, this
      }
      set(ss, ds, xs) {
        return this.Bfs(ss, ds, xs)
      }
      vxs(ss) {
        return this.r = this.g = this.b = ss, this
      }
      toHexString() {
        const ss = Math.round(255 * this.r),
          ds = Math.round(255 * this.g),
          xs = Math.round(255 * this.b);
        return "#" + (0, Gs.ToHex)(ss) + (0, Gs.ToHex)(ds) + (0, Gs.ToHex)(xs)
      }
      fromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255), this
      }
      toHSV() {
        return this.toHSVToRef(new Ns)
      }
      toHSVToRef(ss) {
        const ds = this.r,
          xs = this.g,
          fs = this.b,
          Bs = Math.max(ds, xs, fs),
          Gs = Math.min(ds, xs, fs);
        let Ys = 0,
          Xs = 0;
        const rs = Bs,
          Es = Bs - Gs;
        return 0 !== Bs && (Xs = Es / Bs), Bs != Gs && (Bs == ds ? (Ys = (xs - fs) / Es, xs < fs && (Ys += 6)) : Bs == xs ? Ys = (fs - ds) / Es + 2 : Bs == fs && (Ys = (ds - xs) / Es + 4), Ys *= 60), ss.r = Ys, ss.g = Xs, ss.b = rs, ss
      }
      toLinearSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = new Ns;
        return this.toLinearSpaceToRef(ds, ss), ds
      }
      toLinearSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = rs(this.r), ss.g = rs(this.g), ss.b = rs(this.b)) : (ss.r = Xs(this.r), ss.g = Xs(this.g), ss.b = Xs(this.b)), this
      }
      toGammaSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = new Ns;
        return this.toGammaSpaceToRef(ds, ss), ds
      }
      toGammaSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = qs(this.r), ss.g = qs(this.g), ss.b = qs(this.b)) : (ss.r = Es(this.r), ss.g = Es(this.g), ss.b = Es(this.b)), this
      }
      static HSVtoRGBToRef(ss, ds, xs, fs) {
        const Bs = xs * ds,
          Gs = ss / 60,
          Ys = Bs * (1 - Math.abs(Gs % 2 - 1));
        let Xs = 0,
          rs = 0,
          Es = 0;
        Gs >= 0 && Gs <= 1 ? (Xs = Bs, rs = Ys) : Gs >= 1 && Gs <= 2 ? (Xs = Ys, rs = Bs) : Gs >= 2 && Gs <= 3 ? (rs = Bs, Es = Ys) : Gs >= 3 && Gs <= 4 ? (rs = Ys, Es = Bs) : Gs >= 4 && Gs <= 5 ? (Xs = Ys, Es = Bs) : Gs >= 5 && Gs <= 6 && (Xs = Bs, Es = Ys);
        const qs = xs - Bs;
        return fs.r = Xs + qs, fs.g = rs + qs, fs.b = Es + qs, fs
      }
      static FromHSV(ss, ds, xs) {
        const fs = new Ns(0, 0, 0);
        return Ns.HSVtoRGBToRef(ss, ds, xs, fs), fs
      }
      static FromHexString(ss) {
        return new Ns(0, 0, 0).fromHexString(ss)
      }
      static FromArray(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ns(ss[ds], ss[ds + 1], ss[ds + 2])
      }
      static FromArrayToRef(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        xs.r = ss[ds], xs.g = ss[ds + 1], xs.b = ss[ds + 2]
      }
      static FromInts(ss, ds, xs) {
        return new Ns(ss / 255, ds / 255, xs / 255)
      }
      static Lerp(ss, ds, xs) {
        const fs = new Ns(0, 0, 0);
        return Ns.LerpToRef(ss, ds, xs, fs), fs
      }
      static LerpToRef(ss, ds, xs, fs) {
        fs.r = ss.r + (ds.r - ss.r) * xs, fs.g = ss.g + (ds.g - ss.g) * xs, fs.b = ss.b + (ds.b - ss.b) * xs
      }
      static Hermite(ss, ds, xs, fs, Bs) {
        const Gs = Bs * Bs,
          Ys = Bs * Gs,
          Xs = 2 * Ys - 3 * Gs + 1,
          rs = -2 * Ys + 3 * Gs,
          Es = Ys - 2 * Gs + Bs,
          qs = Ys - Gs,
          Ks = ss.r * Xs + xs.r * rs + ds.r * Es + fs.r * qs,
          ws = ss.g * Xs + xs.g * rs + ds.g * Es + fs.g * qs,
          Ls = ss.b * Xs + xs.b * rs + ds.b * Es + fs.b * qs;
        return new Ns(Ks, ws, Ls)
      }
      static Hermite1stDerivative(ss, ds, xs, fs, Bs) {
        const Gs = Ns.Black();
        return this.Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, Gs), Gs
      }
      static Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, Gs) {
        const Ys = Bs * Bs;
        Gs.r = 6 * (Ys - Bs) * ss.r + (3 * Ys - 4 * Bs + 1) * ds.r + 6 * (-Ys + Bs) * xs.r + (3 * Ys - 2 * Bs) * fs.r, Gs.g = 6 * (Ys - Bs) * ss.g + (3 * Ys - 4 * Bs + 1) * ds.g + 6 * (-Ys + Bs) * xs.g + (3 * Ys - 2 * Bs) * fs.g, Gs.b = 6 * (Ys - Bs) * ss.b + (3 * Ys - 4 * Bs + 1) * ds.b + 6 * (-Ys + Bs) * xs.b + (3 * Ys - 2 * Bs) * fs.b
      }
      static Red() {
        return new Ns(1, 0, 0)
      }
      static Green() {
        return new Ns(0, 1, 0)
      }
      static Blue() {
        return new Ns(0, 0, 1)
      }
      static Black() {
        return new Ns(0, 0, 0)
      }
      static get BlackReadOnly() {
        return Ns._BlackReadOnly
      }
      static White() {
        return new Ns(1, 1, 1)
      }
      static Purple() {
        return new Ns(.5, 0, .5)
      }
      static Magenta() {
        return new Ns(1, 0, 1)
      }
      static Yellow() {
        return new Ns(1, 1, 0)
      }
      static Gray() {
        return new Ns(.5, .5, .5)
      }
      static Teal() {
        return new Ns(0, 1, 1)
      }
      static Random() {
        return new Ns(Math.random(), Math.random(), Math.random())
      }
    }
    Ns._V8PerformanceHack = new Ns(.5, .5, .5), Ns._BlackReadOnly = Ns.Black();
    class Ks {
      constructor() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
        this.r = ss, this.g = ds, this.b = xs, this.a = fs
      }
      cGs() {
        return [this.r, this.g, this.b, this.a]
      }
      toArray(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return ss[ds] = this.r, ss[ds + 1] = this.g, ss[ds + 2] = this.b, ss[ds + 3] = this.a, this
      }
      NE(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.r = ss[ds], this.g = ss[ds + 1], this.b = ss[ds + 2], this.a = ss[ds + 3], this
      }
      equals(ss) {
        return ss && this.r === ss.r && this.g === ss.g && this.b === ss.b && this.a === ss.a
      }
      add(ss) {
        return new Ks(this.r + ss.r, this.g + ss.g, this.b + ss.b, this.a + ss.a)
      }
      addToRef(ss, ds) {
        return ds.r = this.r + ss.r, ds.g = this.g + ss.g, ds.b = this.b + ss.b, ds.a = this.a + ss.a, ds
      }
      addInPlace(ss) {
        return this.r += ss.r, this.g += ss.g, this.b += ss.b, this.a += ss.a, this
      }
      addInPlaceFromFloats(ss, ds, xs, fs) {
        return this.r += ss, this.g += ds, this.b += xs, this.a += fs, this
      }
      subtract(ss) {
        return new Ks(this.r - ss.r, this.g - ss.g, this.b - ss.b, this.a - ss.a)
      }
      subtractToRef(ss, ds) {
        return ds.r = this.r - ss.r, ds.g = this.g - ss.g, ds.b = this.b - ss.b, ds.a = this.a - ss.a, ds
      }
      yrs(ss) {
        return this.r -= ss.r, this.g -= ss.g, this.b -= ss.b, this.a -= ss.a, this
      }
      subtractFromFloats(ss, ds, xs, fs) {
        return new Ks(this.r - ss, this.g - ds, this.b - xs, this.a - fs)
      }
      subtractFromFloatsToRef(ss, ds, xs, fs, Bs) {
        return Bs.r = this.r - ss, Bs.g = this.g - ds, Bs.b = this.b - xs, Bs.a = this.a - fs, Bs
      }
      scale(ss) {
        return new Ks(this.r * ss, this.g * ss, this.b * ss, this.a * ss)
      }
      scaleInPlace(ss) {
        return this.r *= ss, this.g *= ss, this.b *= ss, this.a *= ss, this
      }
      scaleToRef(ss, ds) {
        return ds.r = this.r * ss, ds.g = this.g * ss, ds.b = this.b * ss, ds.a = this.a * ss, ds
      }
      scaleAndAddToRef(ss, ds) {
        return ds.r += this.r * ss, ds.g += this.g * ss, ds.b += this.b * ss, ds.a += this.a * ss, ds
      }
      clampToRef() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        return xs.r = (0, Gs.Clamp)(this.r, ss, ds), xs.g = (0, Gs.Clamp)(this.g, ss, ds), xs.b = (0, Gs.Clamp)(this.b, ss, ds), xs.a = (0, Gs.Clamp)(this.a, ss, ds), xs
      }
      multiply(ss) {
        return new Ks(this.r * ss.r, this.g * ss.g, this.b * ss.b, this.a * ss.a)
      }
      multiplyToRef(ss, ds) {
        return ds.r = this.r * ss.r, ds.g = this.g * ss.g, ds.b = this.b * ss.b, ds.a = this.a * ss.a, ds
      }
      multiplyInPlace(ss) {
        return this.r *= ss.r, this.g *= ss.g, this.b *= ss.b, this.a *= ss.a, this
      }
      multiplyByFloats(ss, ds, xs, fs) {
        return new Ks(this.r * ss, this.g * ds, this.b * xs, this.a * fs)
      }
      divide(ss) {
        throw new ReferenceError("Can not divide a color")
      }
      divideToRef(ss, ds) {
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
      minimizeInPlaceFromFloats(ss, ds, xs, fs) {
        return this.r = Math.min(ss, this.r), this.g = Math.min(ds, this.g), this.b = Math.min(xs, this.b), this.a = Math.min(fs, this.a), this
      }
      maximizeInPlaceFromFloats(ss, ds, xs, fs) {
        return this.r = Math.max(ss, this.r), this.g = Math.max(ds, this.g), this.b = Math.max(xs, this.b), this.a = Math.max(fs, this.a), this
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
      EL() {
        throw new ReferenceError("Can not negate a color")
      }
      negateInPlace() {
        throw new ReferenceError("Can not negate a color")
      }
      negateToRef(ss) {
        throw new ReferenceError("Can not negate a color")
      }
      equalsWithEpsilon(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs.b;
        return (0, Gs.WithinEpsilon)(this.r, ss.r, ds) && (0, Gs.WithinEpsilon)(this.g, ss.g, ds) && (0, Gs.WithinEpsilon)(this.b, ss.b, ds) && (0, Gs.WithinEpsilon)(this.a, ss.a, ds)
      }
      uEs(ss, ds, xs, fs) {
        return this.r === ss && this.g === ds && this.b === xs && this.a === fs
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
        return (new Ks).Xk(this)
      }
      Xk(ss) {
        return this.r = ss.r, this.g = ss.g, this.b = ss.b, this.a = ss.a, this
      }
      Bfs(ss, ds, xs, fs) {
        return this.r = ss, this.g = ds, this.b = xs, this.a = fs, this
      }
      set(ss, ds, xs, fs) {
        return this.Bfs(ss, ds, xs, fs)
      }
      vxs(ss) {
        return this.r = this.g = this.b = this.a = ss, this
      }
      toHexString() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = Math.round(255 * this.r),
          xs = Math.round(255 * this.g),
          fs = Math.round(255 * this.b);
        if (ss) return "#" + (0, Gs.ToHex)(ds) + (0, Gs.ToHex)(xs) + (0, Gs.ToHex)(fs);
        const Bs = Math.round(255 * this.a);
        return "#" + (0, Gs.ToHex)(ds) + (0, Gs.ToHex)(xs) + (0, Gs.ToHex)(fs) + (0, Gs.ToHex)(Bs)
      }
      fromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 9 !== ss.length && 7 !== ss.length || (this.r = parseInt(ss.substring(1, 3), 16) / 255, this.g = parseInt(ss.substring(3, 5), 16) / 255, this.b = parseInt(ss.substring(5, 7), 16) / 255, 9 === ss.length && (this.a = parseInt(ss.substring(7, 9), 16) / 255)), this
      }
      toLinearSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = new Ks;
        return this.toLinearSpaceToRef(ds, ss), ds
      }
      toLinearSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = rs(this.r), ss.g = rs(this.g), ss.b = rs(this.b)) : (ss.r = Xs(this.r), ss.g = Xs(this.g), ss.b = Xs(this.b)), ss.a = this.a, this
      }
      toGammaSpace() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const ds = new Ks;
        return this.toGammaSpaceToRef(ds, ss), ds
      }
      toGammaSpaceToRef(ss) {
        return arguments.length > 1 && void 0 !== arguments[1] && arguments[1] ? (ss.r = qs(this.r), ss.g = qs(this.g), ss.b = qs(this.b)) : (ss.r = Es(this.r), ss.g = Es(this.g), ss.b = Es(this.b)), ss.a = this.a, this
      }
      static FromHexString(ss) {
        return "#" !== ss.substring(0, 1) || 9 !== ss.length && 7 !== ss.length ? new Ks(0, 0, 0, 0) : new Ks(0, 0, 0, 1).fromHexString(ss)
      }
      static Lerp(ss, ds, xs) {
        return Ks.LerpToRef(ss, ds, xs, new Ks)
      }
      static LerpToRef(ss, ds, xs, fs) {
        return fs.r = ss.r + (ds.r - ss.r) * xs, fs.g = ss.g + (ds.g - ss.g) * xs, fs.b = ss.b + (ds.b - ss.b) * xs, fs.a = ss.a + (ds.a - ss.a) * xs, fs
      }
      static Hermite(ss, ds, xs, fs, Bs) {
        const Gs = Bs * Bs,
          Ys = Bs * Gs,
          Xs = 2 * Ys - 3 * Gs + 1,
          rs = -2 * Ys + 3 * Gs,
          Es = Ys - 2 * Gs + Bs,
          qs = Ys - Gs,
          Ns = ss.r * Xs + xs.r * rs + ds.r * Es + fs.r * qs,
          ws = ss.g * Xs + xs.g * rs + ds.g * Es + fs.g * qs,
          Ls = ss.b * Xs + xs.b * rs + ds.b * Es + fs.b * qs,
          Vs = ss.a * Xs + xs.a * rs + ds.a * Es + fs.a * qs;
        return new Ks(Ns, ws, Ls, Vs)
      }
      static Hermite1stDerivative(ss, ds, xs, fs, Bs) {
        const Gs = new Ks;
        return this.Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, Gs), Gs
      }
      static Hermite1stDerivativeToRef(ss, ds, xs, fs, Bs, Gs) {
        const Ys = Bs * Bs;
        Gs.r = 6 * (Ys - Bs) * ss.r + (3 * Ys - 4 * Bs + 1) * ds.r + 6 * (-Ys + Bs) * xs.r + (3 * Ys - 2 * Bs) * fs.r, Gs.g = 6 * (Ys - Bs) * ss.g + (3 * Ys - 4 * Bs + 1) * ds.g + 6 * (-Ys + Bs) * xs.g + (3 * Ys - 2 * Bs) * fs.g, Gs.b = 6 * (Ys - Bs) * ss.b + (3 * Ys - 4 * Bs + 1) * ds.b + 6 * (-Ys + Bs) * xs.b + (3 * Ys - 2 * Bs) * fs.b, Gs.a = 6 * (Ys - Bs) * ss.a + (3 * Ys - 4 * Bs + 1) * ds.a + 6 * (-Ys + Bs) * xs.a + (3 * Ys - 2 * Bs) * fs.a
      }
      static FromColor3(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return new Ks(ss.r, ss.g, ss.b, ds)
      }
      static FromArray(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return new Ks(ss[ds], ss[ds + 1], ss[ds + 2], ss[ds + 3])
      }
      static FromArrayToRef(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          xs = arguments.length > 2 ? arguments[2] : void 0;
        xs.r = ss[ds], xs.g = ss[ds + 1], xs.b = ss[ds + 2], xs.a = ss[ds + 3]
      }
      static FromInts(ss, ds, xs, fs) {
        return new Ks(ss / 255, ds / 255, xs / 255, fs / 255)
      }
      static CheckColors4(ss, ds) {
        if (ss.length === 3 * ds) {
          const ds = [];
          for (let xs = 0; xs < ss.length; xs += 3) {
            const fs = xs / 3 * 4;
            ds[fs] = ss[xs], ds[fs + 1] = ss[xs + 1], ds[fs + 2] = ss[xs + 2], ds[fs + 3] = 1
          }
          return ds
        }
        return ss
      }
    }
    Ks._V8PerformanceHack = new Ks(.5, .5, .5, .5);
    class ws {}
    ws.Color3 = (0, fs.c)(3, Ns.Black), ws.Color4 = (0, fs.c)(3, (() => new Ks(0, 0, 0, 0)));
    let Ls = !1;

    function Vs() {
      Ls || (Ls = !0, Object.defineProperties(Ns.prototype, {
        dimension: {
          value: [3]
        },
        rank: {
          value: 1
        }
      }), Object.defineProperties(Ks.prototype, {
        dimension: {
          value: [4]
        },
        rank: {
          value: 1
        }
      }), (0, Ys.e)("BABYLON.Color3", Ns), (0, Ys.e)("BABYLON.Color4", Ks))
    }
  },
  40277: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      d: () => fs,
      e: () => Bs
    });
    const fs = 1 / 2.2,
      Bs = 2.2;
    Math.sqrt(5);
    let Gs = .001
  },
  40301: (ss, ds, xs) => {
    function fs(ss) {
      return parseInt(ss.toString().replace(/\W/g, ""))
    }

    function Bs(ss, ds) {
      let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
      return Math.abs(ss - ds) <= xs
    }

    function Gs(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
      return ss < ds - fs || ss > xs + fs
    }

    function Ys(ss, ds) {
      return ss === ds ? ss : Math.random() * (ds - ss) + ss
    }

    function Xs(ss, ds, xs) {
      return ss + (ds - ss) * xs
    }

    function rs(ss, ds, xs) {
      let fs = Fs(ds - ss, 360);
      return fs > 180 && (fs -= 360), ss + fs * Ks(xs)
    }

    function Es(ss, ds, xs) {
      let fs;
      return fs = ss != ds ? Ks((xs - ss) / (ds - ss)) : 0, fs
    }

    function qs(ss, ds, xs, fs, Bs) {
      const Gs = Bs * Bs,
        Ys = Bs * Gs;
      return ss * (2 * Ys - 3 * Gs + 1) + xs * (-2 * Ys + 3 * Gs) + ds * (Ys - 2 * Gs + Bs) + fs * (Ys - Gs)
    }

    function Ns(ss, ds, xs, fs, Bs) {
      const Gs = Bs * Bs;
      return 6 * (Gs - Bs) * ss + (3 * Gs - 4 * Bs + 1) * ds + 6 * (-Gs + Bs) * xs + (3 * Gs - 2 * Bs) * fs
    }

    function Ks(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
        xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
      return Math.min(xs, Math.max(ds, ss))
    }

    function ws(ss) {
      return ss -= 2 * Math.PI * Math.floor((ss + Math.PI) / (2 * Math.PI))
    }

    function Ls(ss) {
      const ds = ss.toString(16);
      return ss <= 15 ? ("0" + ds).toUpperCase() : ds.toUpperCase()
    }

    function Vs(ss) {
      if (Math.log2) return Math.floor(Math.log2(ss));
      if (ss < 0) return NaN;
      if (0 === ss) return -1 / 0;
      let ds = 0;
      if (ss < 1) {
        for (; ss < 1;) ds++, ss *= 2;
        ds = -ds
      } else if (ss > 1)
        for (; ss > 1;) ds++, ss = Math.floor(ss / 2);
      return ds
    }

    function Fs(ss, ds) {
      return ss - Math.floor(ss / ds) * ds
    }

    function is(ss, ds, xs) {
      return (ss - ds) / (xs - ds)
    }

    function Os(ss, ds, xs) {
      return ss * (xs - ds) + ds
    }

    function ps(ss, ds) {
      let xs = Fs(ds - ss, 360);
      return xs > 180 && (xs -= 360), xs
    }

    function us(ss, ds) {
      const xs = Fs(ss, 2 * ds);
      return ds - Math.abs(xs - ds)
    }

    function gs(ss, ds, xs) {
      let fs = Ks(xs);
      return fs = -2 * fs * fs * fs + 3 * fs * fs, ds * fs + ss * (1 - fs)
    }

    function es(ss, ds, xs) {
      let fs;
      return fs = Math.abs(ds - ss) <= xs ? ds : ss + Math.sign(ds - ss) * xs, fs
    }

    function Rs(ss, ds, xs) {
      const fs = ps(ss, ds);
      let Bs;
      return Bs = -xs < fs && fs < xs ? ds : es(ss, ds = ss + fs, xs), Bs
    }

    function Ss(ss, ds, xs) {
      return (ss - ds) / (xs - ds)
    }

    function bs(ss, ds, xs) {
      return (xs - ds) * ss + ds
    }

    function Ws(ss, ds) {
      const xs = ss % ds;
      return 0 === xs ? ds : Ws(ds, xs)
    }
    xs.r(ds), xs.d(ds, {
      Clamp: () => Ks,
      DeltaAngle: () => ps,
      Denormalize: () => Os,
      ExtractAsInt: () => fs,
      Hermite: () => qs,
      Hermite1stDerivative: () => Ns,
      HighestCommonFactor: () => Ws,
      ILog2: () => Vs,
      InverseLerp: () => Es,
      Lerp: () => Xs,
      LerpAngle: () => rs,
      MoveTowards: () => es,
      MoveTowardsAngle: () => Rs,
      Normalize: () => is,
      NormalizeRadians: () => ws,
      OutsideRange: () => Gs,
      PercentToRange: () => bs,
      PingPong: () => us,
      RandomRange: () => Ys,
      RangeToPercent: () => Ss,
      Repeat: () => Fs,
      SmoothStep: () => gs,
      ToHex: () => Ls,
      WithinEpsilon: () => Bs
    })
  },
  40280: (ss, ds, xs) => {
    function fs(ss, ds) {
      const xs = [];
      for (let fs = 0; fs < ss; ++fs) xs.push(ds());
      return xs
    }

    function Bs(ss, ds) {
      return fs(ss, ds)
    }
    xs.d(ds, {
      c: () => fs,
      f: () => Bs,
      i: () => Ys
    });
    const Gs = ["push", "splice", "pop", "shift", "unshift"];

    function Ys(ss, ds) {
      const xs = Gs.map((xs => function(ss, ds, xs) {
        const fs = ss[ds];
        if ("function" !== typeof fs) return null;
        const Bs = function() {
          const fs = ss.length,
            Gs = Bs.previous.apply(ss, arguments);
          return xs(ds, fs), Gs
        };
        return fs.next = Bs, Bs.previous = fs, ss[ds] = Bs, () => {
          const xs = Bs.previous;
          if (!xs) return;
          const fs = Bs.next;
          fs ? (xs.next = fs, fs.previous = xs) : (xs.next = void 0, ss[ds] = xs), Bs.next = void 0, Bs.previous = void 0
        }
      }(ss, xs, ds)));
      return () => {
        for (const ss of xs) ss?.()
      }
    }
  },
  40317: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Gs,
      e: () => Bs
    });
    const fs = {};

    function Bs(ss, ds) {
      fs[ss] = ds
    }

    function Gs(ss) {
      return fs[ss]
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);